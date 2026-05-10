import { useProducts } from "../features/products/useProducts";
import ProductCard from "../features/products/components/ProductCard";
import ProductSkeleton from "../features/products/components/ProductSkeleton";

const HomePage = () => {
  const { data, isLoading, isError } = useProducts();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, index) => (
          <ProductSkeleton key={index} />
        ))}
      </div>
    );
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
