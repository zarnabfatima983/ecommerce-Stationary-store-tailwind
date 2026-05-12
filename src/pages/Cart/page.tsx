import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar/page';
import Header from '../../components/Header/page';
import Footer from '../../components/Footer/page';

interface CartItem { name: string; price: number; }

export default function Cart() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);

  const loadCart = useCallback(() => {
    setCart(JSON.parse(localStorage.getItem('cart') || '[]'));
  }, []);

  useEffect(() => { loadCart(); }, [loadCart]);

  function removeFromCart(index: number) {
    const updated = [...cart];
    updated.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(updated));
    setCart(updated);
  }

  function clearCart() {
    localStorage.setItem('cart', JSON.stringify([]));
    setCart([]);
    setPromoApplied(false);
  }

  function applyPromo() {
    if (promoCode.trim().toUpperCase() === 'SAVE10') {
      setPromoApplied(true);
      alert('Promo code applied! 10% discount added.');
    } else {
      alert('Invalid promo code.');
    }
  }

  function placeOrder() {
    if (cart.length === 0) { alert('Your cart is empty!'); return; }
    alert('✅ Order placed successfully! Thank you for shopping with us.');
    clearCart();
  }

  const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
  const delivery = subtotal > 0 ? 150 : 0;
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal + delivery - discount;

  return (
    <div className="min-h-screen bg-[#f4f7fb] dark:bg-gray-900">
      <Navbar />
      <Header title="🛒 Your Shopping Cart" subtitle="Review your items before placing the order" />

      <div className="flex gap-6 px-5 py-8 max-w-5xl mx-auto flex-wrap">

        {/* Cart Main */}
        <div className="flex-[2] min-w-[280px]">
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-[0_5px_15px_rgba(0,0,0,0.1)]">
            <h2 className="mb-3 font-bold text-lg text-[#0f4c81] dark:text-[#14b8a6]">📦 Cart Items</h2>

            {cart.length === 0 ? (
              <div className="text-center py-10 px-5">
                <p className="text-xl mb-4 text-gray-400">🛒 Your cart is empty.</p>
                <Link to="/products"
                  className="block w-full py-3.5 text-white border-0 rounded-xl text-sm font-bold text-center no-underline bg-gradient-to-br from-[#0f4c81] to-[#00a8a8] dark:from-gray-700 dark:to-[#14b8a6] transition-all duration-300 hover:scale-[1.02] hover:shadow-lg">
                  Start Shopping
                </Link>
              </div>
            ) : (
              <>
                {cart.map((item, index) => (
                  <div key={index} className="flex justify-between items-center py-2.5 border-b border-gray-200 dark:border-gray-600">
                    <div className="flex flex-col gap-1">
                      <span className="font-bold text-sm text-gray-900 dark:text-gray-100">{item.name}</span>
                      <span className="text-sm text-[#00a8a8] dark:text-[#14b8a6]">Rs.{item.price}</span>
                    </div>
                    <button onClick={() => removeFromCart(index)}
                      className="text-white border-0 px-3.5 py-2 rounded-xl cursor-pointer font-bold bg-gradient-to-br from-red-500 to-red-600 transition-all duration-300 hover:scale-[1.08] active:scale-95">
                      🗑 Remove
                    </button>
                  </div>
                ))}
                <button onClick={clearCart}
                  className="w-full mt-2.5 py-3 bg-gray-900 dark:bg-gray-700 text-white border-0 rounded-xl cursor-pointer font-bold transition-all duration-300 hover:-translate-y-0.5 active:scale-95">
                  ✖ Clear Cart
                </button>
              </>
            )}
          </div>
        </div>

        {/* Cart Summary */}
        <div className="flex-1 min-w-[260px]">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-[0_6px_20px_rgba(0,0,0,0.1)] sticky top-5">
            <h2 className="mb-4 font-bold text-lg text-[#0f4c81] dark:text-[#14b8a6]">📋 Order Summary</h2>

            <div className="flex justify-between py-2 text-sm text-gray-700 dark:text-gray-300"><span>Subtotal</span><span>Rs.{subtotal}</span></div>
            <div className="flex justify-between py-2 text-sm text-gray-700 dark:text-gray-300"><span>Delivery</span><span>Rs.{delivery}</span></div>
            <div className="flex justify-between py-2 text-sm font-bold text-green-500"><span>Discount</span><span>- Rs.{discount}</span></div>
            <div className="border-t-2 border-gray-200 dark:border-gray-600 my-2.5"></div>
            <div className="flex justify-between py-2 text-lg font-bold text-[#0f4c81] dark:text-[#14b8a6]"><span>Total</span><span>Rs.{total}</span></div>

            <div className="flex gap-2 my-4">
              <input type="text" placeholder="Enter promo code" value={promoCode}
                onChange={e => setPromoCode(e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-xs bg-[#f4f7fb] dark:bg-gray-700 text-gray-900 dark:text-gray-100 outline-none" />
              <button onClick={applyPromo}
                className="px-3.5 py-2 bg-[#00a8a8] dark:bg-[#14b8a6] text-white border-0 rounded-lg cursor-pointer font-bold transition-all duration-300 active:scale-95">
                Apply
              </button>
            </div>
            <p className="text-xs text-gray-400 mb-4">Try: <strong>SAVE10</strong> for 10% off</p>

            <button onClick={placeOrder}
              className="w-full py-3.5 text-white border-0 rounded-xl text-base font-bold cursor-pointer bg-gradient-to-br from-[#0f4c81] to-[#00a8a8] dark:from-gray-700 dark:to-[#14b8a6] transition-all duration-300 mb-2.5 hover:scale-[1.02] hover:shadow-lg active:scale-95">
              ✅ Place Order
            </button>
            <Link to="/products" className="block text-center text-sm font-bold no-underline text-[#00a8a8] dark:text-[#14b8a6]">
              ← Continue Shopping
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
