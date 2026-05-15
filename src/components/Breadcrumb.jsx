import { Link, useLocation } from "react-router-dom";
import SlashImg from "../assets/slash.png";
import RightArrowImg from "../assets/right-icon.svg";

export default function Breadcrumb({ sizeFilter, colorFilter }) {
  const location = useLocation();

  if (sizeFilter !== undefined || colorFilter !== undefined) {
    return (
      <div className="mb-4 bg-gray-200 rounded-md">
        <ul className="flex items-center text-xl text-[#2E4053] text-left">
          <li className="cursor-pointer p-4 rounded-md">All</li>
          {sizeFilter && (
            <>
              <img src={RightArrowImg} className="w-5 h-5" alt="" />
              <li className="cursor-pointer p-4 rounded-md capitalize">{sizeFilter}</li>
            </>
          )}
          {colorFilter && (
            <>
              <img src={RightArrowImg} className="w-5 h-5" alt="" />
              <li className="cursor-pointer p-4 rounded-md capitalize">{colorFilter}</li>
            </>
          )}
        </ul>
      </div>
    );
  }

  if (location.pathname.startsWith("/products")) {
    return (
      <div className="bg-white">
        <ul className="flex border p-2 gap-6 text-xl text-[#2E4053] items-center">
          <Link
            to="/home"
            className={`cursor-pointer hover:bg-[#E8DAEF] hover:text-black p-4 rounded-md ${
              location.pathname === "/home" && "bg-[#b572d6] text-white"
            }`}>
            Home
          </Link>
          <img src={RightArrowImg} className="w-5 h-5" alt="" />
          <Link
            to="/products"
            className={`hover:text-black cursor-pointer hover:bg-[#E8DAEF] p-4 rounded-md ${
              location.pathname === "/products" && "bg-[#b572d6] text-white"
            } ${
              location.pathname.includes("/products/") &&
              "bg-[#E8DAEF] text-black"
            }`}>
            Products
          </Link>
          {location.pathname.includes("/products/") && (
            <>
              <img src={RightArrowImg} className="w-5 h-5" alt="" />
              <Link
                to="/products"
                className={`hover:text-black cursor-pointer hover:bg-[#E8DAEF] p-4 rounded-md ${
                  location.pathname.includes("/products") &&
                  "bg-[#b572d6] text-white"
                }`}>
                Single Product
              </Link>
            </>
          )}
        </ul>
      </div>
    );
  }

  return (
    <div className="bg-white">
      <ul className="flex border p-2 gap-6 text-xl text-[#2E4053] items-center">
        <Link
          to="/home"
          className={`cursor-pointer hover:bg-[#E8DAEF] p-4 rounded-md ${
            location.pathname === "/home" && "bg-[#b572d6] text-white"
          }`}>
          Home
        </Link>
        <img src={SlashImg} className="w-5 h-5" alt="" />
        <Link
          to="/products"
          className={`cursor-pointer hover:bg-[#E8DAEF] p-4 rounded-md ${
            location.pathname === "/products" && "bg-[#b572d6] text-white"
          }`}>
          Products
        </Link>
        <img src={SlashImg} className="w-5 h-5" alt="" />
        <Link
          to="/about"
          className={`cursor-pointer hover:bg-[#E8DAEF] p-4 rounded-md ${
            location.pathname === "/about" && "bg-[#b572d6] text-white"
          }`}>
          About
        </Link>
        <img src={SlashImg} className="w-5 h-5" alt="" />
        <Link
          to="/faq"
          className={`cursor-pointer hover:bg-[#E8DAEF] p-4 rounded-md ${
            location.pathname === "/faq" && "bg-[#b572d6] text-white"
          }`}>
          FAQ
        </Link>
      </ul>
    </div>
  );
}
