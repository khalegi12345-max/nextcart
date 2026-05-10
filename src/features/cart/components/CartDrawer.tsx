import { motion, AnimatePresence } from "framer-motion";
import { useEffect } from "react";
import {
  XMarkIcon,
  TrashIcon,
  ShoppingBagIcon,
} from "@heroicons/react/24/outline";
import { useCartStore } from "../../../store/useCartStore";
import { useUIStore } from "../../../store/useUIStore";

const CartDrawer = () => {
  const { isCartOpen, closeCart } = useUIStore();
  const items = useCartStore((s) => s.items);
  const totalPrice = useCartStore((s) => s.getTotalPrice());
  const removeItem = useCartStore((s) => s.removeItem);

  // ✅ Scroll Lock وقتی Drawer بازه
  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isCartOpen]);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* ✅ Overlay */}
          <motion.div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
          />

          {/* ✅ Drawer */}
          <motion.div
            className="fixed top-0 right-0 h-full w-full sm:w-96 bg-white shadow-2xl z-50 flex flex-col"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 260, damping: 25 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b">
              <h2 className="text-xl font-bold text-gray-900">Your Cart</h2>

              <button
                onClick={closeCart}
                className="p-2 hover:bg-gray-100 rounded-full transition"
              >
                <XMarkIcon className="h-5 w-5 text-gray-600" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {items.length === 0 && (
                <div className="flex flex-col items-center justify-center h-full text-gray-400">
                  <ShoppingBagIcon className="h-16 w-16 mb-4 opacity-40" />
                  <p className="text-lg font-medium">Your cart is empty</p>
                  <button
                    onClick={closeCart}
                    className="mt-4 text-indigo-600 font-medium hover:underline"
                  >
                    Start Shopping →
                  </button>
                </div>
              )}

              {items.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-4 border-b pb-4"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-16 h-16 object-contain bg-gray-50 rounded-lg p-2"
                  />

                  <div className="flex-1">
                    <p className="text-sm font-medium line-clamp-1 text-gray-900">
                      {item.title}
                    </p>

                    <p className="text-sm text-gray-500 mt-1">
                      {item.quantity} × ${item.price}
                    </p>
                  </div>

                  <button
                    onClick={() => removeItem(item.id)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition"
                  >
                    <TrashIcon className="h-4 w-4" />
                  </button>
                </motion.div>
              ))}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t px-6 py-5 space-y-4">
                <div className="flex justify-between text-lg font-semibold">
                  <span>Total</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>

                <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl transition font-medium">
                  Checkout
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
