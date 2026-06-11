import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-on-background text-surface w-full mt-auto">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter px-margin-mobile md:px-margin-desktop py-xl">
        <div className="md:col-span-4 flex flex-col items-start">
          <div className="font-headline-lg text-headline-lg text-surface-bright mb-md">
            Aruna Rubber Industries
          </div>
          <p className="font-body-md text-body-md text-secondary-fixed-dim max-w-sm mb-md">
            Engineering durable, high-precision rubber solutions for the world's most demanding industrial applications.
          </p>
          <div className="font-label-mono text-label-mono text-surface-dim">
            © 2026 Aruna Rubber Industries.<br />All rights reserved. Hyderabad, India.
          </div>
        </div>
        <div className="md:col-span-2 md:col-start-7 flex flex-col space-y-sm mt-lg md:mt-0">
          <span className="font-label-caps text-label-caps text-surface-dim uppercase mb-xs">Navigation</span>
          <Link className="font-body-md text-body-md text-surface-bright font-bold hover:text-primary-fixed transition-colors" href="/">Home</Link>
          <Link className="font-body-md text-body-md text-secondary-fixed-dim hover:text-primary-fixed transition-colors" href="/products">Products</Link>
          <Link className="font-body-md text-body-md text-secondary-fixed-dim hover:text-primary-fixed transition-colors" href="/about">About Us</Link>
        </div>
        <div className="md:col-span-2 flex flex-col space-y-sm mt-lg md:mt-0">
          <span className="font-label-caps text-label-caps text-surface-dim uppercase mb-xs">Resources</span>
          <Link className="font-body-md text-body-md text-secondary-fixed-dim hover:text-primary-fixed transition-colors" href="#">Technical Specs</Link>
          <Link className="font-body-md text-body-md text-secondary-fixed-dim hover:text-primary-fixed transition-colors" href="#">Quality Policy</Link>
        </div>
        <div className="md:col-span-2 flex flex-col space-y-sm mt-lg md:mt-0">
          <span className="font-label-caps text-label-caps text-surface-dim uppercase mb-xs">Connect</span>
          <Link className="font-body-md text-body-md text-secondary-fixed-dim hover:text-primary-fixed transition-colors" href="/contact">Contact Us</Link>
          <Link className="font-body-md text-body-md text-secondary-fixed-dim hover:text-primary-fixed transition-colors" href="#">Newsletter</Link>
        </div>
      </div>
    </footer>
  );
}
