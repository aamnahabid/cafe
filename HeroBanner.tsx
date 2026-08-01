import React, { useState } from 'react';
import { Plus, Edit2, Trash2, CheckCircle2, XCircle, Search, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CategoryType, Product } from '../../types';

export const AdminProducts: React.FC = () => {
  const { products, categories, addProduct, updateProduct, deleteProduct, showToast } = useApp();

  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);

  // Form state for adding new product
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('5.50');
  const [categoryId, setCategoryId] = useState<CategoryType>('coffee');
  const [image, setImage] = useState('https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=800&q=80');
  const [calories, setCalories] = useState('220');
  const [isVegetarian, setIsVegetarian] = useState(true);

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.categoryName.toLowerCase().includes(search.toLowerCase())
  );

  const handleAddProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !price) return;

    const cat = categories.find((c) => c.id === categoryId);

    await addProduct({
      name,
      description,
      price: parseFloat(price),
      categoryId,
      categoryName: cat?.name || 'General',
      image,
      calories: parseInt(calories) || 200,
      isVegetarian,
      prepTimeMinutes: 5,
    });

    setModalOpen(false);
    setName('');
    setDescription('');
  };

  return (
    <div className="space-y-6">
      {/* Top Header & Actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search catalog items..."
            className="w-full bg-stone-800 text-stone-100 text-xs pl-10 pr-4 py-2.5 rounded-xl border border-stone-700 focus:outline-none focus:border-amber-500"
          />
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold text-xs flex items-center gap-1.5 shadow-lg transition-colors shrink-0"
        >
          <Plus className="w-4 h-4" /> Add New Item
        </button>
      </div>

      {/* Products Table */}
      <div className="overflow-x-auto rounded-3xl bg-stone-800/80 border border-stone-700/80 shadow-xl">
        <table className="w-full text-left text-xs text-stone-300">
          <thead className="bg-stone-900 text-amber-300 uppercase font-semibold text-[10px] tracking-wider border-b border-stone-700">
            <tr>
              <th className="p-4">Item</th>
              <th className="p-4">Category</th>
              <th className="p-4">Price</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-700/60">
            {filteredProducts.map((prod) => (
              <tr key={prod.id} className="hover:bg-stone-800 transition-colors">
                <td className="p-4 flex items-center gap-3">
                  <img src={prod.image} alt={prod.name} className="w-12 h-12 rounded-xl object-cover shrink-0 bg-stone-950" />
                  <div>
                    <h4 className="font-bold text-stone-100">{prod.name}</h4>
                    <p className="text-[10px] text-stone-400 line-clamp-1 max-w-xs">{prod.description}</p>
                  </div>
                </td>
                <td className="p-4 font-medium text-amber-200">{prod.categoryName}</td>
                <td className="p-4 font-bold text-stone-100">${prod.price.toFixed(2)}</td>
                <td className="p-4">
                  <button
                    onClick={() => updateProduct(prod.id, { isAvailable: !prod.isAvailable })}
                    className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase flex items-center gap-1 w-max ${
                      prod.isAvailable
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                        : 'bg-red-500/20 text-red-300 border border-red-500/40'
                    }`}
                  >
                    {prod.isAvailable ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                    {prod.isAvailable ? 'In Stock' : 'Out of Stock'}
                  </button>
                </td>
                <td className="p-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => deleteProduct(prod.id)}
                      className="p-2 text-stone-400 hover:text-red-400 rounded-lg hover:bg-stone-700 transition-colors"
                      title="Delete Product"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Product Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/80 backdrop-blur-md">
          <div className="bg-stone-900 border border-amber-800/60 rounded-3xl p-6 max-w-lg w-full space-y-4 text-stone-100 relative shadow-2xl">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 text-stone-400 hover:text-stone-100"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-serif text-xl font-bold text-amber-200">Add Menu Item</h3>

            <form onSubmit={handleAddProductSubmit} className="space-y-3 text-xs">
              <div>
                <label className="text-stone-300 block mb-1">Product Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="E.g., Iced Salted Maple Latte"
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl p-2.5 text-stone-100"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-stone-300 block mb-1">Category</label>
                  <select
                    value={categoryId}
                    onChange={(e) => setCategoryId(e.target.value as CategoryType)}
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl p-2.5 text-stone-100"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-stone-300 block mb-1">Price ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl p-2.5 text-stone-100"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-stone-300 block mb-1">Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={2}
                  placeholder="Ingredients and taste description..."
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl p-2.5 text-stone-100"
                  required
                />
              </div>

              <div>
                <label className="text-stone-300 block mb-1">Image URL</label>
                <input
                  type="text"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  className="w-full bg-stone-800 border border-stone-700 rounded-xl p-2.5 text-stone-100 font-mono text-[11px]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-amber-600 hover:bg-amber-500 text-stone-950 font-bold text-xs shadow-lg"
              >
                Create Product
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
