import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ProductForm from "../components/ProductForm";
import { createProduct } from "../services/api";

export default function AddProduct() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (productData) => {
    try {
      setSubmitting(true);
      setError("");
      await createProduct(productData);
      navigate("/products");
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Failed to create product");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Add New Product</h2>
        <p className="text-sm text-slate-500">Create a product and save it to MongoDB</p>
      </div>

      {error && (
        <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm max-w-2xl">
          {error}
        </div>
      )}

      <ProductForm onSubmit={handleSubmit} submitting={submitting} submitLabel="Create Product" />
    </div>
  );
}
