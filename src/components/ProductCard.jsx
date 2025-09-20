export default function ProductCard({ product, onWishlist }) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-2xl transition">
      <img
        src={product.img}
        alt={product.name}
        className="h-48 w-full object-cover"
      />
      <div className="p-4">
        <h3 className="font-bold text-lg text-gray-800">{product.name}</h3>
        <p className="text-sm text-gray-500">{product.description}</p>
        <p className="mt-2 font-semibold text-indigo-600">${product.price}</p>
        <button
          onClick={() => onWishlist(product)}
          className="mt-3 w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-2 rounded-lg hover:opacity-90"
        >
          Add to Wishlist
        </button>
      </div>
    </div>
  );
}
