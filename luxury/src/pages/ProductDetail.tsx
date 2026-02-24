import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { DRESSES } from '../constants';
import { useEffect, useState } from 'react';
import { generateDressImage } from '../services/gemini';
import { OrderFormData } from '../types';
import { Check, ArrowLeft } from 'lucide-react';

export default function ProductDetail() {
  const { id } = useParams();
  const dress = DRESSES.find((d) => d.id === id);
  
  const [imageUrl, setImageUrl] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [ordered, setOrdered] = useState(false);
  const [formData, setFormData] = useState<OrderFormData>({
    name: '',
    address: '',
    phone: '',
    quantity: 1,
  });

  useEffect(() => {
    if (dress) {
      generateDressImage(dress.imagePrompt).then((url) => {
        setImageUrl(url);
        setLoading(false);
      });
    }
  }, [dress]);

  if (!dress) {
    return (
      <div className="h-screen flex flex-col items-center justify-center">
        <h1 className="text-2xl font-serif mb-4">Dress not found</h1>
        <Link to="/dresses" className="text-xs tracking-widest luxury-underline">BACK TO COLLECTION</Link>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate order processing
    setOrdered(true);
    setTimeout(() => setOrdered(false), 5000);
  };

  return (
    <div className="pt-32 pb-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <Link to="/dresses" className="inline-flex items-center space-x-2 text-[10px] tracking-[0.3em] font-bold uppercase mb-12 hover:opacity-60 transition-opacity">
          <ArrowLeft size={12} />
          <span>Back to Collection</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative aspect-[3/4] bg-neutral-200 overflow-hidden"
          >
            {loading ? (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-12 h-12 border-2 border-brand-ink/20 border-t-brand-ink rounded-full animate-spin"></div>
              </div>
            ) : (
              <img
                src={imageUrl}
                alt={dress.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            )}
          </motion.div>

          {/* Product Info & Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="border-b border-brand-border pb-8 mb-8">
              <span className="text-[10px] tracking-[0.4em] uppercase text-brand-muted mb-4 block">{dress.category}</span>
              <h1 className="text-4xl md:text-6xl font-serif mb-4">{dress.name}</h1>
              <p className="text-2xl font-serif italic">${dress.price.toLocaleString()}</p>
            </div>

            <div className="mb-12">
              <h3 className="text-xs tracking-[0.2em] font-bold uppercase mb-4">Description</h3>
              <p className="text-brand-muted leading-relaxed text-sm">
                {dress.description}
              </p>
            </div>

            {/* Order Form Instead of Cart */}
            <div className="bg-white p-8 border border-brand-border">
              <h3 className="text-xs tracking-[0.2em] font-bold uppercase mb-8 border-b border-brand-border pb-4">Place Your Order</h3>
              
              {ordered ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Check size={32} />
                  </div>
                  <h4 className="text-xl font-serif mb-2">Order Received</h4>
                  <p className="text-sm text-brand-muted">Our concierge will contact you shortly to confirm the details.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-[10px] tracking-widest uppercase font-bold mb-2">Full Name</label>
                    <input
                      required
                      type="text"
                      className="w-full bg-brand-bg border border-brand-border px-4 py-3 text-sm focus:outline-none focus:border-brand-ink transition-colors"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-widest uppercase font-bold mb-2">Delivery Address</label>
                    <textarea
                      required
                      rows={3}
                      className="w-full bg-brand-bg border border-brand-border px-4 py-3 text-sm focus:outline-none focus:border-brand-ink transition-colors"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[10px] tracking-widest uppercase font-bold mb-2">Phone Number</label>
                      <input
                        required
                        type="tel"
                        className="w-full bg-brand-bg border border-brand-border px-4 py-3 text-sm focus:outline-none focus:border-brand-ink transition-colors"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] tracking-widest uppercase font-bold mb-2">Quantity</label>
                      <input
                        required
                        type="number"
                        min="1"
                        className="w-full bg-brand-bg border border-brand-border px-4 py-3 text-sm focus:outline-none focus:border-brand-ink transition-colors"
                        value={formData.quantity}
                        onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) })}
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-brand-ink text-brand-bg py-4 text-xs tracking-[0.4em] font-bold uppercase hover:opacity-90 transition-opacity mt-4"
                  >
                    Complete Order
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>

        {/* Reviews Section */}
        {dress.reviews.length > 0 && (
          <section className="mt-32">
            <h2 className="text-3xl font-serif mb-12">Client Reviews</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {dress.reviews.map((review) => (
                <div key={review.id} className="border-l-2 border-brand-ink pl-8 py-4">
                  <div className="flex mb-2">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={i < review.rating ? "text-brand-ink" : "text-brand-border"}>★</span>
                    ))}
                  </div>
                  <p className="text-sm italic mb-4">"{review.comment}"</p>
                  <p className="text-[10px] tracking-widest uppercase font-bold">{review.author} — {review.date}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
