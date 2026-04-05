// components/SurahDescription.jsx
export default function SurahDescription({ surah }) {
  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-md p-6 md:p-8 border border-teal-100 relative overflow-hidden">
      {/* Dekorasi latar */}
      <div className="absolute -top-10 -right-10 text-8xl opacity-5 font-arabic pointer-events-none">
        ﴿﴾
      </div>
      <div className="text-center relative z-10">
        <div className="inline-block px-3 py-1 rounded-full bg-teal-100 text-teal-700 text-xs font-semibold mb-3">
          Surah ke-{surah.nomor}
        </div>
        <h1 className="text-2xl md:text-3xl font-bold text-teal-900">{surah.namaLatin}</h1>
        <p className="text-4xl md:text-5xl mt-3 font-arabic text-gray-700">{surah.nama}</p>
        <p className="text-gray-500 mt-2 text-sm md:text-base">{surah.arti}</p>
        <div className="flex justify-center gap-3 mt-4 flex-wrap">
          <span className="bg-teal-50 text-teal-700 px-3 py-1 rounded-full text-xs font-medium">
            {surah.tempatTurun}
          </span>
          <span className="bg-teal-50 text-teal-700 px-3 py-1 rounded-full text-xs font-medium">
            {surah.jumlahAyat} Ayat
          </span>
        </div>
      </div>
      <div className="border-t border-teal-100 my-6"></div>
      <div
        className="text-gray-700 leading-relaxed text-justify text-sm md:text-base prose prose-teal max-w-none"
        dangerouslySetInnerHTML={{ __html: surah.deskripsi }}
      />
    </div>
  );
}