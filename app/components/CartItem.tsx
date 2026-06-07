import type { CartItem as CartItemType } from "../types";

interface CartItemProps {
  item: CartItemType; // Объект товара в корзине (блюдо + количество)
  onUpdateQuantity: (id: number, quantity: number) => void; // Функция изменения количества
}

export default function CartItem({ item, onUpdateQuantity }: CartItemProps) {
  const { menuItem, quantity } = item;

  return (
    <div className="bg-white rounded-xl p-4 flex items-center gap-4 shadow-sm border border-stone-200/60 text-stone-900">
      {/* Изображение блюда */}
      <img
        src={menuItem.image}
        alt={menuItem.name}
        className="w-20 h-20 object-cover rounded-lg shrink-0 border border-stone-100"
      />
      
      {/* Текстовая информация */}
      <div className="flex-grow">
        <h3 className="font-bold text-base text-stone-950">{menuItem.name}</h3>
        <p className="text-sm text-stone-600">
          {menuItem.price} ₽ × {quantity} = <span className="font-bold text-stone-900">{menuItem.price * quantity} ₽</span>
        </p>
      </div>

      {/* Кнопки управления количеством */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => onUpdateQuantity(menuItem.id, quantity - 1)}
          className="w-8 h-8 bg-stone-100 rounded-full font-bold flex items-center justify-center text-stone-700 hover:bg-stone-200 cursor-pointer select-none"
        >
          -
        </button>
        <span className="w-8 text-center font-medium text-stone-900">{quantity}</span>
        <button
          onClick={() => onUpdateQuantity(menuItem.id, quantity + 1)}
          className="w-8 h-8 bg-stone-100 rounded-full font-bold flex items-center justify-center text-stone-700 hover:bg-stone-200 cursor-pointer select-none"
        >
          +
        </button>
      </div>
    </div>
  );
}
