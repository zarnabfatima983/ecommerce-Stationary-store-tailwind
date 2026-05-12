import Navbar from '../../components/Navbar/page';
import Header from '../../components/Header/page';
import Footer from '../../components/Footer/page';

function addToCart(name: string, price: number) {
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  cart.push({ name, price });
  localStorage.setItem('cart', JSON.stringify(cart));
  alert(name + ' added to cart!');
}
function buyNow(name: string) { alert('Proceeding to buy: ' + name); }

const cardClass = "w-64 lg:w-[30%] bg-white dark:bg-gray-800 rounded-xl p-4 text-center shadow-[0_8px_20px_rgba(0,0,0,0.1)] transition-all duration-300 hover:-translate-y-1.5";
const btnClass = "w-full mt-2.5 py-3 border-0 rounded-xl cursor-pointer font-bold text-white bg-gradient-to-br from-[#0f4c81] to-[#00a8a8] dark:from-gray-700 dark:to-[#14b8a6] shadow-md transition-all duration-300 hover:scale-[1.03] active:scale-95";

export default function Markers() {
  return (
    <div className="min-h-screen bg-[#f4f7fb] dark:bg-gray-900">
      <Navbar />
      <Header title="Markers Collection" subtitle="Whiteboard & Highlighters" />
      <section className="flex flex-wrap justify-center gap-5 py-10 px-5">
        <div className={cardClass}>
          <img src="/images/whiteboard.jpg" alt="Whiteboard Marker" className="w-full h-40 object-contain" />
          <h3 className="mt-2 font-bold text-gray-900 dark:text-gray-100">Whiteboard Marker</h3>
          <p className="text-sm text-[#00a8a8] dark:text-[#14b8a6]">Rs.220</p>
          <p className="text-xs mt-1 text-gray-600 dark:text-gray-400">Easy erase marker for board writing.</p>
          <button onClick={() => addToCart('Whiteboard Marker', 220)} className={btnClass}>Add To Cart</button>
          <button onClick={() => buyNow('Whiteboard Marker')} className={btnClass}>Buy Now</button>
        </div>
        <div className={cardClass}>
          <img src="/images/highlighter.jpg" alt="Highlighter" className="w-full h-40 object-contain" />
          <h3 className="mt-2 font-bold text-gray-900 dark:text-gray-100">Highlighter</h3>
          <p className="text-sm text-[#00a8a8] dark:text-[#14b8a6]">Rs.180</p>
          <p className="text-xs mt-1 text-gray-600 dark:text-gray-400">Bright color marker for important text.</p>
          <button onClick={() => addToCart('Highlighter', 180)} className={btnClass}>Add To Cart</button>
          <button onClick={() => buyNow('Highlighter')} className={btnClass}>Buy Now</button>
        </div>
      </section>
      <Footer />
    </div>
  );
}
