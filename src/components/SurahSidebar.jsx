// components/SurahSidebar.jsx
import { NavLink } from "react-router-dom";
import { useState, useEffect } from "react";
import { HiSearch } from "react-icons/hi";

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
    <aside className="w-full md:w-80 lg:w-96 bg-gradient-to-b from-teal-800 to-teal-900 text-white shadow-xl h-auto md:h-screen md:sticky top-0 overflow-y-auto flex flex-col">
      <div className="p-5 md:p-6 border-b border-teal-700">
        <h2 className="text-xl md:text-2xl font-bold flex items-center gap-2">
          <span className="text-2xl">📖</span> Daftar Surah
        </h2>
        <p className="text-xs text-teal-200 mt-1">Pilih surah untuk membaca</p>
        <div className="relative mt-4">
          <HiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-teal-300 w-4 h-4" />
          <input
            type="text"
            placeholder="Cari surah..."
            value={search}
            onChange={handleSearch}
            className="w-full pl-9 pr-3 py-2 rounded-lg bg-teal-700/50 placeholder-teal-300 text-white outline-none focus:ring-2 focus:ring-teal-400 text-sm border border-teal-600"
          />
        </div>
      </div>

      <div className="flex-1 p-4 md:p-5 space-y-2">
        {filteredSurah.length === 0 ? (
          <p className="text-center text-teal-200 text-sm py-8">Tidak ditemukan</p>
        ) : (
          filteredSurah.map((item) => (
            <NavLink
              key={item.nomor}
              to={`/surah/${item.nomor}`}
              className={({ isActive }) =>
                `block p-3 md:p-4 rounded-xl transition-all duration-200 ${
                  isActive
                    ? "bg-teal-600 shadow-md border-l-4 border-yellow-400"
                    : "hover:bg-teal-700/70"
                }`
              }
            >
              <div className="flex items-center justify-between gap-2">
                <div className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-lg bg-yellow-400 text-teal-900 font-bold text-sm md:text-base shadow-sm">
                  {item.nomor}
                </div>
                <div className="flex-1 ml-2">
                  <p className="font-semibold text-sm md:text-base">{item.namaLatin}</p>
                  <p className="text-xs text-teal-200">{item.arti}</p>
                </div>
                <div className="text-xs bg-teal-700/50 px-2 py-1 rounded-full">
                  {item.jumlahAyat}
                </div>
              </div>
            </NavLink>
          ))
        )}
      </div>
    </aside>
  );
}