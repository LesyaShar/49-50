import { Link } from "react-router";
import { useCart } from "../hooks/useCart";

export function meta() {
  return [{ title: "Ваша корзина | Wok & Dragon" }];
}

export default function CartPage() {
  // Достаем из кастомного хука все нужные переменные и функции
  const { items, totalAmount, updateQuantity, removeItem } = useCart();

  // Сценарий 1: Если в корзине действительно пока ничего нет
  if (!items || items.length === 0) {
    return (
      <div className="text-center py-16 flex flex-col items-center justify-center min-h-[50vh] bg-[#FBF9F4]">
        <h2 className="text-3xl font-serif mb-4 text-stone-900 font-bold">Ваша корзина пуста</h2>
        <p className="text-stone-600 mb-6">Добавьте что-нибудь вкусное из нашего меню!!</p>
        <Link 
          to="/menu" 
          className="bg-[#c84b31] text-white px-6 py-3 rounded-xl hover:bg-[#9e2a1d] transition-colors font-medium shadow-md cursor-pointer"
        >
          Перейти в меню
        </Link>
      </div>
    );
  }

  // Сценарий 2: Если пользователь добавил блюда
  return (
    <div className="max-w-4xl mx-auto bg-[#FBF9F4] min-h-[60vh] py-4">
      <h1 className="text-4xl font-serif mb-8 text-stone-900 font-bold">Ваша корзина</h1>
      
      <div className="bg-white rounded-2xl p-6 shadow-md space-y-6 border border-stone-200/60">
        {items.map((item) => (
          <div 
            key={item.menuItem.id} 
            className="flex flex-col sm:flex-row items-center justify-between border-b border-stone-100 pb-6 last:border-0 last:pb-0 gap-4 text-stone-900"
          >
            {/* Картинка и название блюда */}
            <div className="flex items-center gap-4 w-full sm:w-auto">
              <img 
                src={item.menuItem.image} 
                alt={item.menuItem.name} 
                className="w-20 h-20 object-cover rounded-xl shrink-0 border border-stone-100" 
              />
              <div>
                <h3 className="font-bold text-lg text-stone-950">{item.menuItem.name}</h3>
                <p className="text-sm text-stone-600">{item.menuItem.price} ₽ / шт.</p>
              </div>
            </div>
            
            {/* Кнопки плюс/минус и удаление */}
            <div className="flex items-center justify-between w-full sm:w-auto gap-8">
              <div className="flex items-center gap-3 bg-stone-100 px-3 py-1.5 rounded-xl border border-stone-200/40">
                <button 
                  type="button"
                  onClick={() => updateQuantity(item.menuItem.id, item.quantity - 1)} 
                  className="text-stone-700 font-bold px-1 hover:text-[#c84b31] cursor-pointer text-lg select-none"
                >
                  -
                </button>
                <span className="font-bold min-w-[20px] text-center text-stone-950">{item.quantity}</span>
                <button 
                  type="button"
                  onClick={() => updateQuantity(item.menuItem.id, item.quantity + 1)} 
                  className="text-stone-700 font-bold px-1 hover:text-[#c84b31] cursor-pointer text-lg select-none"
                >
                  +
                </button>
              </div>
              
              <span className="font-bold text-stone-950 min-w-[80px] text-right text-lg">
                {item.menuItem.price * item.quantity} ₽
              </span>
              
              <button 
                type="button"
                onClick={() => removeItem(item.menuItem.id)} 
                className="text-stone-500 hover:text-[#c84b31] transition-colors cursor-pointer text-sm font-medium"
              >
                Удалить
              </button>
            </div>
          </div>
        ))}

        {/* Подвал корзины с итоговой суммой */}
        <div className="border-t border-stone-200 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="text-center sm:text-left">
            <p className="text-stone-600 font-medium">Итого к оплате:</p>
            <p className="text-3xl font-bold text-stone-950">{totalAmount} ₽</p>
          </div>
          <Link 
            to="/checkout" 
            className="w-full sm:w-auto bg-[#c84b31] text-white px-8 py-4 rounded-xl text-center font-medium hover:bg-[#9e2a1d] transition-colors shadow-lg shadow-red-900/10 cursor-pointer"
          >
            Оформить заказ
          </Link>
        </div>
      </div>
    </div>
  );
}
