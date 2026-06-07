from flask import Flask, request, jsonify
from flask_cors import CORS
import firebase_admin
from firebase_admin import credentials, firestore
from datetime import datetime

app = Flask(__name__)
# Разрешаем нашему React-приложению обмениваться данными с бэкендом
CORS(app)

# Подключаем секретный JSON-ключ администратора, который вы сгенерировали в Firebase
cred = credentials.Certificate("firebase-key.json")
firebase_admin.initialize_app(cred)

# Инициализируем модуль облачной базы данных Cloud Firestore
db = firestore.client()

@app.route('/api/orders', methods=['POST'])
def create_order():
    try:
        order_data = request.json
        if not order_data:
            return jsonify({"error": "Данные заказа отсутствуют"}), 400
        
        # Формируем структуру заказа для записи в базу данных
        new_order = {
            "userId": order_data.get("userId"), # ID пользователя из Firebase Auth
            "customer": order_data.get("customer"), # Имя, телефон, комментарий, оплата
            "items": order_data.get("items"), # Массив заказанных блюд
            "total": order_data.get("total"), # Итоговая сумма
            "status": "Новый", # Начальный статус для трекинга заказа
            "created_at": datetime.utcnow().isoformat() # Время создания на сервере
        }
        
        # Записываем данные в коллекцию "orders"
        update_time, doc_ref = db.collection("orders").add(new_order)
        
        return jsonify({
            "message": "Заказ успешно сохранен в Cloud Firestore!",
            "orderId": doc_ref.id
        }), 201

    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/orders/<user_id>', methods=['GET'])
def get_user_orders(user_id):
    try:
        # Извлекаем из базы данных Firestore историю заказов конкретного пользователя
        orders_ref = db.collection("orders").where("userId", "==", user_id).stream()
        orders = []
        
        for doc in orders_ref:
            order = doc.to_dict()
            order["id"] = doc.id
            orders.append(order)
            
        # Сортируем заказы: сначала самые свежие
        orders.sort(key=lambda x: x.get("created_at", ""), reverse=True)
        return jsonify(orders), 200

    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    # Запускаем сервер Flask на локальном хосте порту 5000
    app.run(host='0.0.0.0', port=5000, debug=True)
