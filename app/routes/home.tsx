import { Link } from "react-router";
import { restaurantInfo } from "../data/restaurant";

export function meta() {
  return [{ title: `${restaurantInfo.name} | Главная` }];
}

export default function HomePage() {
  return (
    <div className="text-center space-y-8 mt-12 max-w-2xl mx-auto">
      <h1 className="text-5xl font-bold text-tom-thumb-900">{restaurantInfo.name}</h1>
      <p className="text-xl text-stone-600 max-w-2xl mx-auto leading-relaxed">
        Погрузитесь в атмосферу китайской кухни. Традиционные рецепты, пламя и нежные димсамы с доставкой к вашему столу.
      </p>
      <Link
        to="/menu"
        className="inline-block bg-tom-thumb-400 text-white px-8 py-4 rounded-xl text-lg hover:bg-tom-thumb-600 transition-colors cursor-pointer"
      >
        Смотреть меню
      </Link>
    </div>
  );
}
