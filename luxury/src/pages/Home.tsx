import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { DRESSES, TESTIMONIALS } from '../constants';
import DressCard from '../components/DressCard';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  const featuredDresses = DRESSES.slice(0, 3);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center px-6">
        <div className="absolute inset-0 z-0">
          <img
            src="https://picsum.photos/seed/luxury-fashion/1920/1080?grayscale"
            alt="Hero Background"
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-bg/20 via-transparent to-brand-bg" />
        </div>

        <div className="relative z-10 text-center max-w-4xl">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-[10px] tracking-[0.5em] uppercase font-semibold text-brand-muted mb-6 block"
          >
            Spring / Summer 2024
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-6xl md:text-9xl font-serif font-light tracking-tight leading-none mb-12"
          >
            The Art of <br />
            <span className="italic">Elegance</span>
          </motion.h1>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            <Link
              to="/dresses"
              className="inline-block border border-brand-ink px-12 py-4 text-xs tracking-[0.3em] font-medium hover:bg-brand-ink hover:text-brand-bg transition-all duration-500 uppercase"
            >
              Explore Collection
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Dress Showcase */}
      <section className="py-32 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-4xl md:text-6xl font-serif mb-4">Featured Pieces</h2>
              <p className="text-brand-muted max-w-md text-sm">
                A curated selection of our most iconic silhouettes, designed for the discerning eye.
              </p>
            </div>
            <Link to="/dresses" className="hidden md:flex items-center space-x-2 text-xs tracking-widest font-semibold luxury-underline pb-1">
              <span>VIEW ALL</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
            {featuredDresses.map((dress, index) => (
              <DressCard key={dress.id} dress={dress} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Image with Contact Button */}
      <section className="relative h-[80vh] flex items-center px-6 md:px-12 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://picsum.photos/seed/fashion-contact/1920/1080?blur=2"
            alt="Contact Context"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/30" />
        </div>
        
        <div className="relative z-10 max-w-2xl text-white">
          <motion.h2
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-7xl font-serif mb-8"
          >
            Bespoke <br />
            Consultations
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg mb-12 opacity-90 font-light leading-relaxed"
          >
            Experience the ultimate in personalized luxury. Our designers are available for private appointments to create your perfect silhouette.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link
              to="/contact"
              className="inline-block bg-white text-brand-ink px-12 py-4 text-xs tracking-[0.3em] font-medium hover:bg-transparent hover:text-white border border-white transition-all duration-500 uppercase"
            >
              Book Appointment
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 px-6 md:px-12 bg-brand-bg">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-12 flex justify-center">
            <div className="w-px h-16 bg-brand-ink/20" />
          </div>
          
          <div className="space-y-20">
            {TESTIMONIALS.map((t, index) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: index * 0.3 }}
              >
                <blockquote className="text-2xl md:text-4xl font-serif italic leading-snug mb-8">
                  "{t.text}"
                </blockquote>
                <cite className="not-italic">
                  <span className="block text-xs tracking-[0.3em] font-bold uppercase mb-1">{t.author}</span>
                  <span className="text-[10px] tracking-[0.2em] text-brand-muted uppercase">{t.role}</span>
                </cite>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
