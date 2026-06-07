import { useEffect, useState } from "react";
import { Link } from "react-router";
import { useAuth } from "../hooks/useAuth";
import { apiClient } from "../services/apiClient";
import type { ServerOrder } from "../types";

export function meta() {
  return [{ title: "История заказов | Wok & Dragon" }];
}

export default function OrdersPage() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<ServerOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    // Делаем GET-запрос к Flask для получения заказов конкретного пользователя
    apiClient.get(`/orders/${user.uid}`)
      .then((response) => {
        setOrders(response.data);
        setLoading(false)
      })
      .catch((err) => {
        setError("Не удалось загрузить историю заказов.");
        setLoading(false);
      });
  }, [user]);

  if (!user) {
    return (
      <div className="text-center py-20 bg-[#FBF9F4] text-stone-900">
        <h2 className="text-2xl font-bold font-serif mb-4">Личный кабинет</h2>
        <p className="text-stone-600 mb-6">Войдите в профиль, чтобы просматривать свои заказы.</p>
        <Link to="/auth" className="bg-[#c84b31] text-white px-6 py-3 rounded-xl hover:bg-[#9e2a1d] transition-colors font-medium">
          Войти на сайт
        </Link>
      </div>
    );
  }

  if (loading) return <div className="text-center py-20 text-stone-600 font-medium">Загрузка истории...</div>;

  return (
    <div className="max-w-3xl mx-auto bg-[#FBF9F4] text-stone-900 min-h-[60vh]">
      <h1 className="text-4xl font-bold font-serif mb-8">История ваших заказов</h1>
      
      {error && <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 text-center">{error}</div>}

      {orders.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-3xl p-8 shadow-md border border-stone-200/50">
          <p className="text-stone-500 mb-4 font-medium">Вы еще не совершали заказов у нас.</p>
          <Link to="/menu" className="text-[#c84b31] font-bold hover:underline">Перейти в меню ➡️</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="bg-white rounded-2xl p-6 shadow-sm border border-stone-200/60 space-y-4">
              <div className="flex justify-between items-center border-b border-stone-100 pb-3">
                <div>
                  <p className="text-xs text-stone-500 font-bold uppercase tracking-wider">Номер заказа</p>
                  <p className="font-mono text-sm text-stone-700">{order.id}</p>
                </div>
                <span className="bg-green-100 text-green-800 text-xs px-3 py-1.5 rounded-full font-bold">
                  {order.status}
                </span>
              </div>
              
              <div className="space-y-1.5">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between text-sm text-stone-600 font-medium">
                    <span>{item.name} × {item.quantity}</span>
                    <span className="text-stone-900">{item.price * item.quantity} ₽</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-stone-100 pt-3 flex justify-between items-center font-bold text-stone-950">
                <span className="text-sm text-stone-500">Дата: {new Date(order.created_at).toLocaleDateString()}</span>
                <span className="text-xl text-[#c84b31]">Итого: {order.total} ₽</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

