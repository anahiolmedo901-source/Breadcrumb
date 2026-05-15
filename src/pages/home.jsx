import { Link, Outlet, useLocation } from "react-router-dom";
import Breadcrumb from "../components/Breadcrumb";

export default function Home() {
  const location = useLocation();
  const isProductsRoute = location.pathname.startsWith("/products");

  return (
    <div className="min-h-screen bg-gray-200">
      <div className="flex flex-col items-center gap-8">
        <h1 className="text-4xl text-[#2E4053] mt-20">
          My Breadcrumb Component 🍞
        </h1>
        <Breadcrumb />
        <Outlet />
        {isProductsRoute && (
          <div className="flex gap-4 p-2">
            <Link to="/products" className="rounded-md p-2 bg-[#777] text-white">
              Products
            </Link>
            <Link to="/products/1" className="rounded-md p-2 bg-[#777] text-white">
              Single Product
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
