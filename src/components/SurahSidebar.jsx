import { NavLink } from "react-router-dom";
import { useState, useEffect } from "react";

export default function SurahSidebar({ currentSurah }) {
  const [surahList, setSurahList] = useState([]);
  const [filteredSurah, setFilteredSurah] = useState([]);
  const [search, setSearch] = useState("");

  async function getSurahList() {
    try {
      const response = await fetch("https://equran.id/api/v2/surat");
      const result = await response.json();
      setSurahList(result.data);
      setFilteredSurah(result.data);
    } catch (error) {
      console.error(error.message);
    }
  }

  useEffect(() => {
    getSurahList();
  }, []);

  function handleSearch(e) {
    const keyword = e.target.value.toLowerCase();
    setSearch(keyword);
    const result = surahList.filter((item) =>
      item.namaLatin.toLowerCase().includes(keyword)
    );
    setFilteredSurah(result);
  }

  return (
    <aside className="w-full md:w-80 lg:w-96 bg-white shadow-xl h-auto md:h-screen md:sticky top-0 overflow-y-auto flex flex-col border-r border-teal-100">
      <div className="p-5 border-b border-teal-100 bg-gradient-to-r from-teal-50 to-white">
        <h2 className="text-xl font-bold text-teal-800">📖 Daftar Surah</h2>
        <p className="text-xs text-gray-500 mt-1">Pilih surah untuk membaca</p>
        <input
          type="text"
          placeholder="Cari surah..."
          value={search}
          onChange={handleSearch}
          className="w-full mt-4 px-3 py-2 rounded-lg border border-teal-200 focus:ring-2 focus:ring-teal-400 outline-none text-sm"
        />
      </div>
      <div className="flex-1 p-3 space-y-2">
        {filteredSurah.map((item) => (
          <NavLink
            key={item.nomor}
            to={`/surah/${item.nomor}`}
            className={({ isActive }) => `
              block p-3 rounded-xl transition-all duration-200
              ${isActive ? "bg-teal-600 text-white shadow-md" : "hover:bg-teal-50 text-gray-700"}
            `}
          >
            <div className="flex items-center justify-between gap-2">
              <div className={`w-8 h-8 flex items-center justify-center rounded-lg font-bold text-sm ${item.nomor == currentSurah ? "bg-yellow-400 text-teal-900" : "bg-teal-100 text-teal-700"}`}>
                {item.nomor}
              </div>
              <div className="flex-1 ml-2">
                <p className="font-medium text-sm">{item.namaLatin}</p>
                <p className="text-xs opacity-80">{item.arti}</p>
              </div>
              <div className="text-xs">{item.jumlahAyat}</div>
            </div>
          </NavLink>
        ))}
      </div>
    </aside>
  );
}