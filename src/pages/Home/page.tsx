import Navbar from '../../components/Navbar/page';
import Header from '../../components/Header/page';
import Footer from '../../components/Footer/page';

function addToCart(name: string, price: number) {
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  cart.push({ name, price });
  localStorage.setItem('cart', JSON.stringify(cart));
  alert(name + ' added to cart!');
}

function buyNow(productName: string) {
  alert('Proceeding to buy: ' + productName);
}

const cardClass = "w-64 lg:w-[30%] bg-white dark:bg-gray-800 rounded-xl p-4 text-center shadow-[0_8px_20px_rgba(0,0,0,0.1)] transition-all duration-300 hover:-translate-y-1.5";
const btnClass = "w-full mt-2.5 py-3 border-0 rounded-xl cursor-pointer font-bold text-white bg-gradient-to-br from-[#0f4c81] to-[#00a8a8] dark:from-gray-700 dark:to-[#14b8a6] shadow-md transition-all duration-300 hover:scale-[1.03] active:scale-95";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f4f7fb] dark:bg-gray-900">
      <Navbar />
      <Header
        title="Premium Stationery Collection"
        subtitle="Buy Pens, Bags, Notebooks, Pencils & More"
        showShopBtn={true}
      />

      <section className="flex flex-wrap justify-center gap-5 py-10 px-5" id="productList">

        <div className={cardClass}>
          <img src="/images/fountainpen.jpg" alt="Fountain Pen" className="w-full h-40 object-contain" />
          <h3 className="mt-2 font-bold text-gray-900 dark:text-gray-100">Fountain Pen</h3>
          <p className="text-gray-700 dark:text-gray-300">Rs.250</p>
          <button className={btnClass} onClick={() => addToCart('Fountain Pen', 250)}>Add To Cart</button>
          <button className={btnClass} onClick={() => buyNow('Fountain Pen')}>Buy Now</button>
        </div>

        <div className={cardClass}>
          <img src="/images/schoolbag.jpg" alt="School Bag" className="w-full h-40 object-contain" />
          <h3 className="mt-2 font-bold text-gray-900 dark:text-gray-100">School Bag</h3>
          <p className="text-gray-700 dark:text-gray-300">Rs.2500</p>
          <button className={btnClass} onClick={() => addToCart('School Bag', 2500)}>Add To Cart</button>
          <button className={btnClass} onClick={() => buyNow('School Bag')}>Buy Now</button>
        </div>

        <div className={cardClass}>
          <img src="/images/schoolnotebook.jpg" alt="Notebook" className="w-full h-40 object-contain" />
          <h3 className="mt-2 font-bold text-gray-900 dark:text-gray-100">Notebook</h3>
          <p className="text-gray-700 dark:text-gray-300">Rs.450</p>
          <button className={btnClass} onClick={() => addToCart('Notebook', 450)}>Add To Cart</button>
          <button className={btnClass} onClick={() => buyNow('Notebook')}>Buy Now</button>
        </div>

        <div className={cardClass}>
          <img src="/images/colorpencil.jpg" alt="Color Pencil" className="w-full h-40 object-contain" />
          <h3 className="mt-2 font-bold text-gray-900 dark:text-gray-100">Color Pencil</h3>
          <p className="text-gray-700 dark:text-gray-300">Rs.350</p>
          <p className="text-gray-700 dark:text-gray-300 text-sm">Premium color set for art.</p>
          <button className={btnClass} onClick={() => addToCart('Color Pencil', 350)}>Add To Cart</button>
          <button className={btnClass} onClick={() => buyNow('Color Pencil')}>Buy Now</button>
        </div>

      </section>

      <Footer />
    </div>
  );
}
