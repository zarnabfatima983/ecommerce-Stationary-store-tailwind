import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Navbar() {
  const [searchText, setSearchText] = useState('');
  const navigate = useNavigate();

  function toggleTheme() {
    const html = document.documentElement;
    if (html.classList.contains('dark')) {
      html.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    } else {
      html.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    }
  }

  function handleSearch() {
    if (searchText.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchText.trim())}`);
    }
  }

  function handleKeyUp(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') handleSearch();
  }

  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-[#0f4c81] dark:bg-gray-900 text-white flex-wrap gap-2.5">
      <div className="font-bold text-lg">📄 Stationery Shop</div>

      <ul className="flex list-none gap-4 flex-wrap m-0 p-0">
        {[
          { to: '/', label: 'Home' },
          { to: '/products', label: 'Products' },
          { to: '/cart', label: 'Cart' },
          { to: '/login', label: 'Login' },
          { to: '/dashboard', label: 'Dashboard' },
          { to: '/contact', label: 'Contact' },
          { to: '/faq', label: 'FAQ' },
        ].map(link => (
          <li key={link.to}>
            <Link
              to={link.to}
              className="text-white no-underline font-bold hover:text-[#00a8a8] transition-colors duration-200"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>

      <div className="flex items-center gap-2.5">
        <input
          type="text"
          placeholder="Search Products..."
          value={searchText}
          onChange={e => setSearchText(e.target.value)}
          onKeyUp={handleKeyUp}
          className="px-3 py-1.5 rounded-lg border-0 text-sm text-gray-800 outline-none"
        />
        <button
          onClick={toggleTheme}
          className="bg-transparent border-2 border-white text-white px-3 py-1.5 rounded-lg cursor-pointer text-sm transition-all duration-300 hover:bg-white hover:text-[#0f4c81] active:scale-95"
        >
          🌙
        </button>
      </div>
    </nav>
  );
}
