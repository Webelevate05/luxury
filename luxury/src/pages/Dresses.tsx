import { motion } from 'motion/react';
import { DRESSES } from '../constants';
import DressCard from '../components/DressCard';
import { useState } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function Dresses() {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', 'Evening', 'Cocktail', 'Daywear'];

  const filteredDresses = activeCategory === 'All' 
    ? DRESSES 
    : DRESSES.filter(d => d.category === activeCategory);

  return (
    <div className="pt-32 pb-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <header className="mb-20 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-serif mb-8"
          >
            The Collection
          </motion.h1>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-wrap justify-center gap-8 md:gap-12"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "text-[10px] tracking-[0.4em] uppercase font-semibold transition-all duration-300 pb-2 border-b",
                  activeCategory === cat ? "border-brand-ink text-brand-ink" : "border-transparent text-brand-muted hover:text-brand-ink"
                )}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {filteredDresses.map((dress, index) => (
            <DressCard key={dress.id} dress={dress} index={index} />
          ))}
        </div>

        {/* Reviews Section at the bottom of collection */}
        <section className="mt-40 pt-20 border-t border-brand-border">
          <h2 className="text-3xl font-serif mb-12 text-center">What Our Clients Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {DRESSES.flatMap(d => d.reviews).slice(0, 4).map((review, idx) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-white p-8 border border-brand-border"
              >
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className={cn("text-xs", i < review.rating ? "text-brand-ink" : "text-brand-border")}>★</span>
                  ))}
                </div>
                <p className="text-sm italic mb-6 leading-relaxed">"{review.comment}"</p>
                <div className="flex justify-between items-center">
                  <span className="text-[10px] tracking-widest font-bold uppercase">{review.author}</span>
                  <span className="text-[10px] text-brand-muted">{review.date}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
