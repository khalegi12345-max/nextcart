import {
  ShoppingBagIcon,
  MagnifyingGlassIcon,
  SunIcon,
  MoonIcon,
} from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";
import { useCartStore } from "../../store/useCartStore";
import { useUIStore } from "../../store/useUIStore";
import { useThemeStore } from "../../store/useThemeStore";
import UserMenu from "./UserMenu";
import { motion } from "framer-motion";

const Navbar = () => {
  const itemCount = useCartStore((state) => state.getItemCount());
  const openCart = useUIStore((state) => state.openCart);
  const cartBounce = useUIStore((state) => state.cartBounce);
  const { isDarkMode, toggleDarkMode } = useThemeStore();

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/70 dark:bg-gray-900/70 border-b border-gray-200 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white"
        >
          NextCart
        </Link>

        {/* Navigation (فقط Shop) */}
        <nav className="hidden md:flex gap-8 text-sm font-medium text-gray-700 dark:text-gray-300">
          <Link
            to="/"
            className="hover:text-black dark:hover:text-white transition"
          >
            Shop
          </Link>
        </nav>

        {/* Right Section */}
        <div className="flex items-center gap-5">

          {/* Search */}
          <div className="hidden md:flex items-center bg-gray-100 dark:bg-gray-800 rounded-full px-3 py-1.5 transition-colors">
            <MagnifyingGlassIcon className="h-4 w-4 text-gray-500 dark:text-gray-400 mr-2" />
            <input
              type="text"
              placeholder="Search products..."
              className="bg-transparent outline-none text-sm w-40 dark:text-white placeholder-gray-400"
            />
          </div>

          {/* Dark Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition text-gray-700 dark:text-gray-300"
          >
            {isDarkMode ? (
              <SunIcon className="h-6 w-6 text-yellow-400" />
            ) : (
              <MoonIcon className="h-6 w-6 text-gray-800" />
            )}
          </button>

          {/* Cart */}
          <button onClick={openCart} className="relative">
            <ShoppingBagIcon className="h-6 w-6 text-gray-800 dark:text-gray-200" />

            {itemCount > 0 && (
              <motion.span
                animate={cartBounce ? { scale: [1, 1.3, 1] } : { scale: 1 }}
                transition={{ duration: 0.4 }}
                className="absolute -top-2 -right-2 bg-indigo-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full"
              >
                {itemCount}
              </motion.span>
            )}
          </button>

          {/* User Menu */}
          <UserMenu />

        </div>
      </div>
    </header>
  );
};

export default Navbar;