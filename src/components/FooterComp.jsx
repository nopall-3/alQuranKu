// components/FooterComp.jsx
import { Footer } from "flowbite-react";
import imageLogo from "../assets/alQuran.jpg";

export default function FooterComp() {
  return (
    <Footer className="bg-teal-900 text-white mt-16">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-3">
              <img src={imageLogo} alt="logo" className="w-8 h-8 sm:w-10 sm:h-10 rounded-full" />
              <span className="text-lg sm:text-xl font-semibold">AlQuran Digital</span>
            </div>
            <p className="mt-3 text-sm text-teal-100">
              Baca Al-Qur'an online dengan terjemahan dan audio.
            </p>
          </div>
          <div>
            <h2 className="font-semibold mb-3">Navigasi</h2>
            <ul className="space-y-2 text-sm text-teal-100">
              <li className="hover:text-white cursor-pointer">Beranda</li>
              <li className="hover:text-white cursor-pointer">Baca Quran</li>
              <li className="hover:text-white cursor-pointer">Surah</li>
              <li className="hover:text-white cursor-pointer">Juz</li>
              <li className="hover:text-white cursor-pointer">Tafsir</li>
              <li className="hover:text-white cursor-pointer">Doa</li>
            </ul>
          </div>
          <div>
            <h2 className="font-semibold mb-3">Tentang</h2>
            <p className="text-sm text-teal-100">
              Aplikasi digital untuk memudahkan membaca dan memahami Al-Qur'an.
            </p>
          </div>
        </div>
        <div className="border-t border-teal-800 mt-8 pt-4 text-center text-sm text-teal-200">
          © {new Date().getFullYear()} AlQuran Digital. All rights reserved.
        </div>
      </div>
    </Footer>
  );
}