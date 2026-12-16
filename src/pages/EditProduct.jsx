import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ProductForm from "../components/ProductForm";
import { getProductById, updateProduct } from "../services/api";

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const data = await getProductById(id);
        setProduct(data);
        setError("");
      } catch (err) {
        setError(err.response?.data?.message || err.message || "Failed to load product");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleSubmit = async (productData) => {
    try {
      setSubmitting(true);
      setError("");
      await updateProduct(id, productData);
      navigate("/products");
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Failed to update product");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Edit Product</h2>
        <p className="text-sm text-slate-500">Update product details</p>
      </div>

      {error && (
        <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm max-w-2xl">
          {error}
        </div>
      )}

      {loading ? (
        <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-slate-500 max-w-2xl">
          Loading product...
        </div>
      ) : (
        product && (
          <ProductForm
            initialData={product}
            onSubmit={handleSubmit}
            submitting={submitting}
            submitLabel="Update Product"
          />
        )
      )}
    </div>
  );
}
