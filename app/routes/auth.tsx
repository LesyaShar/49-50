import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "../firebase.config";
import Button from "../components/ui/Button";

export function meta() {
  return [{ title: "Авторизация | Wok & Dragon" }];
}

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true); // Флаг: true — вход, false — регистрация
  const [serverError, setServerError] = useState("");
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();

  const onSubmit = async (data: any) => {
    setServerError("");
    try {
      if (isLogin) {
        // Логика Входа
        await signInWithEmailAndPassword(auth, data.email, data.password);
      } else {
        // Логика Регистрации
        const userCredential = await createUserWithEmailAndPassword(auth, data.email, data.password);
        await updateProfile(userCredential.user, { displayName: data.name });
      }
      navigate("/"); // После успешного входа отправляем пользователя на главную
    } catch (error: any) {
      if (error.code === "auth/user-not-found" || error.code === "auth/wrong-password") {
        setServerError("Неверный email или пароль");
      } else if (error.code === "auth/email-already-in-use") {
        setServerError("Этот email уже зарегистрирован");
      } else {
        setServerError("Произошла ошибка. Попробуйте еще раз.");
      }
    }
  };

  return (
    <div className="max-w-md mx-auto mt-12 bg-white rounded-3xl p-8 shadow-xl border border-stone-200/60 text-stone-900">
      <h1 className="text-3xl font-bold text-center mb-6 font-serif">
        {isLogin ? "Вход в профиль" : "Регистрация"}
      </h1>

      {serverError && (
        <div className="bg-red-50 text-red-600 p-3 rounded-xl text-sm mb-4 border border-red-200 text-center font-medium">
          {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {!isLogin && (
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">Ваше имя</label>
            <input
              type="text"
              {...register("name", { required: "Введите имя" })}
              className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:border-[#c84b31] bg-stone-50 text-stone-900"
              placeholder="Иван"
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{String(errors.name.message)}</p>}
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1">Email</label>
          <input
            type="email"
            {...register("email", { required: "Введите email" })}
            className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:border-[#c84b31] bg-stone-50 text-stone-900"
            placeholder="example@mail.ru"
          />
          {errors.email && <p className="text-red-500 text-xs mt-1">{String(errors.email.message)}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1">Пароль</label>
          <input
            type="password"
            {...register("password", { required: "Введите пароль", minLength: { value: 6, message: "Минимум 6 символов" } })}
            className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:border-[#c84b31] bg-stone-50 text-stone-900"
            placeholder="••••••••"
          />
          {errors.password && <p className="text-red-500 text-xs mt-1">{String(errors.password.message)}</p>}
        </div>

        <Button type="submit" className="w-full py-3.5 mt-2">
          {isLogin ? "Войти" : "Создать аккаунт"}
        </Button>
      </form>

      <div className="text-center mt-6 text-sm text-stone-600">
        {isLogin ? "Ещё нет аккаунта?" : "Уже есть аккаунт?"}{" "}
        <button
          type="button"
          onClick={() => setIsLogin(!isLogin)}
          className="text-[#c84b31] font-bold hover:underline cursor-pointer ml-1"
        >
          {isLogin ? "Зарегистрироваться" : "Войти"}
        </button>
      </div>
    </div>
  );
}
