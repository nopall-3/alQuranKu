// components/NavbarComp.jsx
import { Navbar, NavbarBrand } from "flowbite-react";
import imageLogo from "../assets/alQuran.jpg";

export function NavbarComp() {
  return (
    <Navbar fluid className="bg-white/90 backdrop-blur-md shadow-md border-b border-teal-100 sticky top-0 z-50">
      <div className="w-full flex justify-center">
        <NavbarBrand href="/" className="flex items-center gap-3 group">
          <img
            src={imageLogo}
            alt="Logo AlQuran"
            className="h-10 w-10 sm:h-12 sm:w-12 rounded-full object-cover border-2 border-teal-400 transition-transform duration-300 group-hover:scale-105"
          />
          <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-teal-700 to-blue-700 bg-clip-text text-transparent">
            AlQuran Digital
          </span>
        </NavbarBrand>
      </div>
    </Navbar>
  );
}