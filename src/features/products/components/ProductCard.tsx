import type { Product } from "../../../types/Product";
import { useCartStore } from "../../../store/useCartStore";
import { useUIStore } from "../../../store/useUIStore";
import { ShoppingBagIcon } from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

interface Props {
  product: Product;
}

const ProductCard = ({ product }: Props) => {
  const addItem = useCartStore((state) => state.addItem);
  const triggerCartBounce = useUIStore((state) => state.triggerCartBounce);

  return (
    /* ✅ اضافه شدن استایل‌های dark:bg-gray-800 و dark:border */
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm hover:shadow-md border border-transparent dark:border-gray-700 transition duration-300 p-4 group flex flex-col justify-between">
      
      <Link to={`/product/${product.id}`}>
        <div className="h-48 flex items-center justify-center mb-4 bg-white rounded-xl p-2">
          <img
            src={product.image}
            alt={product.title}
            className="h-full object-contain group-hover:scale-105 transition duration-300"
          />
        </div>

        <h2 className="text-sm font-medium text-gray-800 dark:text-gray-200 line-clamp-2 mb-2">
          {product.title}
        </h2>
      </Link>

      <div>
        <div className="flex items-center justify-between mt-3">
          <span className="text-lg font-semibold text-gray-900 dark:text-white">
            ${product.price}
          </span>

          <span className="text-xs bg-gray-100 dark:bg-gray-700 dark:text-gray-300 px-2 py-1 rounded-full">
            ⭐ {product.rating.rate}
          </span>
        </div>

        <button
          onClick={() => {
            addItem({ ...product, quantity: 1 });
            triggerCartBounce();
            toast.success(`${product.title.slice(0, 25)} added to cart 🛒`);
          }}
          className="w-full mt-4 bg-gray-900 dark:bg-indigo-600 text-white py-2.5 rounded-xl font-medium hover:bg-indigo-600 dark:hover:bg-indigo-700 transition flex items-center justify-center gap-2"
        >
          <ShoppingBagIcon className="h-5 w-5" />
          Add to Cart
        </button>
      </div>

    </div>
  );
};

export default ProductCard;