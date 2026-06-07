import { useState } from "react";
import { menuData } from "../data/menu";
import MenuCard from "../components/MenuCard";
import { useCart } from "../hooks/useCart";

type CategoryType = "Все" | "Закуски" | "Основные блюда" | "Десерты" | "Напитки";

export function meta() {
  return [{ title: "Меню | Wok & Dragon" }];
}

export default function MenuPage() {
  const categories: CategoryType[] = ["Все", "Закуски", "Основные блюда", "Десерты", "Напитки"];
  const [activeCategory, setActiveCategory] = useState<CategoryType>("Все");
  
  // Достаем функцию добавления addItem напрямую из нашего глобального контекста корзины
  const { addItem } = useCart();

  const filteredMenu = activeCategory === "Все"
    ? menuData
    : menuData.filter(item => item.category === activeCategory);

  return (
    <div className="space-y-6">
      <h1 className="text-4xl font-bold text-center my-8 text-stone-900 font-serif">Наше Меню</h1>

      {/* Кнопки категорий */}
      <div className="flex gap-3 mb-8 flex-wrap justify-center">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 rounded-full transition-colors font-medium text-sm cursor-pointer ${
              activeCategory === cat
                ? "bg-[#c84b31] text-white shadow-md"
                : "bg-white text-stone-800 border border-stone-200 hover:bg-stone-50"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Сетка блюд: передаем addItem напрямую в onAddToCart */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMenu.map((item) => (
          <MenuCard key={item.id} item={item} onAddToCart={addItem} />
        ))}
      </div>
    </div>
  );
}
