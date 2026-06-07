import { restaurantInfo } from "../data/restaurant";

export default function Footer() {
  return (
    <footer className="bg-tom-thumb-700 text-stone-300 py-8 mt-12 text-sm border-t border-tom-thumb-800">
      <div className="max-w-6xl mx-auto px-4 text-center space-y-2">
        <p className="text-xl font-serif text-white mb-2">{restaurantInfo.name}</p>
        <p>{restaurantInfo.address}</p>
        <p>Тел: {restaurantInfo.phone}</p>
        <p>Режим работы: {restaurantInfo.workHours}</p>
      </div>
    </footer>
  );
}
