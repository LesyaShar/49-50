import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { useCart } from "../hooks/useCart";
import { useAuth } from "../hooks/useAuth"; // Подключаем авторизацию, чтобы привязать заказ к юзеру
import Modal from "../components/ui/Modal";
import Button from "../components/ui/Button";
import { apiClient } from "../services/apiClient"; // Подключаем настроенный Axios-клиент

export function meta() {
  return [{ title: "Оформление заказа | Wok & Dragon" }];
}

export default function CheckoutPage() {
  const { items, totalAmount, clearCart } = useCart();
  const { user } = useAuth(); // Достаем ID пользователя из Firebase
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [comment, setComment] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"card" | "cash">("card");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  if (items.length === 0) {
    return (
      <div className="text-center py-20 bg-[#FBF9F4]">
        <h2 className="text-2xl font-bold text-stone-700 mb-4">Ваша корзина пуста</h2>
        <Link to="/menu" className="text-[#c84b31] hover:underline text-lg font-bold">
          Перейти в меню
        </Link>
      </div>
    );
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      alert("Заполните имя и телефон");
      return;
    }

    setIsProcessing(true);
    setErrorMessage("");

    // Формируем структуру данных для отправки на Flask (Сверка с разделом 4 методички)
    const orderData = {
      userId: user ? user.uid : null, // Если юзер вошел, привязываем его ID
      customer: {
        name,
        phone,
        comment,
        paymentMethod
      },
      items: items.map(item => ({
        id: item.menuItem.id,
        name: item.menuItem.name,
        price: item.menuItem.price,
        quantity: item.quantity
      })),
      total: totalAmount
    };

    try {
      // Отправляем POST-запрос на Flask-сервер по адресу /api/orders
      await apiClient.post("/orders", orderData);
      setIsProcessing(false);
      setIsModalOpen(true); // Открываем модальное окно успешного заказа
    } catch (error) {
      setIsProcessing(false);
      setErrorMessage("Не удалось отправить заказ на сервер. Проверьте работу бэкенда.");
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    clearCart();
    navigate("/");
  };

  return (
    <div className="max-w-2xl mx-auto bg-[#FBF9F4] text-stone-900 py-4">
      <h1 className="text-4xl font-bold text-center mb-8 font-serif">Оформление заказа</h1>
      
      {errorMessage && (
        <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 border border-red-200 text-center font-medium">
          {errorMessage}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-3xl shadow-lg border border-stone-200/60">
        <div>
          <label className="block text-stone-700 font-medium mb-2">Ваше имя *</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} required className="w-full border border-stone-200 rounded-xl px-4 py-3 bg-stone-50 focus:outline-none focus:border-[#c84b31]" placeholder="Иван" />
        </div>
        <div>
          <label className="block text-stone-700 font-medium mb-2">Телефон *</label>
          <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} required className="w-full border border-stone-200 rounded-xl px-4 py-3 bg-stone-50 focus:outline-none focus:border-[#c84b31]" placeholder="+7 (999) 123-45-67" />
        </div>
        <div>
          <label className="block text-stone-700 font-medium mb-2">Комментарий к заказу</label>
          <textarea value={comment} onChange={(e) => setComment(e.target.value)} rows={3} className="w-full border border-stone-200 rounded-xl px-4 py-3 bg-stone-50 focus:outline-none focus:border-[#c84b31] resize-none" placeholder="Номер подъезда, код домофона..." />
        </div>

        <div className="space-y-2">
          <label className="block text-stone-700 font-medium">Способ оплаты</label>
          <div className="flex gap-6">
            <label className="flex items-center gap-2 cursor-pointer font-medium text-stone-800">
              <input type="radio" value="card" checked={paymentMethod === "card"} onChange={() => setPaymentMethod("card")} className="accent-[#c84b31]" /> Картой онлайн
            </label>
            <label className="flex items-center gap-2 cursor-pointer font-medium text-stone-800">
              <input type="radio" value="cash" checked={paymentMethod === "cash"} onChange={() => setPaymentMethod("cash")} className="accent-[#c84b31]" /> Наличными курьеру
            </label>
          </div>
        </div>

        <div className="bg-stone-50 rounded-2xl p-5 border border-stone-200/40 space-y-2">
          <h3 className="font-bold text-stone-900 mb-3">Содержимое заказа:</h3>
          {items.map(item => (
            <div key={item.menuItem.id} className="flex justify-between text-sm text-stone-600 py-1 font-medium">
              <span>{item.menuItem.name} × {item.quantity}</span>
              <span className="text-stone-900">{item.menuItem.price * item.quantity} ₽</span>
            </div>
          ))}
          <div className="border-t border-stone-200 mt-3 pt-3 flex justify-between font-bold text-lg text-stone-950">
            <span>Итого к оплате:</span>
            <span className="text-[#c84b31]">{totalAmount} ₽</span>
          </div>
        </div>

        <Button type="submit" disabled={isProcessing} className="w-full py-4 text-lg">
          {isProcessing ? "Отправка заказа на сервер..." : "Подтвердить и оплатить"}
        </Button>
      </form>

      <Modal isOpen={isModalOpen} onClose={handleCloseModal} title="Заказ успешно принят!">
        <div className="text-center py-4 space-y-4">
          <p className="text-xl text-stone-900 font-bold font-serif">Спасибо за заказ, {name}!</p>
          <p className="text-stone-600">Данные успешно переданы на Flask-сервер и сохранены в Cloud Firestore.</p>
          <Button onClick={handleCloseModal} className="w-full mt-4">На главную</Button>
        </div>
      </Modal>
    </div>
  );
}
