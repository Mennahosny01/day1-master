export default async function ProductDetails({ params }) {
  const { id } = params;

  const res = await fetch(`https://dummyjson.com/products/${id}`);
  const product = await res.json();

  return (
    <div className="p-8 flex flex-col md:flex-row gap-8">
      <img
        src={product.thumbnail}
        alt={product.title}
        className="w-full md:w-1/2 rounded-lg shadow-md object-cover"
      />
      <div>
        <h1 className="text-3xl font-bold mb-4">{product.title}</h1>
        <p className="text-gray-700 mb-3">{product.description}</p>
        <p className="text-xl font-semibold mb-3">💲{product.price}</p>
        <p className="text-sm text-gray-500 mb-6">
          Category: {product.category}
        </p>
        <button className="bg-gray-800 text-white px-6 py-2 rounded hover:bg-gray-700">
          Add to Cart
        </button>
      </div>
    </div>
  );
}
