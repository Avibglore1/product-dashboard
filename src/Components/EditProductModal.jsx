import React, { useState } from 'react'

export default function EditProductModal({product, onClose, onSave}) {
    const [title, setTitle] = useState(product.title);
    const [price, setPrice] = useState(product.price);
    const [description, setDescription] = useState(product.description);
    const [category, setCategory] = useState(product.category);
    const [image, setImage] = useState(product.image);
    const [loading, setLoading] = useState(false);

    async function handleSave(e){
        e.preventDefault();
        setLoading(true);
        await onSave(product.id, { title, price, description, category, image });
        setLoading(false)
    }
  return (
   <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
         <div className="bg-white p-6 rounded-lg shadow-md w-[500px]">
            <h3 className="text-xl font-semibold mb-4">
                Edit Product
            </h3>
            <form onSubmit={handleSave} className="flex flex-col gap-3">
                <input 
                className='border p-2 rounded' 
                value={title}
                placeholder='Title'
                onChange={e=>setTitle(e.target.value)}
                required
                />
                <input 
                className='border p-2 rounded'
                type='number'
                step = '0.01'
                value={price}
                placeholder='Price'
                onChange={e=>setPrice(e.target.value)}
                required
                />
                <input
                className="border p-2 rounded"
                value={category}
                placeholder="Category"
                onChange={(e) => setCategory(e.target.value)}
                />
                <input 
                className='border p-2 rounded'
                value={image}
                placeholder='Image URL'
                onChange={e=>setImage(e.target.value)}
                />
                <textarea 
                className='border p-2 rounded'
                value={description}
                placeholder='description'
                onChange={e=>setDescription(e.target.value)}
                />
                <div className="flex justify-end gap-3 mt-4">
                    <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
                    >
                        Cancel
                    </button>
                    <button
                    type="submit"
                    disabled={loading}
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
                    >
                        {loading ? "Saving..." : "Save"}
                    </button>
                </div>
            </form>
         </div>
   </div>
  )
}

