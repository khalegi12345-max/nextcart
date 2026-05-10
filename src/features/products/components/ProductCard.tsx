import type { Product } from "../../../types/Product";
import { useCartStore } from "../../../store/useCartStore";
import { ShoppingBagIcon } from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

interface Props {
  product: Product;
}

const ProductCard = ({ product }: Props) => {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition duration-300 p-4 group">
      {/* بخش قابل کلیک برای رفتن به صفحه جزئیات */}
      <Link to={`/product/${product.id}`}>
        <div className="h-48 flex items-center justify-center mb-4">
          <img
            src={product.image}
            alt={product.title}
            className="h-full object-contain group-hover:scale-105 transition duration-300"
          />
        </div>

        <h2 className="text-sm font-medium text-gray-800 line-clamp-2 mb-2">
          {product.title}
        </h2>
      </Link>

      <div className="flex items-center justify-between mt-3">
        <span className="text-lg font-semibold text-gray-900">
          ${product.price}
        </span>

        <span className="text-xs bg-gray-100 px-2 py-1 rounded-full">
          ⭐ {product.rating.rate}
        </span>
      </div>

      {/* دکمه جدا از Link که باعث navigation نشه */}
      <button
        onClick={() => {
          addItem({ ...product, quantity: 1 });

          toast.success(`${product.title.slice(0, 25)} added to cart 🛒`);
        }}
        className="w-full mt-4 bg-gray-900 text-white py-2.5 rounded-xl font-medium 
             hover:bg-indigo-600 transition flex items-center justify-center gap-2"
      >
        <ShoppingBagIcon className="h-5 w-5" />
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
