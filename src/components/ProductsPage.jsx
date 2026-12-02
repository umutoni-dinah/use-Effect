import { Link } from "react-router-dom";

export default function ProductsPage({ products, onDelete }) {
    const data = products || [];
    console.log(data);

  return (
    <>
      <div className="p-4 flex flex-col items-center justify-center">
          <section className="w-full max-w-7xl justify-center items-center">
            <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4 h-full w-full">
              {data.products.map((product) => (
                <li
                  className="bg-gray-100 p-4 rounded-md shadow-md"
                  key={product.id}
                >
                  <img
                    src={product.thumbnail || product.images?.[0]}
                    alt={product.title}
                    className="w-full h-48 object-cover rounded-md mb-2"
                  />
                  <Link
                    to={`/products/${product.id}`}
                    className="text-lg font-bold hover:text-green-500"
                  >
                    {product.title}
                  </Link>
                  <h3 className="text-sm line-clamp-3">
                    {product.description}
                  </h3>
                  <p className="">{product.category}</p>
                  <div className="flex items-center justify-between mt-2">
                    <p>
                      <span className="text-gray-500 line-through">
                        ${product.price}
                      </span>
                      <span className="text-green-500 font-bold ml-2">
                        ${product.discountPercentage}
                      </span>
                    </p>
                    <span className="text-gray-500">
                      Rating: {product.rating}
                    </span>
                  </div>
                  {onDelete && <button type="button" onClick={() => onDelete(product.id)} className="mt-3 rounded bg-red-700 px-3 py-1 text-white">Delete</button>}
                </li>
              ))}
            </ul>
          </section>
      </div>
    </>
  );
}
