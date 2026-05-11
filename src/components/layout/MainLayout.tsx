import type { ReactNode } from "react";
import { useEffect } from "react";
import Navbar from "./Navbar";
import CartDrawer from "../../features/cart/components/CartDrawer";
import { useThemeStore } from "../../store/useThemeStore";

interface Props {
  children: ReactNode;
}

const MainLayout = ({ children }: Props) => {
  const isDarkMode = useThemeStore((state) => state.isDarkMode);

  // ✅ اضافه یا حذف کلاس dark از تگ html
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  return (
    /* ✅ استایل‌های دارک مود برای کل پس‌زمینه */
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <Navbar />
      <main className="max-w-7xl mx-auto px-6 py-10">
        {children}
      </main>
      <CartDrawer />
    </div>
  );
};

export default MainLayout;