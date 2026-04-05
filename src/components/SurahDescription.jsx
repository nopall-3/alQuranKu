export default function SurahDescription({ surah }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-5 md:p-8 mb-8 border border-teal-100">
      <div className="text-center">
        <h1 className="text-2xl md:text-3xl font-bold text-teal-800">{surah.namaLatin}</h1>
        <p className="text-3xl md:text-4xl mt-2 font-arabic text-gray-700">{surah.nama}</p>
        <p className="text-gray-500 mt-1 text-sm">{surah.arti}</p>
        <div className="flex justify-center gap-3 mt-4">
          <span className="bg-teal-100 text-teal-700 px-3 py-1 rounded-full text-xs">{surah.tempatTurun}</span>
          <span className="bg-teal-100 text-teal-700 px-3 py-1 rounded-full text-xs">{surah.jumlahAyat} Ayat</span>
        </div>
      </div>
      <div className="border-t border-teal-100 my-5"></div>
      <div className="text-gray-700 leading-relaxed text-justify text-sm md:text-base" dangerouslySetInnerHTML={{ __html: surah.deskripsi }} />
    </div>
  );
}