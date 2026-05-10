import { Link } from "react-router-dom";
import { useProducts } from "../features/products/useProducts";
import ProductCard from "../features/products/components/ProductCard";
import PageWrapper from "../components/layout/PageWrapper";

const HomePage = () => {
  const { data: products } = useProducts();

  const featured = products?.slice(0, 6);

  return (
    <PageWrapper>
      <div className="space-y-20">
        
        {/* Hero Section */}
        <section className="text-center py-20">
          <h1 className="text-5xl font-bold tracking-tight text-gray-900">
            Discover Modern Shopping
          </h1>

          <p className="mt-6 text-gray-600 max-w-2xl mx-auto">
            Explore curated products with smooth experience and modern design.
          </p>

          <Link
            to="/shop"
            className="inline-block mt-8 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl transition"
          >
            Shop Now
          </Link>
        </section>

        {/* Featured Products */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">Featured Products</h2>

            <Link
              to="/shop"
              className="text-indigo-600 hover:underline font-medium"
            >
              View All →
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {featured?.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

      </div>
    </PageWrapper>
  );
};

export default HomePage;