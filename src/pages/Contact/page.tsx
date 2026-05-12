import { useState } from 'react';
import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

export default function Contact() {
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [message, setMessage] = useState('');

  function sendMessage() {
    if (!contactName || !contactEmail || !message) {
      alert('Please fill in all fields.');
      return;
    }
    alert('Message sent successfully! We will get back to you soon.');
    setContactName('');
    setContactEmail('');
    setMessage('');
  }

  const inputClass = "w-full px-2.5 py-2.5 my-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm bg-[#f4f7fb] dark:bg-gray-700 text-gray-900 dark:text-gray-100 outline-none focus:border-[#0f4c81]";

  return (
    <div className="min-h-screen bg-[#f4f7fb] dark:bg-gray-900">
      <Navbar />
      <div className="max-w-md mx-auto my-12 px-5 py-5 bg-white dark:bg-gray-800 rounded-xl shadow-[0_5px_15px_rgba(0,0,0,0.1)]">
        <h2 className="mb-4 font-bold text-xl text-[#0f4c81] dark:text-[#14b8a6]">Contact Us</h2>
        <input
          type="text"
          placeholder="Your Name"
          value={contactName}
          onChange={e => setContactName(e.target.value)}
          className={inputClass}
        />
        <input
          type="email"
          placeholder="Your Email"
          value={contactEmail}
          onChange={e => setContactEmail(e.target.value)}
          className={inputClass}
        />
        <textarea
          rows={5}
          placeholder="Your Message"
          value={message}
          onChange={e => setMessage(e.target.value)}
          className={inputClass}
        />
        <button
          onClick={sendMessage}
          className="w-full py-3 bg-[#0f4c81] dark:bg-[#14b8a6] text-white border-0 rounded-lg cursor-pointer font-bold transition-all duration-300 hover:scale-[1.02] active:scale-95"
        >
          Send Message
        </button>
      </div>
      <Footer />
    </div>
  );
}
