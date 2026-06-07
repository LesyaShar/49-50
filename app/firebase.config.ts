import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Данные конфигурации (скопируйте их из вашей консоли Firebase Console)
const firebaseConfig = {
  apiKey: "ВАШ_API_KEY",
  authDomain: "ВАШ_://firebaseapp.com",
  projectId: "ВАШ_PROJECT_ID",
  storageBucket: "ВАШ_://appspot.com",
  messagingSenderId: "ВАШ_ОТПРАВИТЕЛЬ",
  appId: "ВАШ_APP_ID",
  measurementId: "ВАШ_MEASUREMENT_ID"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app); // Экспортируем модуль авторизации для хуков
