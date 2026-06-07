import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { CartProvider } from "./hooks/useCart";
import { AuthProvider } from "./hooks/useAuth"; // Подключаем обертку авторизации
import "./app.css";

export default function RootLayout() {
  return (
    <html lang="ru">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {/* Шаг 1: Самая главная внешняя обертка — авторизация */}
        <AuthProvider>
          {/* Шаг 2: Внутренняя обертка — корзина */}
          <CartProvider>
            <div className="min-h-screen flex flex-col bg-[#FBF9F4]">
              {/* Теперь Header видит оба контекста без ошибок */}
              <Header />
              <main className="flex-grow max-w-6xl mx-auto px-4 py-8 w-full">
                <Outlet />
              </main>
              <Footer />
            </div>
          </CartProvider>
        </AuthProvider>

        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}
