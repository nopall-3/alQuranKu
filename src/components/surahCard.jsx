// components/SurahCard.jsx
import { Card } from "flowbite-react";

export default function SurahCard({ number, name, translation, ayahCount, arabic }) {
  return (
    <Card className="relative overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer bg-white border border-teal-100 group">
      <div className="absolute -top-3 -right-3 text-6xl font-arabic text-teal-50/40 select-none pointer-events-none">
        {arabic}
      </div>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gradient-to-br from-teal-600 to-teal-700 text-white font-bold text-lg shadow-md">
            {number}
          </div>
          <div>
            <h5 className="text-md font-bold text-gray-800 group-hover:text-teal-700 transition">
              {name}
            </h5>
            <p className="text-xs text-gray-500">{translation}</p>
          </div>
        </div>
        <div className="text-right">
          <span className="text-xs bg-teal-50 text-teal-700 px-2 py-1 rounded-full">
            {ayahCount} ayat
          </span>
        </div>
      </div>
      <div className="mt-3 pt-2 border-t border-gray-100 flex justify-end">
        <p className="text-xs text-teal-600 group-hover:text-teal-800 transition">
          Baca Surah →
        </p>
      </div>
    </Card>
  );
}