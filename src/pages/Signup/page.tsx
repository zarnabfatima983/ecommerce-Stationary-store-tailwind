import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [agreed, setAgreed] = useState(false);
  const navigate = useNavigate();

  function registerUser() {
    if (!name || !email || !phone || !password || !confirm) { alert('Please fill in all fields.'); return; }
    if (password !== confirm) { alert('Passwords do not match.'); return; }
    if (!agreed) { alert('Please agree to the Terms & Conditions.'); return; }
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.find((u: { email: string }) => u.email === email)) { alert('Email already registered. Please login.'); return; }
    users.push({ name, email, phone, password, role: 'user' });
    localStorage.setItem('users', JSON.stringify(users));
    alert('Account created successfully! Please login.');
    navigate('/login');
  }

  const inputClass = "w-full px-3 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-[#f4f7fb] dark:bg-gray-700 text-gray-900 dark:text-gray-100 outline-none focus:border-[#0f4c81]";

  const fields = [
    { label: 'Full Name',        type: 'text',     placeholder: 'Enter your full name',    value: name,     setter: setName },
    { label: 'Email Address',    type: 'email',    placeholder: 'Enter your email',         value: email,    setter: setEmail },
    { label: 'Phone Number',     type: 'tel',      placeholder: 'Enter your phone number', value: phone,    setter: setPhone },
    { label: 'Password',         type: 'password', placeholder: 'Create a password',       value: password, setter: setPassword },
    { label: 'Confirm Password', type: 'password', placeholder: 'Confirm your password',   value: confirm,  setter: setConfirm },
  ];

  return (
    <div className="min-h-screen bg-[#f4f7fb] dark:bg-gray-900">
      <Navbar />

      <div className="text-center py-10 px-5 text-white bg-gradient-to-br from-[#0f4c81] to-[#00a8a8] dark:from-gray-900 dark:to-[#14b8a6]">
        <h1 className="text-3xl font-bold mb-2">🔓 Create Account</h1>
        <p className="text-base">Join us and start shopping premium stationery today</p>
      </div>

      <div className="max-w-md mx-auto my-8 mb-12 px-8 py-8 bg-white dark:bg-gray-800 rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.12)]">

        <div className="flex mb-5 rounded-xl overflow-hidden border-2 border-[#0f4c81] dark:border-[#14b8a6]">
          <Link to="/login" className="flex-1 text-center py-2.5 font-bold no-underline text-[#0f4c81] dark:text-[#14b8a6] bg-transparent transition-all duration-300">
            Login
          </Link>
          <Link to="/signup" className="flex-1 text-center py-2.5 font-bold no-underline bg-[#0f4c81] dark:bg-[#14b8a6] text-white transition-all duration-300">
            Signup
          </Link>
        </div>

        <h2 className="mb-4 text-xl font-bold text-[#0f4c81] dark:text-[#14b8a6]">Register</h2>

        {fields.map(f => (
          <div key={f.label} className="mb-3.5">
            <label className="block text-xs font-bold mb-1 text-gray-800 dark:text-gray-200">{f.label}</label>
            <input type={f.type} placeholder={f.placeholder} value={f.value}
              onChange={e => f.setter(e.target.value)} className={inputClass} />
          </div>
        ))}

        <div className="flex items-center text-xs my-2.5 mb-4 text-gray-800 dark:text-gray-200">
          <label className="flex items-center gap-1 cursor-pointer">
            <input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} />
            I agree to the Terms &amp; Conditions
          </label>
        </div>

        <button
          onClick={registerUser}
          className="block w-full py-3.5 text-white border-0 rounded-xl text-sm font-bold cursor-pointer bg-gradient-to-br from-[#0f4c81] to-[#00a8a8] dark:from-gray-700 dark:to-[#14b8a6] transition-all duration-300 hover:scale-[1.02] hover:shadow-lg active:scale-95"
        >
          🔓 Create Account
        </button>

        <p className="text-center mt-4 text-sm text-gray-700 dark:text-gray-300">
          Already have an account? <Link to="/login" className="text-[#00a8a8] dark:text-[#14b8a6]">Login here</Link>
        </p>
      </div>

      <Footer />
    </div>
  );
}
