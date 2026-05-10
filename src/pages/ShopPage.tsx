import { useState, useMemo } from "react";
import { useProducts } from "../features/products/useProducts";
import ProductCard from "../features/products/components/ProductCard";
import ProductFilters from "../features/products/components/ProductFilters";
import PageWrapper from "../components/layout/PageWrapper";

const ShopPage = () => {
  const { data: products, isLoading } = useProducts();

  const [selectedCategory, setSelectedCategory] = useState("");
  const [sortOption, setSortOption] = useState("");

  const filteredProducts = useMemo(() => {
    if (!products) return [];

    let result = [...products];

    if (selectedCategory) {
      result = result.filter(
        (p) => p.category === selectedCategory
      );
    }

    if (sortOption === "price-asc") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sortOption === "price-desc") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [products, selectedCategory, sortOption]);

  return (
    <PageWrapper>
      <div className="grid md:grid-cols-4 gap-10">
        
        {/* Sidebar */}
        <aside className="md:col-span-1">
          <ProductFilters
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            sortOption={sortOption}
            onSortChange={setSortOption}
          />
        </aside>

        {/* Products */}
        <div className="md:col-span-3">
          {isLoading ? (
            <p>Loading...</p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>

      </div>
    </PageWrapper>
  );
};

export default ShopPage;