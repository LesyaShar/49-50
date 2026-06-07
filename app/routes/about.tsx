import { restaurantInfo } from "../data/restaurant";

export default function About() {
  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <h1 className="text-4xl font-serif text-center text-tom-thumb-900">О нашем ресторане</h1>
      
      <div className="rounded-2xl overflow-hidden shadow-md h-64 md:h-96">
        <img 
        src={new URL("../assets/рест.jpg", import.meta.url).href} // Укажите точное имя вашего файла вместо interior.jpg
        alt="Интерьер Wok & Dragon" 
        className="w-full h-full object-cover" 
        />

      </div>

      <div className="bg-white rounded-2xl p-8 shadow-sm space-y-4 leading-relaxed text-stone-600">
        <p>
          <strong className="text-tom-thumb-900">{restaurantInfo.name}</strong> - это не просто ресторан, это путешествие в самое сердце Азии. Мы бережно храним вековые кулинарные традиции Китая, адаптируя их под современные стандарты качества.
        </p>
        <p>
          Главный секрет нашей кухни открытый огонь, который позволяет мгновенно запечатать сок внутри продуктов, сохраняя их полезные свойства и создавая тот самый неповторимый аромат дыма сковороды.
        </p>
        <div className="border-t border-stone-100 pt-6 mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <h4 className="font-bold text-tom-thumb-900 mb-1">Где мы находимся:</h4>
            <p>{restaurantInfo.address}</p>
          </div>
          <div>
            <h4 className="font-bold text-tom-thumb-900 mb-1">Связаться с нами:</h4>
            <p>{restaurantInfo.phone}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
