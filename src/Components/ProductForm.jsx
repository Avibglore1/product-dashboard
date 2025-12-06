import React, { useState } from 'react'

export default function ProductForm({onAdd}){
    const [title, setTitle] = useState("");
    const [price, setPrice] = useState("");
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('');
    const [image, setImage] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(null);

    async function handleSubmit(e) {
        e.preventDefault();
        setMessage(null);
        setLoading(true);

        const payload = {
            title,
            price: Number(price),
            description,
            category,
            image: image || "https://via.placeholder.com/150",
        }

        const res = await onAdd(payload);
        if(res.success){
            setMessage("Product added successfully");
            setTitle("");
            setPrice("");
            setDescription("");
            setCategory("");
            setImage("");
            setTimeout(() => setMessage(null), 2000);
        }else {
            setMessage("Failed to add product.");
        } 

        return(
            <div className="bg-white shadow rounded-lg p-5">
                <h2 className="text-lg font-semibold mb-3">Add New Product</h2>
                <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                    <input
                    className="border p-2 rounded"
                    placeholder="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    />
                    <input 
                    className='border p-2 rounded' 
                    placeholder='Price'
                    value={price}
                    type="number"
                    step="0.01"
                    onChange={e=>setPrice(e.target.value)}
                    required
                    />
                    <input
                    className="border p-2 rounded"
                    placeholder="Category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    />
                    <input 
                    className='border p-2 rounded'
                    placeholder='Image URL'
                    value={image}
                    onChange={e=>setImage(e.target.value)}
                    />
                    <textarea 
                    className='border p-2 rounded'
                    placeholder='Description'
                    value={description}
                    onChange={e=>setDescription(e.target.value)}
                    />
                    <button
                    type='submit'
                    disabled = {loading}
                    className='bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-50'
                    >
                        {loading ? "Adding..." : "Add Product"}
                    </button>
                    {message && <p className="text-sm text-gray-600">{message}</p>}
                </form>
            </div>
        )
    }
}