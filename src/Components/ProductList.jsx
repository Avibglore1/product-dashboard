import React from 'react'

export default function ProductList({products, onEdit, onDelete}){
    if(!products.length) return (
      <p className="text-gray-600 text-lg text-center mt-10">
        No products found.
      </p>
    )

    return(
        <div className="overflow-x-auto bg-white shadow rounded-lg ">
            <table className="min-w-full text-sm text-left h-full">
                 <thead className="bg-gray-100 text-gray-700 uppercase text-xs">
                    <tr>
                        <th className="px-4 py-3">ID</th>
                        <th className="px-4 py-3">Image</th>
                        <th className="px-4 py-3">Title</th>
                        <th className="px-4 py-3">Category</th>
                        <th className="px-4 py-3">Price</th>
                        <th className="px-4 py-3">Actions</th>
                    </tr>
                 </thead>
                 <tbody>
                    {
                        products.map(p=>(
                            <tr key={p.id} className='border-b hover:bg-gray-50 transition h-full'>
                                <td className="px-4 py-3">{p.id}</td>
                                <td className="px-4 py-3">
                                    <img
                                    src={p.image}
                                    alt={p.title}
                                    className="w-12 h-12 object-cover rounded"
                                    />
                                </td>
                                <td className="px-4 py-3 font-medium text-gray-800">
                                    {p.title}
                                </td>
                                <td className="px-4 py-3 capitalize">
                                    {p.category}
                                </td>
                                <td className="px-4 py-3 capitalize">
                                    {p.price}
                                </td>
                                <td className="px-4 py-3 space-x-2 flex justify-center items-center h-full">
                                    <button
                                    onClick={() => onEdit(p)}
                                    className="px-3 py-1 bg-blue-500 text-white rounded-md hover:bg-blue-600"
                                    >
                                        Edit
                                    </button>
                                    <button
                                    onClick={() => {
                                    if (confirm("Delete this product?")) onDelete(p.id);
                                    }}
                                    className="px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))
                    }
                 </tbody>
            </table>
        </div>
    )
}