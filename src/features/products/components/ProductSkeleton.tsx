const ProductSkeleton = () => {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-4 animate-pulse">
      
      <div className="h-48 bg-gray-200 rounded-lg mb-4"></div>

      <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>

      <div className="flex justify-between mt-4">
        <div className="h-4 bg-gray-200 rounded w-1/4"></div>
        <div className="h-4 bg-gray-200 rounded w-1/6"></div>
      </div>
    </div>
  );
};

export default ProductSkeleton;