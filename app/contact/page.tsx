export default function Contact() {
  return (
    <div className="flex-grow pt-20">
      {/* Header Section */}
      <section className="bg-on-background text-surface-container-lowest py-xl px-margin-mobile md:px-margin-desktop border-b border-outline">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-headline-xl text-headline-xl-mobile md:text-headline-xl mb-sm">Contact Engineering</h1>
          <p className="font-body-lg text-body-lg text-secondary-fixed max-w-2xl">Connect with our technical team for product specifications, custom molding requirements, or immediate procurement support.</p>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop py-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
          {/* Form Column */}
          <div className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant p-md lg:p-lg shadow-sm">
            <h2 className="font-headline-lg text-headline-lg text-on-background mb-md">Technical Enquiry</h2>
            <form className="space-y-md">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                <div>
                  <label className="block font-label-caps text-label-caps text-secondary mb-xs uppercase">Full Name</label>
                  <input className="w-full bg-surface-container-low border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary rounded-none p-sm font-body-md text-on-background outline-none transition-colors" placeholder="John Doe" type="text" />
                </div>
                <div>
                  <label className="block font-label-caps text-label-caps text-secondary mb-xs uppercase">Company</label>
                  <input className="w-full bg-surface-container-low border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary rounded-none p-sm font-body-md text-on-background outline-none transition-colors" placeholder="Organization Ltd." type="text" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                <div>
                  <label className="block font-label-caps text-label-caps text-secondary mb-xs uppercase">Email Address</label>
                  <input className="w-full bg-surface-container-low border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary rounded-none p-sm font-body-md text-on-background outline-none transition-colors" placeholder="engineering@company.com" type="email" />
                </div>
                <div>
                  <label className="block font-label-caps text-label-caps text-secondary mb-xs uppercase">Phone Number</label>
                  <input className="w-full bg-surface-container-low border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary rounded-none p-sm font-body-md text-on-background outline-none transition-colors" placeholder="+91 98765 43210" type="tel" />
                </div>
              </div>

              <div>
                <label className="block font-label-caps text-label-caps text-secondary mb-xs uppercase">Product Interest</label>
                <select className="w-full bg-surface-container-low border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary rounded-none p-sm font-body-md text-on-background outline-none transition-colors appearance-none cursor-pointer">
                  <option>Custom Rubber Molding</option>
                  <option>Extruded Profiles</option>
                  <option>Anti-Vibration Mounts</option>
                  <option>O-Rings & Seals</option>
                  <option>Other / General Enquiry</option>
                </select>
              </div>

              <div>
                <label className="block font-label-caps text-label-caps text-secondary mb-xs uppercase">Technical Requirements / Message</label>
                <textarea className="w-full bg-surface-container-low border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary rounded-none p-sm font-body-md text-on-background outline-none transition-colors resize-y" placeholder="Detail your specifications, operational environment, or general inquiry..." rows={4}></textarea>
              </div>

              <button className="w-full md:w-auto bg-primary text-on-primary px-xl py-sm rounded-none hover:bg-on-primary-fixed-variant transition-colors font-label-caps uppercase tracking-wider flex items-center justify-center space-x-2" type="button">
                <span>Submit Request</span>
                <span className="material-symbols-outlined text-sm">send</span>
              </button>
            </form>
          </div>

          {/* Info Column */}
          <div className="lg:col-span-5 space-y-gutter mt-lg lg:mt-0">
            {/* Direct Contact Card */}
            <div className="bg-surface-container-lowest border border-outline-variant p-md shadow-sm">
              <h3 className="font-headline-md text-headline-md text-on-background mb-md border-b border-outline-variant pb-xs">Headquarters</h3>
              
              <div className="space-y-md">
                <div className="flex items-start space-x-sm">
                  <span className="material-symbols-outlined text-primary mt-1">location_on</span>
                  <div>
                    <p className="font-label-caps text-label-caps text-secondary uppercase mb-1">Facility Address</p>
                    <p className="font-body-md text-body-md text-on-background">Phase III, IDA Jeedimetla,<br />Hyderabad, Telangana 500055,<br />India</p>
                  </div>
                </div>

                <div className="flex items-start space-x-sm">
                  <span className="material-symbols-outlined text-primary mt-1">call</span>
                  <div>
                    <p className="font-label-caps text-label-caps text-secondary uppercase mb-1">Direct Lines</p>
                    <p className="font-label-mono text-label-mono text-on-background">+91 40 2309 1234</p>
                    <p className="font-label-mono text-label-mono text-on-background">+91 98480 12345</p>
                  </div>
                </div>

                <div className="flex items-start space-x-sm">
                  <span className="material-symbols-outlined text-primary mt-1">mail</span>
                  <div>
                    <p className="font-label-caps text-label-caps text-secondary uppercase mb-1">Email</p>
                    <p className="font-label-mono text-label-mono text-on-background">sales@arunarubber.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp Action */}
            <div className="mt-lg border-t border-outline-variant pt-md">
              <a href="#" className="flex items-center justify-center space-x-sm w-full border border-primary text-primary px-md py-sm hover:bg-primary-fixed transition-colors font-label-caps uppercase tracking-wider">
                <span className="material-symbols-outlined">support_agent</span>
                <span>WhatsApp Tech Support</span>
              </a>
            </div>

            {/* Map Placeholder */}
            <div className="bg-surface-container border border-outline-variant h-64 relative overflow-hidden flex items-center justify-center mt-gutter">
              <img alt="Map of Hyderabad" className="absolute inset-0 w-full h-full object-cover opacity-80 mix-blend-luminosity" src="https://lh3.googleusercontent.com/aida-public/AB6AXuADGU2h72xEQY3rarpK_Kbb__ctwuHIjjl_pwRFn1OGf0yvqgBZIejpj6b_WSLmbwXGi8CSwOkoQQfxDRgdjoG3mKutt7ajCDXpeWsXs0cFX0SkcHpXT4IA6nXShLA6oYPfLfu1RYYuHRX0Awc8Obm6O9-R08fQDFpN5gA6De4BRjuIY5Qhs3dWhH8Ds5zs0u5F13d5YGx-A0QUVd3ZFdgCjQ1OEkSe-y6YzABuL7qqjg7XcPlZy5xXWVDYsDoUV_MBXisK-4e4T_O7" />
              <div className="absolute inset-0 bg-primary/10"></div>
              <div className="relative z-10 bg-on-background text-surface px-md py-sm font-label-caps uppercase tracking-wider flex items-center space-x-2 border border-outline">
                <span className="material-symbols-outlined">map</span>
                <span>View Facility on Map</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
