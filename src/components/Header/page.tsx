import { Link } from 'react-router-dom';

interface HeaderProps {
  title: string;
  subtitle: string;
  showShopBtn?: boolean;
}

export default function Header({ title, subtitle, showShopBtn = false }: HeaderProps) {
  return (
    <header className="text-center py-16 px-5 text-white bg-gradient-to-br from-[#0f4c81] to-[#00a8a8] dark:from-gray-900 dark:to-[#14b8a6]">
      <h1 className="text-4xl font-bold mb-2.5">{title}</h1>
      <p className="text-lg mb-4">{subtitle}</p>
      {showShopBtn && (
        <Link
          to="/products"
          className="inline-block px-6 py-3 rounded-xl font-bold text-sm text-white no-underline bg-gradient-to-br from-[#0f4c81] to-[#00a8a8] dark:from-gray-700 dark:to-[#14b8a6] shadow-md transition-all duration-300 hover:scale-105 hover:shadow-xl active:scale-95"
        >
          Shop Now
        </Link>
      )}
    </header>
  );
}
