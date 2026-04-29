import { useNavigate } from "react-router-dom";

export default function ProductCard({ item }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate("/details", { state: item })}
      className="bg-white rounded-lg shadow hover:shadow-xl transition-all duration-300 cursor-pointer group overflow-hidden"
    >
      {/* Image */}
      <div className="h-48 bg-gray-100 flex items-center justify-center overflow-hidden">
        <img
          src={item.image}
          alt={item.itemname}
          className="h-full object-contain group-hover:scale-105 transition duration-300"
        />
      </div>

      {/* Info */}
      <div className="p-3">
        <h3 className="text-sm font-semibold text-gray-800 truncate">
          {item.itemname}
        </h3>

        <p className="text-xs text-gray-500">{item.category}</p>

        {/* Highlight props */}
        <div className="text-xs text-gray-600 mt-2 space-y-1">
          {item.itemprops.slice(0, 2).map((prop, i) => (
            <p key={i}>
              {prop.label}: {prop.value}
            </p>
          ))}
        </div>

        {/* Fake price (for UI feel) */}
        <p className="mt-2 text-green-600 font-bold text-sm">
          ₹ {Math.floor(Math.random() * 90000 + 10000)}
        </p>
      </div>
    </div>
  );
}
