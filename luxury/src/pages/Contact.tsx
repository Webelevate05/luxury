import { motion } from 'motion/react';
import { useState } from 'react';
import { Mail, Phone, MapPin, Check } from 'lucide-react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="pt-32 pb-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <header className="mb-20">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-8xl font-serif mb-8"
          >
            Contact <br />
            <span className="italic">Us</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-brand-muted max-w-xl text-lg font-light leading-relaxed"
          >
            Whether you have a question about our collections or wish to schedule a private consultation, our team is here to assist you.
          </motion.p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-16"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-4">
                <h3 className="text-[10px] tracking-[0.4em] uppercase font-bold text-brand-muted">General Inquiries</h3>
                <div className="flex items-center space-x-3 text-sm">
                  <Mail size={16} className="text-brand-muted" />
                  <span>concierge@lelegance.com</span>
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="text-[10px] tracking-[0.4em] uppercase font-bold text-brand-muted">Phone</h3>
                <div className="flex items-center space-x-3 text-sm">
                  <Phone size={16} className="text-brand-muted" />
                  <span>+1 (212) 555-0198</span>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-[10px] tracking-[0.4em] uppercase font-bold text-brand-muted">Flagship Boutique</h3>
              <div className="flex items-start space-x-3 text-sm">
                <MapPin size={16} className="text-brand-muted mt-1" />
                <address className="not-italic leading-relaxed">
                  721 Fifth Avenue<br />
                  New York, NY 10022<br />
                  United States
                </address>
              </div>
            </div>

            <div className="aspect-video bg-neutral-200 grayscale overflow-hidden">
              <img
                src="https://picsum.photos/seed/boutique-map/800/450?grayscale"
                alt="Boutique Location"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="bg-white p-12 border border-brand-border"
          >
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center py-20 text-center">
                <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mb-8">
                  <Check size={40} />
                </div>
                <h2 className="text-3xl font-serif mb-4">Message Sent</h2>
                <p className="text-brand-muted">Thank you for reaching out. We will respond to your inquiry within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] tracking-widest uppercase font-bold">First Name</label>
                    <input
                      required
                      type="text"
                      className="w-full border-b border-brand-border py-2 text-sm focus:outline-none focus:border-brand-ink transition-colors bg-transparent"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] tracking-widest uppercase font-bold">Last Name</label>
                    <input
                      required
                      type="text"
                      className="w-full border-b border-brand-border py-2 text-sm focus:outline-none focus:border-brand-ink transition-colors bg-transparent"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] tracking-widest uppercase font-bold">Email Address</label>
                  <input
                    required
                    type="email"
                    className="w-full border-b border-brand-border py-2 text-sm focus:outline-none focus:border-brand-ink transition-colors bg-transparent"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] tracking-widest uppercase font-bold">Subject</label>
                  <select className="w-full border-b border-brand-border py-2 text-sm focus:outline-none focus:border-brand-ink transition-colors bg-transparent appearance-none">
                    <option>General Inquiry</option>
                    <option>Private Consultation</option>
                    <option>Order Support</option>
                    <option>Press & Media</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] tracking-widest uppercase font-bold">Message</label>
                  <textarea
                    required
                    rows={5}
                    className="w-full border-b border-brand-border py-2 text-sm focus:outline-none focus:border-brand-ink transition-colors bg-transparent"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-brand-ink text-brand-bg py-5 text-xs tracking-[0.5em] font-bold uppercase hover:opacity-90 transition-opacity"
                >
                  Send Message
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
