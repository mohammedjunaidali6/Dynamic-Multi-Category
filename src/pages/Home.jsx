import data from "../data/data.json";
import CategorySection from "../components/CategorySection";

export default function Home() {
  const groupedData = data.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});

  return (
    <div className="bg-gray-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {Object.keys(groupedData).map((category) => (
          <CategorySection
            key={category}
            title={category}
            items={groupedData[category]}
          />
        ))}
      </div>
    </div>
  );
}
