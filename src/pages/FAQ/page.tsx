import Navbar from '../../components/Navbar/page';
import Footer from '../../components/Footer/page';

const faqs = [
  { q: 'Do you deliver all over Pakistan?', a: 'Yes, we deliver nationwide across Pakistan.' },
  { q: 'How long does delivery take?', a: 'Usually 3–5 working days.' },
  { q: 'Can I return a product?', a: 'Yes, within 7 days if item is damaged.' },
  { q: 'What payment methods are available?', a: 'Cash on delivery and online payment.' },
  { q: 'Is there any discount on bulk orders?', a: 'Yes, special discounts are available for bulk orders.' },
];

export default function FAQ() {
  return (
    <div className="min-h-screen bg-[#f4f7fb] dark:bg-gray-900">
      <Navbar />
      <section className="max-w-3xl mx-auto px-5 py-10">
        <h2 className="text-center mb-5 text-2xl font-bold text-[#0f4c81] dark:text-[#14b8a6]">
          Frequently Asked Questions
        </h2>
        {faqs.map((faq, i) => (
          <div
            key={i}
            className="bg-white dark:bg-gray-800 px-5 py-4 mb-4 rounded-xl shadow-[0_5px_15px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-0.5"
          >
            <h3 className="mb-2 font-bold text-[#0f4c81] dark:text-[#14b8a6]">{faq.q}</h3>
            <p className="text-sm text-gray-700 dark:text-gray-300">{faq.a}</p>
          </div>
        ))}
      </section>
      <Footer />
    </div>
  );
}
