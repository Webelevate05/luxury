import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-brand-bg border-t border-brand-border py-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <Link to="/" className="text-2xl font-serif tracking-widest font-light mb-6 block">
            L'ÉLÉGANCE
          </Link>
          <p className="text-brand-muted text-sm max-w-md leading-relaxed">
            Crafting timeless elegance for the modern woman. Our collections are inspired by architectural silhouettes and the finest materials.
          </p>
        </div>

        <div>
          <h4 className="text-xs tracking-[0.2em] font-semibold mb-6 uppercase">Navigation</h4>
          <ul className="space-y-4 text-sm text-brand-muted">
            <li><Link to="/" className="hover:text-brand-ink transition-colors">Home</Link></li>
            <li><Link to="/dresses" className="hover:text-brand-ink transition-colors">Dresses</Link></li>
            <li><Link to="/contact" className="hover:text-brand-ink transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs tracking-[0.2em] font-semibold mb-6 uppercase">Legal</h4>
          <ul className="space-y-4 text-sm text-brand-muted">
            <li><a href="#" className="hover:text-brand-ink transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-brand-ink transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-brand-ink transition-colors">Shipping & Returns</a></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-brand-border flex flex-col md:row justify-between items-center space-y-4 md:space-y-0">
        <p className="text-[10px] tracking-widest text-brand-muted uppercase">
          © 2024 L'ÉLÉGANCE. ALL RIGHTS RESERVED.
        </p>
        <div className="flex space-x-6 text-[10px] tracking-widest text-brand-muted uppercase">
          <a href="#" className="hover:text-brand-ink transition-colors">Instagram</a>
          <a href="#" className="hover:text-brand-ink transition-colors">Pinterest</a>
          <a href="#" className="hover:text-brand-ink transition-colors">Vogue</a>
        </div>
      </div>
    </footer>
  );
}
