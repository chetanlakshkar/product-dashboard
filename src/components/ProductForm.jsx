import React, { useEffect, useState } from "react";

const ProductForm = ({ onSubmit, editingProduct }) => {
  const [form, setForm] = useState({
    title: "",
    price: "",
    category: ""
  });

  useEffect(() => {
    if (editingProduct) {
      setForm(editingProduct);
    }
  }, [editingProduct]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingProduct) {
      onSubmit(editingProduct.id, form);
    } else {
      onSubmit(form);
    }
    setForm({ title: "", price: "", category: "" });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      />
      <input
        placeholder="Price"
        value={form.price}
        onChange={(e) => setForm({ ...form, price: e.target.value })}
      />
      <input
        placeholder="Category"
        value={form.category}
        onChange={(e) => setForm({ ...form, category: e.target.value })}
      />
      <button type="submit">
        {editingProduct ? "Update" : "Add"}
      </button>
    </form>
  );
};

export default ProductForm;
