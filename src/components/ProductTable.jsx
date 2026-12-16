import { Link } from "react-router-dom";

export default function ProductTable({ products, onDelete, deletingId }) {
  if (products.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-slate-500">
        No products found. Add your first product to see it here.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-600">
            <th className="py-3.5 px-4">Product</th>
            <th className="py-3.5 px-4">Category</th>
            <th className="py-3.5 px-4">Price</th>
            <th className="py-3.5 px-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 text-sm">
          {products.map((product) => (
            <tr key={product._id} className="hover:bg-slate-50 transition-colors">
              <td className="py-3.5 px-4">
                <div className="flex items-center gap-3">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-11 h-11 rounded-lg object-cover border border-slate-200 bg-slate-100 flex-shrink-0"
                    onError={(e) => {
                      e.currentTarget.src = "https://via.placeholder.com/80?text=No+Image";
                    }}
                  />
                  <div>
                    <p className="font-medium text-slate-900">{product.name}</p>
                    <p className="text-xs text-slate-500 line-clamp-1 max-w-xs">
                      {product.description}
                    </p>
                  </div>
                </div>
              </td>
              <td className="py-3.5 px-4">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-700">
                  {product.category}
                </span>
              </td>
              <td className="py-3.5 px-4 font-medium text-slate-900">
                ${Number(product.price).toFixed(2)}
              </td>
              <td className="py-3.5 px-4 text-right space-x-2 whitespace-nowrap">
                <Link
                  to={`/products/edit/${product._id}`}
                  className="inline-block px-3 py-1.5 rounded-md text-xs font-medium bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition-colors"
                >
                  Edit
                </Link>
                <button
                  type="button"
                  onClick={() => onDelete(product._id)}
                  disabled={deletingId === product._id}
                  className="px-3 py-1.5 rounded-md text-xs font-medium bg-red-50 text-red-700 hover:bg-red-100 disabled:opacity-50 transition-colors cursor-pointer"
                >
                  {deletingId === product._id ? "Deleting..." : "Delete"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
