import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../../components/Navbar/page';
import Header from '../../components/Header/page';
import Footer from '../../components/Footer/page';

interface Product {
  name: string; category: string; price: number;
  image: string; desc: string; isBundle?: boolean; oldPrice?: number;
}

const allProducts: Product[] = [
  { name: 'Gel Pen',           category: 'Pens',      price: 250,  image: 'gelpen.jpg',         desc: 'Smooth writing gel pen for daily use.' },
  { name: 'Fountain Pen',      category: 'Pens',      price: 850,  image: 'fountainpen.jpg',     desc: 'Luxury pen with elegant premium finish.' },
  { name: 'Ball Pen',          category: 'Pens',      price: 150,  image: 'ballpen.jpg',         desc: 'Simple and reliable everyday pen.' },
  { name: 'Simple Pencil',     category: 'Pencils',   price: 50,   image: 'simplepencil.jpg',    desc: 'Best for school writing and exams.' },
  { name: 'Color Pencil Set',  category: 'Pencils',   price: 350,  image: 'colorpencil.jpg',     desc: '12 vibrant colors for drawing and art.' },
  { name: 'School Notebook',   category: 'Notebooks', price: 300,  image: 'schoolnotebook.jpg',  desc: 'Ruled pages notebook for daily school writing.' },
  { name: 'College Notebook',  category: 'Notebooks', price: 450,  image: 'collegenotebook.jpg', desc: 'Thick pages notebook for long notes and lectures.' },
  { name: 'Sketch Book',       category: 'Notebooks', price: 500,  image: 'sketchbook.jpg',      desc: 'Premium sketch book for drawing and creative work.' },
  { name: 'School Bag',        category: 'Bags',      price: 2500, image: 'schoolbag.jpg',       desc: 'Durable and comfortable school bag.' },
  { name: 'Laptop Bag',        category: 'Bags',      price: 4000, image: 'laptopbag.jpg',       desc: 'Safe padded laptop protection bag.' },
  { name: 'Whiteboard Marker', category: 'Markers',   price: 220,  image: 'whiteboard.jpg',      desc: 'Easy erase marker for board writing.' },
  { name: 'Highlighter',       category: 'Markers',   price: 180,  image: 'highlighter.jpg',     desc: 'Bright color marker for important text.' },
  { name: 'Marker Pen',        category: 'Markers',   price: 200,  image: 'markerpen.jpg',       desc: 'Bold color marker pen for art and labeling.' },
  { name: 'Student Bundle',    category: 'Bundles',   price: 999,  image: 'bundle.jpg',          desc: 'Notebook + Gel Pen + Color Pencil Set — Save Rs.401!', isBundle: true, oldPrice: 1400 },
  { name: 'Office Bundle',     category: 'Bundles',   price: 1499, image: 'office-set.jfif',     desc: 'Ball Pen x5 + Highlighter x3 + Whiteboard Marker x2', isBundle: true, oldPrice: 2000 },
];

function addToCart(name: string, price: number) {
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  cart.push({ name, price });
  localStorage.setItem('cart', JSON.stringify(cart));
  alert(name + ' added to cart!');
}

function buyNow(name: string) { alert('Proceeding to buy: ' + name); }

export default function Products() {
  const [searchParams] = useSearchParams();
  const [searchName, setSearchName] = useState(searchParams.get('search') || '');
  const [filterCategory, setFilterCategory] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sortBy, setSortBy] = useState('');
  const [activeTab, setActiveTab] = useState('');

  useEffect(() => {
    const s = searchParams.get('search');
    if (s) setSearchName(s);
  }, [searchParams]);

  const filtered = useMemo(() => {
    let list = [...allProducts];
    const name = searchName.toLowerCase();
    const cat = filterCategory || activeTab;
    const minP = parseFloat(minPrice) || 0;
    const maxP = parseFloat(maxPrice) || Infinity;
    list = list.filter(p =>
      p.name.toLowerCase().includes(name) && (!cat || p.category === cat) && p.price >= minP && p.price <= maxP
    );
    if (sortBy === 'price-asc')  list.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (sortBy === 'name-asc')   list.sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === 'name-desc')  list.sort((a, b) => b.name.localeCompare(a.name));
    return list;
  }, [searchName, filterCategory, activeTab, minPrice, maxPrice, sortBy]);

  function resetFilters() {
    setSearchName(''); setFilterCategory(''); setMinPrice(''); setMaxPrice(''); setSortBy(''); setActiveTab('');
  }

  const categories = ['', 'Pens', 'Pencils', 'Notebooks', 'Bags', 'Markers', 'Bundles'];
  const tabLabels: Record<string, string> = {
    '': 'All', Pens: '✒ Pens', Pencils: '✏ Pencils',
    Notebooks: '📘 Notebooks', Bags: '🎒 Bags', Markers: '🖊 Markers', Bundles: '🎁 Bundles',
  };

  const inputClass = "px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-[#f4f7fb] dark:bg-gray-700 text-gray-900 dark:text-gray-100 outline-none";
  const btnClass = "w-full mt-2 py-3 border-0 rounded-xl cursor-pointer font-bold text-white bg-gradient-to-br from-[#0f4c81] to-[#00a8a8] dark:from-gray-700 dark:to-[#14b8a6] shadow-md transition-all duration-300 hover:scale-[1.03] active:scale-95";

  return (
    <div className="min-h-screen bg-[#f4f7fb] dark:bg-gray-900">
      <Navbar />
      <Header title="🛒 All Products" subtitle="Explore our complete stationery collection" />

      {/* Search & Filter */}
      <section className="max-w-5xl mx-auto mt-8 px-5 py-6 bg-white dark:bg-gray-800 rounded-2xl shadow-[0_6px_20px_rgba(0,0,0,0.08)]">
        <h2 className="mb-4 font-bold text-lg text-[#0f4c81] dark:text-[#14b8a6]">🔍 Search &amp; Filter Products</h2>

        <div className="flex flex-wrap gap-3.5 mb-4">
          {[
            { label: 'Search by Name', type: 'text', placeholder: 'e.g. Gel Pen...', value: searchName, onChange: (v: string) => setSearchName(v), isSelect: false },
            { label: 'Min Price (Rs.)', type: 'number', placeholder: 'e.g. 100', value: minPrice, onChange: (v: string) => setMinPrice(v), isSelect: false },
            { label: 'Max Price (Rs.)', type: 'number', placeholder: 'e.g. 1000', value: maxPrice, onChange: (v: string) => setMaxPrice(v), isSelect: false },
          ].map(f => (
            <div key={f.label} className="flex flex-col gap-1 flex-1 min-w-[160px]">
              <label className="text-xs font-bold text-gray-800 dark:text-gray-200">{f.label}</label>
              <input type={f.type} placeholder={f.placeholder} value={f.value}
                onChange={e => f.onChange(e.target.value)} className={inputClass} />
            </div>
          ))}
          <div className="flex flex-col gap-1 flex-1 min-w-[160px]">
            <label className="text-xs font-bold text-gray-800 dark:text-gray-200">Filter by Category</label>
            <select value={filterCategory} onChange={e => { setFilterCategory(e.target.value); setActiveTab(e.target.value); }} className={inputClass}>
              {categories.map(c => <option key={c} value={c}>{c || 'All Categories'}</option>)}
            </select>
          </div>
          <div className="flex flex-col gap-1 flex-1 min-w-[160px]">
            <label className="text-xs font-bold text-gray-800 dark:text-gray-200">Sort By</label>
            <select value={sortBy} onChange={e => setSortBy(e.target.value)} className={inputClass}>
              <option value="">Default</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A to Z</option>
              <option value="name-desc">Name: Z to A</option>
            </select>
          </div>
          <div className="flex flex-col gap-1 flex-1 min-w-[160px] justify-end">
            <button onClick={resetFilters}
              className="mt-5 px-4 py-2 bg-red-500 text-white border-0 rounded-lg cursor-pointer font-bold transition-all duration-300 hover:scale-[1.03] active:scale-95">
              ✖ Reset Filters
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-3">
          {categories.map(c => (
            <button key={c} onClick={() => { setActiveTab(c); setFilterCategory(c); }}
              className={`px-4 py-1.5 border-2 border-[#0f4c81] dark:border-[#14b8a6] rounded-full cursor-pointer text-xs font-bold transition-all duration-300 ${
                activeTab === c
                  ? 'bg-[#0f4c81] dark:bg-[#14b8a6] text-white'
                  : 'bg-transparent text-[#0f4c81] dark:text-[#14b8a6] hover:bg-[#0f4c81] dark:hover:bg-[#14b8a6] hover:text-white'
              }`}>
              {tabLabels[c]}
            </button>
          ))}
        </div>
        <p className="text-xs text-gray-400 mt-1.5">
          {filtered.length === 0 ? 'No products found' : `Showing ${filtered.length} product(s)`}
        </p>
      </section>

      {/* Products Grid */}
      {filtered.length === 0 ? (
        <p className="text-center py-10 text-lg text-gray-400">No products found matching your search.</p>
      ) : (
        <section className="flex flex-wrap justify-center gap-5 py-10 px-5" id="productGrid">
          {filtered.map(p => (
            <div key={p.name}
              className={`w-64 lg:w-[30%] bg-white dark:bg-gray-800 rounded-xl p-4 text-center shadow-[0_8px_20px_rgba(0,0,0,0.1)] transition-all duration-300 hover:-translate-y-1.5 ${p.isBundle ? 'border-2 border-amber-400' : ''}`}>
              <img src={`/images/${p.image}`} alt={p.name} className="w-full h-40 object-contain" />
              <span className={`inline-block text-white px-2.5 py-0.5 rounded-full text-xs mb-1.5 ${p.isBundle ? 'bg-gradient-to-br from-amber-400 to-red-500' : 'bg-[#00a8a8] dark:bg-[#14b8a6]'}`}>
                {p.isBundle ? '🎁 Bundle' : p.category}
              </span>
              <h3 className="font-bold mt-1 text-gray-900 dark:text-gray-100">{p.name}</h3>
              <p className="text-sm mt-0.5 text-gray-700 dark:text-gray-300">
                Rs.{p.price}
                {p.oldPrice && <span className="line-through text-gray-400 text-xs ml-1.5">Rs.{p.oldPrice}</span>}
              </p>
              <p className="text-xs mt-1 mb-2 text-gray-600 dark:text-gray-400">{p.desc}</p>
              <button onClick={() => addToCart(p.name, p.price)} className={btnClass}>🛒 Add To Cart</button>
              <button onClick={() => buyNow(p.name)} className={btnClass}>⚡ Buy Now</button>
            </div>
          ))}
        </section>
      )}

      <Footer />
    </div>
  );
}
