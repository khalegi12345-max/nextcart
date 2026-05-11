import { useCategories } from "../useCategories";

interface Props {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  sortOption: string;
  onSortChange: (value: string) => void;
}

const ProductFilters = ({
  selectedCategory,
  onSelectCategory,
  sortOption,
  onSortChange,
}: Props) => {
  const { data: categories } = useCategories();

  return (
    <div className="sticky top-24 space-y-8">
      {/* Categories */}
      <div>
        <h3 className="font-semibold mb-3">Categories</h3>

        <div className="space-y-2">
          <button
            onClick={() => onSelectCategory("")}
            className={`block text-left w-full ${
              selectedCategory === ""
                ? "text-indigo-600 font-medium"
                : "text-gray-600"
            }`}
          >
            All
          </button>

          {categories?.map((cat) => (
            <button
              key={cat}
              onClick={() => onSelectCategory(cat)}
              className={`block text-left w-full capitalize ${
                selectedCategory === cat
                  ? "text-indigo-600 font-medium"
                  : "text-gray-600"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Sorting */}
      <div>
        <h3 className="font-semibold mb-3">Sort by</h3>

        <select
          value={sortOption}
          onChange={(e) => onSortChange(e.target.value)}
          className="w-full border rounded-lg px-3 py-2 text-sm"
        >
          <option value="">Default</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>
    </div>
  );
};

export default ProductFilters;
