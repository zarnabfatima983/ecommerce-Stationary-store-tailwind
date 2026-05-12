import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const navigate = useNavigate();

  function loginUser() {
    if (!email || !password) { alert('Please fill in all fields.'); return; }
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const found = users.find((u: { email: string; password: string; name: string }) =>
      u.email === email && u.password === password
    );
    if (found) {
      localStorage.setItem('loggedInUser', JSON.stringify(found));
      alert('Welcome back, ' + found.name + '!');
      navigate('/');
    } else {
      alert('Invalid email or password. Please try again.');
    }
  }

  function loginAsAdmin() {
    localStorage.setItem('loggedInUser', JSON.stringify({ name: 'Admin', role: 'admin' }));
    navigate('/dashboard');
  }

  const inputClass = "w-full px-3 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-[#f4f7fb] dark:bg-gray-700 text-gray-900 dark:text-gray-100 outline-none focus:border-[#0f4c81]";

  return (
    <div className="min-h-screen bg-[#f4f7fb] dark:bg-gray-900">
      <Navbar />

      <div className="text-center py-10 px-5 text-white bg-gradient-to-br from-[#0f4c81] to-[#00a8a8] dark:from-gray-900 dark:to-[#14b8a6]">
        <h1 className="text-3xl font-bold mb-2">🔒 Welcome Back</h1>
        <p className="text-base">Sign in to manage your orders and access the dashboard</p>
      </div>

      <div className="max-w-md mx-auto my-8 mb-12 px-8 py-8 bg-white dark:bg-gray-800 rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.12)]">

        <div className="flex mb-5 rounded-xl overflow-hidden border-2 border-[#0f4c81] dark:border-[#14b8a6]">
          <Link to="/login" className="flex-1 text-center py-2.5 font-bold no-underline bg-[#0f4c81] dark:bg-[#14b8a6] text-white transition-all duration-300">
            Login
          </Link>
          <Link to="/signup" className="flex-1 text-center py-2.5 font-bold no-underline text-[#0f4c81] dark:text-[#14b8a6] bg-transparent transition-all duration-300">
            Signup
          </Link>
        </div>

        <h2 className="mb-4 text-xl font-bold text-[#0f4c81] dark:text-[#14b8a6]">Sign In</h2>

        <div className="mb-3.5">
          <label className="block text-xs font-bold mb-1 text-gray-800 dark:text-gray-200">Email Address</label>
          <input type="email" placeholder="Enter your email" value={email}
            onChange={e => setEmail(e.target.value)} className={inputClass} />
        </div>

        <div className="mb-3.5">
          <label className="block text-xs font-bold mb-1 text-gray-800 dark:text-gray-200">Password</label>
          <input type="password" placeholder="Enter your password" value={password}
            onChange={e => setPassword(e.target.value)} className={inputClass} />
        </div>

        <div className="flex justify-between items-center text-xs my-2.5 mb-4 text-gray-800 dark:text-gray-200">
          <label className="flex items-center gap-1 cursor-pointer">
            <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} />
            Remember me
          </label>
          <a href="#" className="text-[#00a8a8] dark:text-[#14b8a6] no-underline">Forgot Password?</a>
        </div>

        <button
          onClick={loginUser}
          className="block w-full py-3.5 text-white border-0 rounded-xl text-sm font-bold cursor-pointer bg-gradient-to-br from-[#0f4c81] to-[#00a8a8] dark:from-gray-700 dark:to-[#14b8a6] transition-all duration-300 hover:scale-[1.02] hover:shadow-lg active:scale-95"
        >
          🔒 Login
        </button>

        <div className="relative text-center my-3.5 text-gray-400 text-xs">
          <span className="relative z-10 bg-white dark:bg-gray-800 px-2">OR</span>
          <div className="absolute top-1/2 left-0 right-0 h-px bg-gray-200 dark:bg-gray-600 -z-0"></div>
        </div>

        <button
          onClick={loginAsAdmin}
          className="block w-full py-3 bg-transparent text-[#0f4c81] dark:text-[#14b8a6] border-2 border-[#0f4c81] dark:border-[#14b8a6] rounded-xl text-sm font-bold cursor-pointer transition-all duration-300 mt-2.5 hover:bg-[#0f4c81] dark:hover:bg-[#14b8a6] hover:text-white active:scale-95"
        >
          📈 Login as Admin (Dashboard)
        </button>

        <p className="text-center mt-4 text-sm text-gray-700 dark:text-gray-300">
          No account? <Link to="/signup" className="text-[#00a8a8] dark:text-[#14b8a6]">Create one here</Link>
        </p>
      </div>

      <Footer />
    </div>
  );
}
