import { Link, NavLink } from "react-router";
import { useAuth } from "../hooks/useAuth"; // Подключаем кастомный хук авторизации

export default function Header() {
  const { user, logout } = useAuth(); // Извлекаем объект текущего пользователя и функцию выхода

  return (
    <header className="bg-tom-thumb-800 text-white shadow-md w-full">
      <nav className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-serif text-white hover:text-tom-thumb-200">
          Wok & Dragon
        </Link>
        
        <div className="flex gap-6 text-base font-medium items-center">
          <NavLink
            to="/"
            className={({ isActive }) => isActive ? "text-tom-thumb-200 font-bold" : "text-white hover:text-tom-thumb-200 transition-colors"}
          >
            Главная
          </NavLink>
          <NavLink
            to="/menu"
            className={({ isActive }) => isActive ? "text-tom-thumb-200 font-bold" : "text-white hover:text-tom-thumb-200 transition-colors"}
          >
            Меню
          </NavLink>
          <NavLink
            to="/cart"
            className={({ isActive }) => isActive ? "text-tom-thumb-200 font-bold" : "text-white hover:text-tom-thumb-200 transition-colors"}
          >
            Корзина
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) => isActive ? "text-tom-thumb-200 font-bold" : "text-white hover:text-tom-thumb-200 transition-colors"}
          >
            О нас
          </NavLink>

          {/* ИНТЕГРАЦИЯ Firebase Auth: Динамический вывод кнопок */}
          {user ? (
            <div className="flex items-center gap-4 border-l border-stone-600 pl-4">
              <NavLink 
                to="/orders" 
                className={({ isActive }) => isActive ? "text-tom-thumb-200 font-bold text-sm" : "text-white hover:text-tom-thumb-200 text-sm"}
              >
                📋 Мои заказы
              </NavLink>
              <span className="text-tom-thumb-200 text-sm font-semibold">👤 {user.name}</span>
              <button 
                onClick={logout} 
                className="text-xs bg-stone-700 hover:bg-red-700 px-3 py-1.5 rounded-lg transition-colors cursor-pointer font-bold"
              >
                Выйти
              </button>
            </div>
          ) : (
            <NavLink 
              to="/auth" 
              className={({ isActive }) => isActive ? "text-tom-thumb-200 font-bold border-l border-stone-600 pl-4" : "text-white hover:text-tom-thumb-200 border-l border-stone-600 pl-4"}
            >
              Войти
            </NavLink>
          )}
        </div>
      </nav>
    </header>
  );
}
