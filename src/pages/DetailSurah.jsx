// pages/DetailSurah.jsx
import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { Spinner } from "flowbite-react";
import SurahSidebar from "../components/SurahSidebar";
import SurahDescription from "../components/SurahDescription";

export default function DetailSurah() {
  const { SurahId } = useParams();
  const [surah, setSurah] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qariAyat, setQariAyat] = useState({});

  async function getSurah() {
    const url = `https://equran.id/api/v2/surat/${SurahId}`;
    try {
      const response = await fetch(url);
      const result = await response.json();
      setSurah(result.data);
      setLoading(false);
    } catch (error) {
      console.error(error.message);
    }
  }

  function handleQariChange(nomorAyat, value) {
    setQariAyat((prev) => ({ ...prev, [nomorAyat]: value }));
  }

  useEffect(() => {
    getSurah();
  }, [SurahId]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gradient-to-br from-teal-50 to-blue-50">
        <Spinner size="xl" color="info" />
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gradient-to-br from-slate-50 via-white to-teal-50/30">
      <SurahSidebar currentSurah={SurahId} />
      <main className="flex-1 px-4 sm:px-6 md:px-8 py-6 md:py-8">
        <div className="max-w-4xl mx-auto">
          {/* Background pattern halus untuk mengurangi kesan sepi */}
          <div className="relative">
            <div className="absolute inset-0 pointer-events-none opacity-5">
              <div className="absolute top-20 left-10 text-9xl font-arabic">۞</div>
              <div className="absolute bottom-10 right-5 text-8xl font-arabic">﷽</div>
            </div>
            <SurahDescription surah={surah} />
          </div>

          <div className="mt-8 md:mt-10 space-y-6">
            {surah.ayat.map((ayatItem) => {
              const selectedQari = qariAyat[ayatItem.nomorAyat] || "01";
              return (
                <div
                  key={ayatItem.nomorAyat}
                  className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 p-5 sm:p-6 border border-teal-100"
                >
                  <div className="flex flex-col sm:flex-row justify-between items-start gap-3">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-gradient-to-br from-teal-600 to-teal-700 text-white font-bold text-sm shadow-md">
                      {ayatItem.nomorAyat}
                    </div>
                    <p className="text-right text-2xl sm:text-3xl leading-loose font-arabic text-gray-800 flex-1">
                      {ayatItem.teksArab}
                    </p>
                  </div>
                  <hr className="my-4 border-teal-100" />
                  <p className="italic text-gray-500 text-sm sm:text-base">{ayatItem.teksLatin}</p>
                  <p className="mt-3 text-gray-700 text-sm sm:text-base leading-relaxed">
                    {ayatItem.teksIndonesia}
                  </p>
                  <div className="mt-5 flex flex-col sm:flex-row items-start sm:items-center gap-3 pt-2 border-t border-teal-50">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium text-teal-600">🎙️ Qari:</span>
                      <select
                        value={selectedQari}
                        onChange={(e) => handleQariChange(ayatItem.nomorAyat, e.target.value)}
                        className="border border-teal-200 rounded-lg px-3 py-1.5 text-sm bg-white focus:ring-2 focus:ring-teal-400 outline-none"
                      >
                        <option value="01">Abdul Basit</option>
                        <option value="02">Al-Afasy</option>
                        <option value="03">Husary</option>
                        <option value="04">Minshawi</option>
                        <option value="05">Sudais</option>
                        <option value="06">Shuraim</option>
                      </select>
                    </div>
                    <audio controls src={ayatItem.audio[selectedQari]} className="w-full sm:w-80 rounded-lg" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}