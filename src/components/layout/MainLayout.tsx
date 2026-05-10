import type { ReactNode } from "react";
import Navbar from "./Navbar";
import CartDrawer from "../../features/cart/components/CartDrawer";

interface Props {
  children: ReactNode;
}

const MainLayout = ({ children }: Props) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-7xl mx-auto px-6 py-10">
        {children}
      </main>
      <CartDrawer />
    </div>
  );
};

export default MainLayout;