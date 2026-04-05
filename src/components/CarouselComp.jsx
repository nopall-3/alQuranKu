// components/CarouselComp.jsx
import { Carousel } from "flowbite-react";
import { useEffect } from "react";
import AOS from "aos";

export function CarouselComp() {
  useEffect(() => {
    AOS.refresh();
  }, []);

  return (
    <div className="h-64 sm:h-80 md:h-96 lg:h-[440px] rounded-2xl overflow-hidden shadow-xl" data-aos="fade-down">
      <Carousel slideInterval={5000} pauseOnHover>
        {/* Slide 1 - Masjid Nabawi */}
        <div className="relative h-full w-full">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1609599006353-e629aaabfeae?w=1600')",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50" />
          <div className="relative h-full flex flex-col items-center justify-center text-center px-4 text-white">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 drop-shadow-lg">
              Selamat Datang
            </h1>
            <p className="text-base sm:text-lg md:text-xl max-w-2xl">
              Temukan kedamaian dengan membaca Al-Qur'an setiap hari.
            </p>
          </div>
        </div>

        {/* Slide 2 - Kaligrafi + Ayat */}
        <div className="relative h-full w-full">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1585032226651-759b368d7246?w=1600')",
            }}
          />
          <div className="absolute inset-0 bg-black/60" />
          <div className="relative h-full flex flex-col items-center justify-center text-center px-4 text-white">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-arabic mb-3 leading-relaxed">
              ٱلْقُرْءَانَ هُدًۭى لِّلنَّاسِ
            </h2>
            <p className="text-sm sm:text-base md:text-lg max-w-2xl">
              "Al-Qur'an itu petunjuk bagi manusia" (QS. Al-Baqarah: 185)
            </p>
          </div>
        </div>

        {/* Slide 3 - Orang membaca Al-Qur'an */}
        <div className="relative h-full w-full">
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?w=1600')",
            }}
          />
          <div className="absolute inset-0 bg-black/60" />
          <div className="relative h-full flex flex-col items-center justify-center text-center px-4 text-white">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3">
              Mudah & Lengkap
            </h2>
            <p className="text-sm sm:text-base md:text-lg max-w-2xl">
              Nikmati fitur terjemahan, audio, dan tafsir dalam satu aplikasi.
            </p>
          </div>
        </div>
      </Carousel>
    </div>
  );
}