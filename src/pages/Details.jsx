import { useLocation, useNavigate } from "react-router-dom";

export default function Details() {
  const { state: item } = useLocation();
  const navigate = useNavigate();

  if (!item) return <div>No Data</div>;

  return (
    <div className="bg-gray-100 min-h-screen p-6">
      <div className="max-w-6xl mx-auto bg-white rounded-lg shadow p-6 grid md:grid-cols-2 gap-8">
        {/* LEFT - IMAGE */}
        <div className="flex items-center justify-center bg-gray-100 rounded-lg p-4">
          <img src={item.image} className="max-h-[400px] object-contain" />
        </div>

        {/* RIGHT - DETAILS */}
        <div>
          <button onClick={() => navigate(-1)} className="text-blue-600 mb-4">
            ← Back
          </button>

          <h1 className="text-2xl font-bold text-gray-800">{item.itemname}</h1>

          <p className="text-gray-500 mb-4">{item.category}</p>

          {/* Price */}
          <p className="text-2xl font-bold text-green-600 mb-6">
            ₹ {Math.floor(Math.random() * 90000 + 10000)}
          </p>

          {/* Properties */}
          <div className="space-y-3">
            {item.itemprops.map((prop, index) => (
              <div key={index} className="flex justify-between border-b pb-2">
                <span className="text-gray-600">{prop.label}</span>
                <span className="font-medium">{prop.value}</span>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="mt-6 flex gap-4">
            <button className="bg-yellow-400 px-6 py-2 rounded font-semibold">
              Add to Cart
            </button>

            <button className="bg-orange-500 text-white px-6 py-2 rounded font-semibold">
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
