import { useEffect, useState } from "react";
import ProductForm from "./Components/ProductForm";
import ProductList from "./Components/ProductList";
import EditProductModal from "./Components/EditProductModal";
import { api } from "./services/api";

export default function App(){
  const [products, setProducts] = useState([]);
  const [loading,setLoading] = useState(false);
  const [error, setError] =  useState(null);
  const [search, setSearch] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(()=>{fetchProducts()},[])

  async function fetchProducts(){
    setLoading(true);
    setError(null);

    try {
      const res = await api.get("/products");
      setProducts(res.data);
    } catch (error) {
      setError('Failed to fetch products')
    } finally{
      setLoading(false)
    }
  }

  async function handleAdd(productData){
    try {
      const res = await api.post('/products', productData);
      setProducts(prev=>[res.data, ...prev]);
      return {success: true}
    } catch (error) {
      return {success: false, message: `Add failed`}
    }    
  }

  async function handleEdit(id, updates){
    try {
      const res = await api.put(`/products/${id}`, updates);
      setProducts(prev=>prev.map(p=>p.id===id ? {...p,...res.data} : p))
      return {success: true}
    } catch (error) {
       return {success: false, message: `Update failed`}
    }
  }

  async function handleDelete(id){
    try {
      await api.delete(`/products/${id}`);
      setProducts(prev=>prev.filter(p=>p.id !== id))
      return {success: true}
    } catch (error) {
      return {success: false, message: 'Delete failed'}
    }
  }

  const filteredProducts = products.filter(p=>
    p.title.toLowerCase().includes(search.toLowerCase()) || 
    p.category.toLowerCase().includes(search.toLowerCase())
  )


  return(
    <div className="min-h-screen flex flex-col bg-gray-100 text-gray-900">
      <header className="bg-gradient-to-r from-sky-500 to-indigo-500 text-white py-5 shadow-md">
         <h1 className="text-center text-3xl font-bold tracking-wide">
           Product Management Dashboard
         </h1>
      </header>
       <main className="flex flex-col md:flex-row flex-1 gap-6 p-6 max-w-7xl mx-auto w-full">
         <section className="w-full md:w-80 space-y-4">
          <ProductForm onAdd={handleAdd} />
          <div className="bg-white shadow p-4 rounded-lg flex gap-3">
            <input
              type="text"
              placeholder="Search title or category..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 border border-gray-300 p-2 rounded-md focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            />
            <button
              onClick={() => setSearch("")}
              className="px-3 py-2 bg-gray-200 rounded-md hover:bg-gray-300"
            >
              Clear
            </button>
          </div>
         </section>
         <section className="flex-1">
          {loading && (
            <p className="text-center text-gray-600 text-lg py-4">
              Loading products...
            </p>
          )}

          {error && (
            <p className="text-center text-red-500 bg-red-100 py-2 rounded">
              {error}
            </p>
          )}
          {!loading && !error && (
            <ProductList
              products={filteredProducts}
              onEdit={(p) => setSelectedProduct(p)}
              onDelete={handleDelete}
            />
          )}
         </section>
       </main>
       {selectedProduct && (
        <EditProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onSave={async (id, updates) => {
            const res = await handleEdit(id, updates);
            if (res.success) setSelectedProduct(null);
          }}
        />
      )}
      <footer className="py-4 text-center text-gray-500 border-t bg-white">
        Built with ❤️ using React + TailwindCSS + FakeStore API
      </footer>
    </div>
  )
}