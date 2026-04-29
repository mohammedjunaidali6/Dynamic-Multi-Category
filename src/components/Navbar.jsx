export default function Navbar() {
  return (
    <div className="bg-blue-600 text-white px-6 py-3 flex justify-between items-center shadow">
      <h1 className="text-lg font-bold">Catalog App</h1>
      <input
        placeholder="Search products..."
        className="px-3 py-1 rounded text-black w-64"
      />
    </div>
  );
}
