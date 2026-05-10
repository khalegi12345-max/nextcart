import type { Product } from "../../../types/product";

interface Props {
  product: Product;
}

const ProductCard = ({ product }: Props) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition duration-300 p-4 group">
      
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

      <div className="flex items-center justify-between mt-3">
        <span className="text-lg font-semibold text-gray-900">
          ${product.price}
        </span>

        <span className="text-xs bg-gray-100 px-2 py-1 rounded-full">
          ⭐ {product.rating.rate}
        </span>
      </div>
    </div>
  );
};

export default ProductCard;