import { useProducts } from "../features/products/useProducts";
import ProductCard from "../features/products/components/ProductCard";
const HomePage = () => {
  const { data, isLoading, isError } = useProducts();

  if (isLoading) {
    return <p className="text-center">Loading products...</p>;
  }

  if (isError) {
    return <p className="text-center text-red-500">Something went wrong</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {data?.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default HomePage;