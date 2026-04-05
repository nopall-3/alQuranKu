import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { Spinner, Progress } from "flowbite-react";
import SurahSidebar from "../components/SurahSidebar";
import SurahDescription from "../components/SurahDescription";

export default function DetailSurah() {
  const { SurahId } = useParams();
  const [surah, setSurah] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qariAyat, setQariAyat] = useState({});
  const [activeAyat, setActiveAyat] = useState(null);

  async function getSurah() {
    const url = `https://equran.id/api/v2/surat/${SurahId}`;
    try {
      const response = await fetch(url);
      const result = await response.json();
      setSurah(result.data);
      setLoading(false);
    } catch (error) {
      console.error(error.message);
      setLoading(false);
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
        <Spinner size="xl" color="teal" />
      </div>
    );
  }

  const progressPercent = Math.round((Object.keys(qariAyat).length / surah.ayat.length) * 100) || 0;

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gradient-to-br from-teal-50/50 via-white to-blue-50/30">
      <SurahSidebar currentSurah={SurahId} />
      <main className="flex-1 px-4 sm:px-6 md:px-10 py-6 md:py-10">
        <div className="max-w-4xl mx-auto">
          <SurahDescription surah={surah} />

          <div className="mb-8 bg-white/60 backdrop-blur-sm rounded-xl p-4 shadow-sm">
            <div className="flex justify-between text-sm text-gray-600 mb-1">
              <span>Progress Membaca</span>
              <span>{progressPercent}%</span>
            </div>
            <Progress progress={progressPercent} color="teal" />
            <p className="text-xs text-gray-400 mt-2">Ayat yang sudah diputar audionya</p>
          </div>

          <div className="space-y-5 md:space-y-6">
            {surah.ayat.map((ayatItem) => {
              const selectedQari = qariAyat[ayatItem.nomorAyat] || "01";
              const isActive = activeAyat === ayatItem.nomorAyat;
              return (
                <div
                  key={ayatItem.nomorAyat}
                  id={`ayat-${ayatItem.nomorAyat}`}
                  className={`bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-lg border-l-4 ${isActive ? "border-teal-500 shadow-lg" : "border-transparent"}`}
                  onClick={() => setActiveAyat(ayatItem.nomorAyat)}
                >
                  <div className="p-4 sm:p-6">
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-3 mb-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-gradient-to-r from-teal-600 to-teal-700 text-white font-semibold text-sm shadow">
                          {ayatItem.nomorAyat}
                        </div>
                        <span className="text-xs bg-teal-100 text-teal-700 px-2 py-0.5 rounded-full">Ayat</span>
                      </div>
                      <p className="text-right text-2xl sm:text-3xl lg:text-4xl leading-loose font-arabic text-gray-800">
                        {ayatItem.teksArab}
                      </p>
                    </div>
                    <hr className="my-3 border-teal-100" />
                    <p className="italic text-gray-500 text-sm sm:text-base">{ayatItem.teksLatin}</p>
                    <p className="mt-3 text-gray-700 text-sm sm:text-base leading-relaxed">{ayatItem.teksIndonesia}</p>
                    <div className="mt-5 flex flex-col sm:flex-row items-start sm:items-center gap-3 pt-2 border-t border-gray-100">
                      <div className="flex items-center gap-2 w-full sm:w-auto">
                        <span className="text-sm text-gray-500">🎙️ Qari:</span>
                        <select
                          value={selectedQari}
                          onChange={(e) => handleQariChange(ayatItem.nomorAyat, e.target.value)}
                          className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm bg-white focus:ring-teal-500 focus:border-teal-500"
                        >
                          <option value="01">Abdul Basit</option>
                          <option value="02">Al-Afasy</option>
                          <option value="03">Husary</option>
                          <option value="04">Minshawi</option>
                          <option value="05">Sudais</option>
                          <option value="06">Shuraim</option>
                        </select>
                      </div>
                      <audio
                        controls
                        src={ayatItem.audio[selectedQari]}
                        className="w-full sm:w-80 h-9"
                        onPlay={() => setActiveAyat(ayatItem.nomorAyat)}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-6 right-6 bg-teal-600 text-white p-3 rounded-full shadow-lg hover:bg-teal-700 transition z-50"
          >
            ↑
          </button>
        </div>
      </main>
    </div>
  );
}