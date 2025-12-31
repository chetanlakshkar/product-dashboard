import React, { useEffect, useState } from "react";
import { getProducts, addProduct, updateProduct, deleteProduct } from "../api/productApi";
import ProductList from "../components/ProductList";
import ProductForm from "../components/ProductForm";
import SearchBar from "../components/SearchBar";

const Dashboard = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const res = await getProducts();
    setProducts(res.data);
  };

  const handleAdd = async (data) => {
    const res = await addProduct(data);
    setProducts([res.data, ...products]);
  };

  const handleUpdate = async (id, data) => {
    await updateProduct(id, data);
    setProducts(products.map(p => (p.id === id ? { ...p, ...data } : p)));
    setEditingProduct(null);
  };

  const handleDelete = async (id) => {
    await deleteProduct(id);
    setProducts(products.filter(p => p.id !== id));
  };

  const filteredProducts = products.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: 20 }}>
      <h2>Product Dashboard</h2>

      <SearchBar search={search} setSearch={setSearch} />

      <ProductForm
        onSubmit={editingProduct ? handleUpdate : handleAdd}
        editingProduct={editingProduct}
      />

      <ProductList
        products={filteredProducts}
        onEdit={setEditingProduct}
        onDelete={handleDelete}
      />
    </div>
  );
};

export default Dashboard;
