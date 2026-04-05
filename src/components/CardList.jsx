// import { useState } from "react";
// import SurahCard from "../components/surahCard";

// export default function App() {
//   const [surah] = useState([
//     { number: 1, name: "Al-Fatihah", translation: "Pembukaan", ayahCount: 7, arabic: "الفاتحة" },
//     { number: 2, name: "Al-Baqarah", translation: "Sapi", ayahCount: 286, arabic: "البقرة" },
//     { number: 3, name: "Ali 'Imran", translation: "Keluarga Imran", ayahCount: 200, arabic: "آل عمران" },
//     { number: 4, name: "An-Nisa'", translation: "Wanita", ayahCount: 176, arabic: "النساء" },
//     { number: 5, name: "Al-Ma'idah", translation: "Hidangan", ayahCount: 120, arabic: "المائدة" },
//     { number: 6, name: "Al-An'am", translation: "Binatang Ternak", ayahCount: 165, arabic: "الأنعام" },
//   ]);

//   return (
//     <div className="p-8 max-w-6xl mx-auto">
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {surah.map((item) => (
//           <SurahCard key={item.number} {...item} />
//         ))}
//       </div>
//     </div>
//   );
// }