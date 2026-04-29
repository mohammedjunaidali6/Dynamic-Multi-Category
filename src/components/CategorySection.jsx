import ProductCard from "./ProductCard";

export default function CategorySection({ title, items }) {
  return (
    <div className="mb-10">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">{title}</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
        {items.map((item, index) => (
          <ProductCard key={index} item={item} />
        ))}
      </div>
    </div>
  );
}
