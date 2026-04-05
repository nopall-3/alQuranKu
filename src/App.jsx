// App.jsx
import { useEffect, useState } from "react";
import SurahCard from "./components/SurahCard";
import { CarouselComp } from "./components/CarouselComp";
import { Spinner, TextInput, Badge } from "flowbite-react";
import { Link } from "react-router-dom";
import { HiSearch, HiBookOpen } from "react-icons/hi";
import AOS from "aos";
import "aos/dist/aos.css";

export default function App() {
  const [surah, setSurah] = useState([]);
  const [filteredSurah, setFilteredSurah] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    AOS.init({ duration: 800, once: true, offset: 50 });
  }, []);

  function normalize(text) {
    return text.toLowerCase().replace(/[-'\s]/g, "");
  }

  async function getSurah() {
    const url = "https://equran.id/api/v2/surat";
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`Response status: ${response.status}`);
      const result = await response.json();
      setSurah(result.data);
      setFilteredSurah(result.data);
      setLoading(false);
    } catch (error) {
      console.error(error.message);
      setLoading(false);
    }
  }

  useEffect(() => {
    getSurah();
  }, []);

  function handleSearch(e) {
    const keyword = normalize(e.target.value);
    setSearchQuery(e.target.value);
    if (keyword === "") {
      setFilteredSurah(surah);
      return;
    }
    const result = surah.filter((item) => {
      const nama = normalize(item.namaLatin);
      const arti = normalize(item.arti);
      return (
        nama.includes(keyword) ||
        item.nomor.toString().includes(keyword) ||
        arti.includes(keyword)
      );
    });
    setFilteredSurah(result);
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gradient-to-br from-teal-50 to-blue-50">
        <Spinner size="xl" color="info" />
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-slate-50 via-white to-teal-50/30 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">
        
        {/* Carousel */}
        <div className="mb-10 sm:mb-14 lg:mb-16" data-aos="fade-down">
          <CarouselComp />
        </div>

        {/* Header Section */}
        <div className="text-center mb-12 sm:mb-16" data-aos="fade-up">
          <div className="inline-flex items-center gap-2 bg-teal-100/80 backdrop-blur-sm px-4 py-1.5 rounded-full mb-4 shadow-sm">
            <HiBookOpen className="w-4 h-4 text-teal-700" />
            <span className="text-teal-800 text-sm font-medium">Qur'an Digital</span>
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold bg-gradient-to-r from-teal-700 to-blue-700 bg-clip-text text-transparent">
            Al-Qur'an Digital
          </h1>
          <p className="text-gray-600 mt-4 text-base sm:text-lg max-w-lg mx-auto">
            Baca, dengarkan, dan resapi ayat suci Al-Qur'an dengan nyaman
          </p>
          <div className="flex justify-center gap-3 mt-4">
            <Badge color="teal" size="sm" className="bg-teal-100 text-teal-800">
              {surah.length} Surah
            </Badge>
            <Badge color="blue" size="sm" className="bg-blue-100 text-blue-800">
              30+ Qari
            </Badge>
          </div>
        </div>

        {/* Feature Cards - lebih rapi dengan efek glass */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 md:gap-7 mb-16" data-aos="zoom-in-up">
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-md p-5 text-center hover:shadow-lg transition-all hover:-translate-y-1 border border-teal-100">
            <div className="bg-teal-100 w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-3">
              <HiSearch className="w-7 h-7 text-teal-700" />
            </div>
            <h3 className="font-bold text-lg text-teal-900 mb-1">Mudah Dicari</h3>
            <p className="text-gray-500 text-sm">Cari surah berdasarkan nama atau nomor dengan instan.</p>
          </div>
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-md p-5 text-center hover:shadow-lg transition-all hover:-translate-y-1 border border-teal-100">
            <div className="bg-teal-100 w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-3">
              <span className="text-3xl">🎧</span>
            </div>
            <h3 className="font-bold text-lg text-teal-900 mb-1">Audio Merdu</h3>
            <p className="text-gray-500 text-sm">Dengarkan bacaan qari favoritmu.</p>
          </div>
          <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-md p-5 text-center hover:shadow-lg transition-all hover:-translate-y-1 border border-teal-100">
            <div className="bg-teal-100 w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-3">
              <span className="text-3xl">📖</span>
            </div>
            <h3 className="font-bold text-lg text-teal-900 mb-1">Desain Responsif</h3>
            <p className="text-gray-500 text-sm">Nyaman di semua perangkat, mobile hingga desktop.</p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-10" data-aos="fade-right">
          <div className="relative max-w-xl mx-auto lg:mx-0">
            <TextInput
              type="text"
              placeholder="Cari surah... (contoh: Al Fatihah, 1, Al-Baqarah)"
              value={searchQuery}
              onChange={handleSearch}
              icon={HiSearch}
              className="w-full"
              sizing="lg"
              color="teal"
            />
            {searchQuery && (
              <p className="text-xs text-gray-500 mt-2 ml-1">
                Menampilkan {filteredSurah.length} surah
              </p>
            )}
          </div>
        </div>

        {/* Grid Surah */}
        <div data-aos="fade-up">
          {filteredSurah.length === 0 ? (
            <div className="text-center py-20 bg-white/50 rounded-2xl">
              <p className="text-gray-500 text-lg">Tidak ada surah yang cocok</p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setFilteredSurah(surah);
                }}
                className="mt-4 text-teal-600 hover:text-teal-700 underline font-medium"
              >
                Reset pencarian
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6">
              {filteredSurah.map((item, index) => (
                <div key={item.nomor} data-aos="fade-up" data-aos-delay={index * 30}>
                  <Link to={`/surah/${item.nomor}`}>
                    <SurahCard
                      number={item.nomor}
                      name={item.namaLatin}
                      translation={item.arti}
                      ayahCount={item.jumlahAyat}
                      arabic={item.nama}
                    />
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Note */}
        <div className="mt-16 pt-8 border-t border-teal-200 text-center">
          <p className="text-gray-500 text-xs sm:text-sm">
            © {new Date().getFullYear()} Al-Qur'an Digital | Sumber: equran.id
          </p>
        </div>
      </div>
    </div>
  );
}