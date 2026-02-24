import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Dress } from '../types';
import { useEffect, useState } from 'react';
import { generateDressImage } from '../services/gemini';

interface DressCardProps {
  dress: Dress;
  index: number;
}

export default function DressCard({ dress, index }: DressCardProps) {
  const [imageUrl, setImageUrl] = useState<string>(dress.imageUrl || '');
  const [loading, setLoading] = useState(!dress.imageUrl);

  useEffect(() => {
    if (!dress.imageUrl) {
      generateDressImage(dress.imagePrompt).then((url) => {
        setImageUrl(url);
        setLoading(false);
      });
    }
  }, [dress]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className="group"
    >
      <Link to={`/dresses/${dress.id}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden bg-neutral-200 mb-4">
          {loading ? (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-8 h-8 border-2 border-brand-ink/20 border-t-brand-ink rounded-full animate-spin"></div>
            </div>
          ) : (
            <motion.img
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.6 }}
              src={imageUrl}
              alt={dress.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          )}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
        </div>
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-sm tracking-widest font-medium uppercase mb-1">{dress.name}</h3>
            <p className="text-xs text-brand-muted uppercase tracking-wider">{dress.category}</p>
          </div>
          <p className="text-sm font-serif italic">${dress.price.toLocaleString()}</p>
        </div>
      </Link>
    </motion.div>
  );
}
