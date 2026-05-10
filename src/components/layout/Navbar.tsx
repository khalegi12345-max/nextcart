import {
  ShoppingBagIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";
import { useCartStore } from "../../store/useCartStore";

const Navbar = () => {
  // گرفتن تعداد آیتم‌ها از استور
  const itemCount = useCartStore((state) => state.getItemCount());

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/70 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold tracking-tight text-gray-900"
        >
          NextCart
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex gap-8 text-sm font-medium text-gray-700">
          <Link to="/" className="hover:text-black transition">
            Home
          </Link>
          <Link to="/shop" className="hover:text-black transition">
            Shop
          </Link>
          <Link to="/contact" className="hover:text-black transition">
            Contact
          </Link>
        </nav>

        {/* Right Section (Search + Cart) */}
        <div className="flex items-center gap-4">
          
          {/* Search */}
          <div className="hidden md:flex items-center bg-gray-100 rounded-full px-3 py-1.5">
            <MagnifyingGlassIcon className="h-4 w-4 text-gray-500 mr-2" />
            <input
              type="text"
              placeholder="Search..."
              className="bg-transparent outline-none text-sm w-40"
            />
          </div>

          {/* Cart Icon (فقط همین یدونه موند) */}
          <Link to="/cart" className="relative">
            <ShoppingBagIcon className="h-6 w-6 text-gray-800" />

            {/* نمایش تعداد فقط اگر بیشتر از 0 بود */}
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-indigo-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {itemCount}
              </span>
            )}
          </Link>

        </div>
      </div>
    </header>
  );
};

export default Navbar;