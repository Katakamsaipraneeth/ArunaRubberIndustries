import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-surface text-primary fixed top-0 w-full z-50 border-b border-outline-variant shadow-sm h-20">
      <div className="flex justify-between items-center max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop h-full">
        <Link href="/" className="font-headline-md text-headline-md font-bold text-primary">
          Aruna Rubber Industries
        </Link>
        <div className="hidden md:flex gap-md items-center">
          <Link className="text-secondary hover:text-primary transition-colors duration-200" href="/">Home</Link>
          <Link className="text-secondary hover:text-primary transition-colors duration-200" href="/products">Products</Link>
          <Link className="text-secondary hover:text-primary transition-colors duration-200" href="/about">About Us</Link>
          <Link className="text-secondary hover:text-primary transition-colors duration-200" href="/contact">Contact</Link>
        </div>
        <div className="flex items-center gap-sm">
          <button className="hidden md:block bg-primary-container text-on-primary font-label-caps text-label-caps uppercase px-md py-sm rounded hover:opacity-80 transition-opacity">
            Request Quote
          </button>
          <button className="md:hidden text-primary p-sm">
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
