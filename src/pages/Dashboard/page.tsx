import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar/page';

interface StockItem { name: string; category: string; price: number; qty: number; }

const defaultStock: StockItem[] = [
  { name: 'Gel Pen',           category: 'Pens',      price: 250,  qty: 50  },
  { name: 'Fountain Pen',      category: 'Pens',      price: 850,  qty: 20  },
  { name: 'Ball Pen',          category: 'Pens',      price: 150,  qty: 80  },
  { name: 'Simple Pencil',     category: 'Pencils',   price: 50,   qty: 100 },
  { name: 'Color Pencil',      category: 'Pencils',   price: 350,  qty: 40  },
  { name: 'School Notebook',   category: 'Notebooks', price: 300,  qty: 60  },
  { name: 'College Notebook',  category: 'Notebooks', price: 450,  qty: 35  },
  { name: 'Sketch Book',       category: 'Notebooks', price: 500,  qty: 25  },
  { name: 'School Bag',        category: 'Bags',      price: 2500, qty: 15  },
  { name: 'Laptop Bag',        category: 'Bags',      price: 4000, qty: 10  },
  { name: 'Whiteboard Marker', category: 'Markers',   price: 220,  qty: 45  },
  { name: 'Highlighter',       category: 'Markers',   price: 180,  qty: 55  },
  { name: 'Marker Pen',        category: 'Markers',   price: 200,  qty: 30  },
];

type Section = 'none' | 'view' | 'insert' | 'update' | 'delete';

export default function Dashboard() {
  const [stock, setStock] = useState<StockItem[]>(() => {
    const saved = localStorage.getItem('stockData');
    return saved ? JSON.parse(saved) : defaultStock;
  });
  const [activeSection, setActiveSection] = useState<Section>('none');
  const [cartCount, setCartCount] = useState(0);
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [newQty, setNewQty] = useState('');
  const [updateName, setUpdateName] = useState('');
  const [updatePrice, setUpdatePrice] = useState('');
  const [updateQty, setUpdateQty] = useState('');
  const [deleteName, setDeleteName] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    setCartCount(JSON.parse(localStorage.getItem('cart') || '[]').length);
  }, []);

  function saveStock(data: StockItem[]) {
    localStorage.setItem('stockData', JSON.stringify(data));
    setStock(data);
  }

  function showSection(s: Section) { setActiveSection(prev => prev === s ? 'none' : s); }

  function insertStock() {
    if (!newName || !newCategory || !newPrice || !newQty) { alert('Please fill all fields.'); return; }
    saveStock([...stock, { name: newName, category: newCategory, price: parseInt(newPrice), qty: parseInt(newQty) }]);
    alert(newName + ' added to stock!');
    setNewName(''); setNewCategory(''); setNewPrice(''); setNewQty('');
  }

  function updateStock() {
    const idx = stock.findIndex(i => i.name.toLowerCase() === updateName.toLowerCase());
    if (idx === -1) { alert('Product not found.'); return; }
    const updated = [...stock];
    if (updatePrice) updated[idx].price = parseInt(updatePrice);
    if (updateQty)   updated[idx].qty   = parseInt(updateQty);
    saveStock(updated);
    alert(updateName + ' updated successfully!');
  }

  function deleteStock() {
    const idx = stock.findIndex(i => i.name.toLowerCase() === deleteName.toLowerCase());
    if (idx === -1) { alert('Product not found.'); return; }
    if (!window.confirm('Delete ' + stock[idx].name + '?')) return;
    saveStock(stock.filter((_, i) => i !== idx));
    alert(deleteName + ' deleted.');
    setDeleteName('');
  }

  function quickDelete(name: string) {
    if (!window.confirm('Delete ' + name + '?')) return;
    saveStock(stock.filter(i => i.name !== name));
    alert(name + ' deleted.');
  }

  function prefillUpdate(name: string, price: number, qty: number) {
    setUpdateName(name); setUpdatePrice(String(price)); setUpdateQty(String(qty));
    setActiveSection('update');
  }

  const totalValue = stock.reduce((s, i) => s + i.price * i.qty, 0).toLocaleString();

  const inputClass = "w-full px-3 py-2.5 mb-3 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-[#f4f7fb] dark:bg-gray-700 text-gray-900 dark:text-gray-100 outline-none";
  const formBtnClass = "w-full py-3 text-white border-0 rounded-xl font-bold cursor-pointer bg-gradient-to-br from-[#0f4c81] to-[#00a8a8] dark:from-gray-600 dark:to-[#14b8a6] transition-all duration-300 hover:scale-[1.02] active:scale-95";

  const actionCards = [
    { icon: '👁', title: 'View All Stock',   desc: 'Browse complete inventory list',    section: 'view'   as Section, color: 'border-t-[#0f4c81]' },
    { icon: '➕', title: 'Insert New Stock', desc: 'Add a new product to inventory',    section: 'insert' as Section, color: 'border-t-emerald-500' },
    { icon: '✏', title: 'Update Stock',     desc: 'Edit existing product details',     section: 'update' as Section, color: 'border-t-amber-400' },
    { icon: '🗑', title: 'Delete Stock',     desc: 'Remove a product from inventory',   section: 'delete' as Section, color: 'border-t-red-500' },
    { icon: '🔍', title: 'Search Products', desc: 'Find products by name or category', section: null,                color: 'border-t-violet-500' },
  ];

  const quickLinks = [
    { to: '/', label: '🏠 Home' }, { to: '/products', label: '🛒 All Products' },
    { to: '/cart', label: '🛒 Cart' }, { to: '/pens', label: '✒ Pens' },
    { to: '/pencils', label: '✏ Pencils' }, { to: '/notebooks', label: '📘 Notebooks' },
    { to: '/bags', label: '🎒 Bags' }, { to: '/markers', label: '🖊 Markers' },
    { to: '/contact', label: '📞 Contact' }, { to: '/faq', label: '❓ FAQ' },
    { to: '/login', label: '🔒 Login' }, { to: '/signup', label: '🔓 Signup' },
  ];

  return (
    <div className="min-h-screen bg-[#f4f7fb] dark:bg-gray-900">
      <Navbar />

      {/* Header */}
      <section className="text-center py-10 px-5 text-white bg-gradient-to-br from-[#0f4c81] to-[#00a8a8] dark:from-gray-900 dark:to-[#14b8a6]">
        <h1 className="text-3xl font-bold mb-2">📈 Stock Management Dashboard</h1>
        <p className="text-sm">Manage your stationery inventory — view, add, update and delete stock records</p>
      </section>

      {/* Stat Cards */}
      <section className="flex flex-wrap gap-5 px-8 pt-8 pb-2.5 justify-center">
        {[
          { icon: '📦', value: stock.length,       label: 'Total Products'   },
          { icon: '💰', value: `Rs.${totalValue}`, label: 'Total Stock Value' },
          { icon: '🛒', value: cartCount,           label: 'Items in Cart'    },
          { icon: '✅', value: 5,                   label: 'Categories'       },
        ].map((s, i) => (
          <div key={i} className="flex items-center gap-4 px-6 py-5 bg-white dark:bg-gray-800 rounded-2xl shadow-[0_6px_20px_rgba(0,0,0,0.1)] min-w-[200px] flex-1 max-w-[260px] transition-all duration-300 hover:-translate-y-1">
            <div className="text-4xl">{s.icon}</div>
            <div>
              <h3 className="text-2xl font-bold text-[#0f4c81] dark:text-[#14b8a6]">{s.value}</h3>
              <p className="text-xs text-gray-400">{s.label}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Action Cards */}
      <section className="px-8 py-5">
        <h2 className="mb-4 font-bold text-xl text-[#0f4c81] dark:text-[#14b8a6]">⚙️ Stock Operations</h2>
        <div className="flex flex-wrap gap-4">
          {actionCards.map(card => (
            <div key={card.title} onClick={() => card.section ? showSection(card.section) : navigate('/products')}
              className={`flex-1 min-w-[160px] max-w-[220px] px-4 py-5 bg-white dark:bg-gray-800 rounded-2xl shadow-[0_6px_18px_rgba(0,0,0,0.1)] text-center cursor-pointer transition-all duration-300 border-t-4 ${card.color} hover:-translate-y-1.5 hover:shadow-[0_10px_28px_rgba(0,0,0,0.15)]`}>
              <div className="text-4xl mb-2.5">{card.icon}</div>
              <h3 className="text-sm font-bold mb-1 text-[#0f4c81] dark:text-[#14b8a6]">{card.title}</h3>
              <p className="text-xs text-gray-400">{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* View */}
      {activeSection === 'view' && (
        <section className="px-8 py-5">
          <h2 className="mb-4 font-bold text-lg text-[#0f4c81] dark:text-[#14b8a6]">👁 All Stock Records</h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-[0_4px_16px_rgba(0,0,0,0.08)]">
              <thead>
                <tr className="bg-[#0f4c81] dark:bg-gray-700">
                  {['#', 'Product Name', 'Category', 'Price (Rs.)', 'Stock Qty', 'Actions'].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-sm text-white font-semibold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {stock.map((item, i) => (
                  <tr key={i} className="hover:bg-[rgba(0,168,168,0.06)] dark:hover:bg-gray-700">
                    <td className="px-4 py-3 text-sm border-b border-gray-100 dark:border-gray-700 text-gray-800 dark:text-gray-200">{i + 1}</td>
                    <td className="px-4 py-3 text-sm border-b border-gray-100 dark:border-gray-700 text-gray-800 dark:text-gray-200">{item.name}</td>
                    <td className="px-4 py-3 text-sm border-b border-gray-100 dark:border-gray-700">
                      <span className="bg-[#00a8a8] dark:bg-[#14b8a6] text-white px-2.5 py-0.5 rounded-full text-xs">{item.category}</span>
                    </td>
                    <td className="px-4 py-3 text-sm border-b border-gray-100 dark:border-gray-700 text-gray-800 dark:text-gray-200">Rs.{item.price}</td>
                    <td className="px-4 py-3 text-sm border-b border-gray-100 dark:border-gray-700 text-gray-800 dark:text-gray-200">{item.qty}</td>
                    <td className="px-4 py-3 text-sm border-b border-gray-100 dark:border-gray-700">
                      <button onClick={() => prefillUpdate(item.name, item.price, item.qty)}
                        className="px-3 py-1.5 bg-amber-400 text-white border-0 rounded-lg cursor-pointer text-xs font-bold mr-1 transition-all duration-300 hover:scale-105 active:scale-95">✏ Edit</button>
                      <button onClick={() => quickDelete(item.name)}
                        className="px-3 py-1.5 bg-red-500 text-white border-0 rounded-lg cursor-pointer text-xs font-bold transition-all duration-300 hover:scale-105 active:scale-95">🗑 Del</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Insert */}
      {activeSection === 'insert' && (
        <section className="px-8 py-5">
          <h2 className="mb-4 font-bold text-lg text-[#0f4c81] dark:text-[#14b8a6]">➕ Insert New Stock</h2>
          <div className="max-w-md bg-white dark:bg-gray-800 px-6 py-6 rounded-2xl shadow-[0_4px_16px_rgba(0,0,0,0.08)]">
            <input type="text" placeholder="Product Name" value={newName} onChange={e => setNewName(e.target.value)} className={inputClass} />
            <select value={newCategory} onChange={e => setNewCategory(e.target.value)} className={inputClass}>
              <option value="">Select Category</option>
              <option>Pens</option><option>Pencils</option><option>Notebooks</option>
              <option>Bags</option><option>Markers</option><option>Office Supplies</option><option>Bundles</option>
            </select>
            <input type="number" placeholder="Price (Rs.)" value={newPrice} onChange={e => setNewPrice(e.target.value)} className={inputClass} />
            <input type="number" placeholder="Stock Quantity" value={newQty} onChange={e => setNewQty(e.target.value)} className={inputClass} />
            <button onClick={insertStock} className={formBtnClass}>➕ Add Product</button>
          </div>
        </section>
      )}

      {/* Update */}
      {activeSection === 'update' && (
        <section className="px-8 py-5">
          <h2 className="mb-4 font-bold text-lg text-[#0f4c81] dark:text-[#14b8a6]">✏ Update Stock</h2>
          <div className="max-w-md bg-white dark:bg-gray-800 px-6 py-6 rounded-2xl shadow-[0_4px_16px_rgba(0,0,0,0.08)]">
            <input type="text" placeholder="Product Name to Update" value={updateName} onChange={e => setUpdateName(e.target.value)} className={inputClass} />
            <input type="number" placeholder="New Price (Rs.)" value={updatePrice} onChange={e => setUpdatePrice(e.target.value)} className={inputClass} />
            <input type="number" placeholder="New Stock Quantity" value={updateQty} onChange={e => setUpdateQty(e.target.value)} className={inputClass} />
            <button onClick={updateStock} className={formBtnClass}>✏ Update Product</button>
          </div>
        </section>
      )}

      {/* Delete */}
      {activeSection === 'delete' && (
        <section className="px-8 py-5">
          <h2 className="mb-4 font-bold text-lg text-[#0f4c81] dark:text-[#14b8a6]">🗑 Delete Stock</h2>
          <div className="max-w-md bg-white dark:bg-gray-800 px-6 py-6 rounded-2xl shadow-[0_4px_16px_rgba(0,0,0,0.08)]">
            <input type="text" placeholder="Product Name to Delete" value={deleteName} onChange={e => setDeleteName(e.target.value)} className={inputClass} />
            <button onClick={deleteStock}
              className="w-full py-3 text-white border-0 rounded-xl font-bold cursor-pointer bg-gradient-to-br from-red-500 to-red-600 transition-all duration-300 hover:scale-[1.02] active:scale-95">
              🗑 Delete Product
            </button>
          </div>
        </section>
      )}

      {/* Quick Links */}
      <section className="px-8 py-5 pb-2.5">
        <h2 className="mb-3.5 font-bold text-lg text-[#0f4c81] dark:text-[#14b8a6]">🔗 Quick Links</h2>
        <div className="flex flex-wrap gap-3">
          {quickLinks.map(link => (
            <Link key={link.to} to={link.to}
              className="px-4 py-2.5 bg-white dark:bg-gray-800 text-[#0f4c81] dark:text-[#14b8a6] rounded-xl font-bold text-xs no-underline shadow-[0_3px_10px_rgba(0,0,0,0.08)] border border-[rgba(15,76,129,0.15)] dark:border-gray-600 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0f4c81] dark:hover:bg-[#14b8a6] hover:text-white">
              {link.label}
            </Link>
          ))}
        </div>
      </section>

      <footer className="text-center py-5 mt-8 bg-[#0f4c81] dark:bg-gray-900 text-white text-sm">
        <p>© 2026 E-Commerce Stationery Shop — Admin Panel</p>
      </footer>
    </div>
  );
}
