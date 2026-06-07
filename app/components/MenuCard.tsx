import type { MenuItem } from "../types";

interface Props {
  item: MenuItem;
  onAddToCart: (item: MenuItem) => void;
}

export default function MenuCard({ item, onAddToCart }: Props) {
  // Выносим клик в отдельную функцию, чтобы React гарантированно перехватывал событие
  const handleButtonClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault(); // Предотвращаем любые лишние действия браузера
    onAddToCart(item);  // Передаем товар в корзину
  };

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-shadow flex flex-col h-full border border-stone-100 text-stone-900">
      <div className="relative h-48 w-full bg-stone-100">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover"
        />
        <span className="absolute top-3 left-3 bg-[#1a110f]/80 backdrop-blur-xs text-white text-xs px-2.5 py-1 rounded-md font-medium">
          {item.category}
        </span>
      </div>

      <div className="p-5 flex flex-col flex-grow justify-between">
        <div className="space-y-2 mb-4">
          <div className="flex justify-between items-start gap-2">
            <h3 className="font-bold text-lg text-stone-900 leading-snug">{item.name}</h3>
            <span className="text-[#c84b31] font-bold whitespace-nowrap text-lg">{item.price} ₽</span>
          </div>
          <p className="text-sm text-stone-500 line-clamp-3">{item.description}</p>
        </div>

        <button
          type="button" // Явно указываем тип кнопки, чтобы она не пыталась перезагрузить страницу
          onClick={handleButtonClick} // Вызываем нашу обработанную функцию
          className="w-full bg-[#c84b31] text-white py-2.5 rounded-xl font-medium hover:bg-[#9e2a1d] transition-colors cursor-pointer text-sm shadow-xs block text-center"
        >
          В корзину
        </button>
      </div>
    </div>
  );
}
