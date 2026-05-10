import { useParams } from "react-router-dom";
import { useProduct } from "../features/products/useProduct";
import { useCartStore } from "../store/useCartStore";
import PageWrapper from "../components/layout/PageWrapper";

const ProductDetailPage = () => {
  const { id } = useParams();
  const { data: product, isLoading, isError } = useProduct(id!);
  const addItem = useCartStore((state) => state.addItem);

  if (isLoading) {
    return (
      <PageWrapper>
        <p>Loading product...</p>
      </PageWrapper>
    );
  }

  if (isError || !product) {
    return (
      <PageWrapper>
        <p className="text-red-500">Product not found.</p>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper>
      <div className="grid md:grid-cols-2 gap-10">
        
        <div className="bg-white rounded-2xl p-8 flex items-center justify-center">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-80 object-contain"
          />
        </div>

        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            {product.title}
          </h1>

          <p className="mt-4 text-gray-600">
            {product.description}
          </p>

          <div className="mt-6 flex items-center gap-4">
            <span className="text-2xl font-semibold text-gray-900">
              ${product.price}
            </span>

            <span className="text-sm bg-gray-100 px-3 py-1 rounded-full">
              ⭐ {product.rating.rate}
            </span>
          </div>

          <button
            onClick={() => addItem({ ...product, quantity: 1 })}
            className="mt-8 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-2xl transition"
          >
            Add to Cart
          </button>
        </div>

      </div>
    </PageWrapper>
  );
};

export default ProductDetailPage;