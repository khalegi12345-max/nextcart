import { TrashIcon, MinusIcon, PlusIcon } from "@heroicons/react/24/outline";
import { useCartStore } from "../store/useCartStore";

const CartPage = () => {
  const items = useCartStore((s) => s.items);
  const removeItem = useCartStore((s) => s.removeItem);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const clearCart = useCartStore((s) => s.clearCart);
  const totalPrice = useCartStore((s) => s.getTotalPrice());

  if (items.length === 0) {
    return (
      <div className="py-10">
        <h1 className="text-2xl font-bold text-gray-900">Your cart</h1>
        <p className="mt-4 text-gray-600">Cart is empty.</p>
      </div>
    );
  }

  return (
    <div className="py-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Your cart</h1>

        <button
          onClick={clearCart}
          className="text-sm font-medium text-red-600 hover:text-red-700"
        >
          Clear cart
        </button>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-gray-200 p-4 flex gap-4"
            >
              <div className="w-24 h-24 flex items-center justify-center rounded-xl bg-gray-50">
                <img
                  src={item.image}
                  alt={item.title}
                  className="max-h-20 object-contain"
                />
              </div>

              <div className="flex-1">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="font-semibold text-gray-900 line-clamp-2">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-sm text-gray-600">${item.price}</p>
                  </div>

                  <button
                    onClick={() => removeItem(item.id)}
                    className="p-2 rounded-xl hover:bg-gray-100"
                    aria-label="Remove item"
                  >
                    <TrashIcon className="h-5 w-5 text-gray-600" />
                  </button>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div className="inline-flex items-center gap-2 bg-gray-100 rounded-full px-3 py-1.5">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="p-1"
                      aria-label="Decrease"
                    >
                      <MinusIcon className="h-4 w-4" />
                    </button>

                    <span className="min-w-6 text-center text-sm font-medium">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="p-1"
                      aria-label="Increase"
                    >
                      <PlusIcon className="h-4 w-4" />
                    </button>
                  </div>

                  <p className="font-semibold text-gray-900">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <aside className="bg-white rounded-2xl border border-gray-200 p-5 h-fit">
          <h3 className="text-lg font-semibold text-gray-900">Summary</h3>
          <div className="mt-4 flex items-center justify-between">
            <span className="text-gray-600">Total</span>
            <span className="text-xl font-bold text-gray-900">
              ${totalPrice.toFixed(2)}
            </span>
          </div>

          <button className="mt-6 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 rounded-2xl transition">
            Checkout
          </button>
        </aside>
      </div>
    </div>
  );
};

export default CartPage;
