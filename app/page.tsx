export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full bg-on-background py-xl md:py-[120px] px-margin-mobile md:px-margin-desktop bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "linear-gradient(rgba(26, 28, 28, 0.8), rgba(26, 28, 28, 0.9)), url('https://lh3.googleusercontent.com/aida-public/AB6AXuDuKYk0oOtn-zpI141-Wpa9kh9cDkcR3dZVFYF05lmmiapkW0POYtN-nbA5RrcCjSfyiVDJ7my0V23lUEsEEa9wwAUlRqQu_PzsdjVI1eqdVOehLczpIH1TM4pQJCz-SV6ALhp0r-mUBzXNihGP1Z8XubNicZOvyCZ2SC2eKanhQwzKYIWRJhGni3vXC6yZU5aX8PWrJIiE8UYrVvctuz7u5RoAjxKKn6Gda_xeVTGjQG1kUIEnA4azNRlk9GUJWsAhdxRGQfTeLRyi')" }}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-gutter h-full items-center">
          <div className="md:col-span-8 flex flex-col justify-center items-start space-y-md">
            <h1 className="font-headline-xl-mobile text-headline-xl-mobile md:font-headline-xl md:text-headline-xl text-surface-bright max-w-3xl">
              Excellence in Industrial Rubber Engineering
            </h1>
            <p className="font-body-lg text-body-lg text-surface-dim max-w-2xl">
              Precision-molded components designed for extreme environments. Delivering absolute reliability for procurement officers and engineers worldwide.
            </p>
            <div className="flex gap-sm pt-sm">
              <button className="bg-primary-container text-on-primary font-label-caps text-label-caps uppercase px-lg py-sm rounded hover:bg-primary transition-colors shadow-sm">
                View Products
              </button>
              <button className="border border-surface-dim text-surface-bright font-label-caps text-label-caps uppercase px-lg py-sm rounded hover:bg-surface-variant hover:text-on-background transition-colors">
                Download Datasheet
              </button>
            </div>
          </div>
        </div>
      </section>
      
      {/* Key Product Categories (Bento Grid) */}
      <section className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop py-xl">
        <div className="mb-lg border-b border-outline-variant pb-sm">
          <h2 className="font-headline-lg text-headline-lg text-on-background">Key Product Categories</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {/* Product Card 1 */}
          <div className="border border-outline-variant bg-surface-container-lowest rounded flex flex-col h-full group hover:border-primary transition-colors">
            <div className="h-48 bg-surface-container-high w-full relative overflow-hidden">
              <img alt="O-Rings" className="object-cover w-full h-full grayscale opacity-80 group-hover:grayscale-0 transition-all duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuQDACA2Gn3_X1zQny4HuYZLfNLvcgy7pNzF3wVTypJRIV3PwtSUtmrU6Ss70Kt7hA9kGOV0BxzOgdtn8aaXilasypUoo-8izjoNszCqq_oGiWX4nlMvITLV6QStyrTdFwGD390oFt6S8rofE6jXwemnSzM54Of7QetU9QRzveQIWI0mBS4C4rgDjb2TkuyRCBSfa4Tevw3lcfBlAHhqe_Nnb3Dfc4VTkWcaK2wGWHoVd5K548HyAb5eV45FnhO5km4U0HagoIvjS3" />
            </div>
            <div className="p-md flex flex-col flex-grow">
              <h3 className="font-headline-md text-headline-md text-on-background mb-xs">O-Rings</h3>
              <p className="font-body-md text-body-md text-secondary mb-md flex-grow">High-performance static and dynamic sealing solutions calibrated for intense pressure environments.</p>
              <div className="border-t border-outline-variant pt-sm mt-auto">
                <span className="font-label-mono text-label-mono text-on-surface-variant">SPEC: NBR / FKM / EPDM</span>
              </div>
            </div>
          </div>
          {/* Product Card 2 */}
          <div className="border border-outline-variant bg-surface-container-lowest rounded flex flex-col h-full group hover:border-primary transition-colors">
            <div className="h-48 bg-surface-container-high w-full relative overflow-hidden">
              <img alt="Oil Seals" className="object-cover w-full h-full grayscale opacity-80 group-hover:grayscale-0 transition-all duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAUN3iQsf6U8BfMsTQu9DMI7aVZVHWn4Cvdz_23pqoY28fOEWKJLaRF_QXjUbyt3Zcmr2JS3ZVTFhSUqguWpe31fdT1LnbNDQV9Yg1BskF_my-t5uAMbL2d_KkzodWnZ5QboPdcchacb5P4cKlIXHVC8hscxyNLdrlc8FVLJl5UbnlCKUpq5Ggk9rgxMonpcohoNWvZNJ-TRuoyNVNG5W_TjG2j2ckmFTSfTkUuTQ1X5854Er8FtR5s8pYjShHP5Yhvoy4yMZY6RYFY" />
            </div>
            <div className="p-md flex flex-col flex-grow">
              <h3 className="font-headline-md text-headline-md text-on-background mb-xs">Oil Seals</h3>
              <p className="font-body-md text-body-md text-secondary mb-md flex-grow">Rotary shaft seals engineered for heavy machinery, providing ultimate fluid retention and contaminant exclusion.</p>
              <div className="border-t border-outline-variant pt-sm mt-auto">
                <span className="font-label-mono text-label-mono text-on-surface-variant">TOLERANCE: +/- 0.05mm</span>
              </div>
            </div>
          </div>
          {/* Product Card 3 */}
          <div className="border border-outline-variant bg-surface-container-lowest rounded flex flex-col h-full group hover:border-primary transition-colors">
            <div className="h-48 bg-surface-container-high w-full relative overflow-hidden">
              <img alt="Custom Components" className="object-cover w-full h-full grayscale opacity-80 group-hover:grayscale-0 transition-all duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDkVZoCJb5whNAL8ihYg5LD47xxfHkdiJqNbaAlu-rElCUpCr5-v2Nwe0Jh5WS-yRVeZ1y-9fy9sEht-y6OtTa50wYYoy0aKxLh0lSi6IGldnCPx_U--Xuyw9rtUhXYD24VkncX3DOWidY0mP-WrQfXY8ZQn-nvJhssQpO0Shhoo_pxxA7hu42n9hl6hfNAI_-WrMdseBf9Pq9aPPHCIV7oPaKJFuJeMuqtlT3XZgyvBSW8DdEED7WKHyGlvVj4HUHF9vp-Qixb8J0C" />
            </div>
            <div className="p-md flex flex-col flex-grow">
              <h3 className="font-headline-md text-headline-md text-on-background mb-xs">Custom Components</h3>
              <p className="font-body-md text-body-md text-secondary mb-md flex-grow">Bespoke molded parts designed to exact client schematics. Prototype-to-production scalability.</p>
              <div className="border-t border-outline-variant pt-sm mt-auto">
                <span className="font-label-mono text-label-mono text-on-surface-variant">LEAD TIME: 2-4 WEEKS</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us & About Us Asymmetric Layout */}
      <section className="bg-surface-container-low py-xl border-y border-outline-variant">
        <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
            {/* About Snippet */}
            <div className="md:col-span-5 flex flex-col space-y-md">
              <span className="font-label-caps text-label-caps text-primary tracking-widest uppercase">About Us</span>
              <h2 className="font-headline-lg text-headline-lg text-on-background">Decades of Material Mastery</h2>
              <p className="font-body-md text-body-md text-secondary">
                Since our inception, Aruna Rubber Industries has operated at the intersection of material science and mechanical engineering. We do not just manufacture parts; we forge reliable solutions for critical industrial infrastructure. Our facility is equipped with state-of-the-art compression and injection molding technology, ensuring every batch meets the most stringent global standards.
              </p>
            </div>
            {/* Why Choose Us Grid */}
            <div className="md:col-span-7 md:col-start-6 grid grid-cols-1 sm:grid-cols-2 gap-md mt-lg md:mt-0">
              <div className="bg-surface-container-lowest p-md border border-outline-variant rounded flex flex-col items-start shadow-sm">
                <div className="p-sm bg-primary-fixed text-primary-container rounded mb-sm fill-icon">
                  <span className="material-symbols-outlined">verified</span>
                </div>
                <h4 className="font-headline-md text-headline-md text-on-background mb-xs text-base">Uncompromising Quality</h4>
                <p className="font-body-md text-body-md text-secondary text-sm">ISO certified processes with multi-stage defect analysis ensuring zero-tolerance precision.</p>
              </div>
              <div className="bg-surface-container-lowest p-md border border-outline-variant rounded flex flex-col items-start shadow-sm">
                <div className="p-sm bg-primary-fixed text-primary-container rounded mb-sm fill-icon">
                  <span className="material-symbols-outlined">precision_manufacturing</span>
                </div>
                <h4 className="font-headline-md text-headline-md text-on-background mb-xs text-base">Vast Experience</h4>
                <p className="font-body-md text-body-md text-secondary text-sm">Over three decades supplying heavy industry, automotive, and aerospace sectors.</p>
              </div>
              <div className="bg-surface-container-lowest p-md border border-outline-variant rounded flex flex-col items-start shadow-sm sm:col-span-2">
                <div className="p-sm bg-primary-fixed text-primary-container rounded mb-sm fill-icon">
                  <span className="material-symbols-outlined">architecture</span>
                </div>
                <h4 className="font-headline-md text-headline-md text-on-background mb-xs text-base">Custom Solutions Architecture</h4>
                <p className="font-body-md text-body-md text-secondary text-sm">Our in-house engineering team collaborates directly with your designers to formulate the perfect compound and geometry for unique mechanical challenges.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Enquiry Form */}
      <section className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop py-xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          <div className="md:col-span-5 mb-lg md:mb-0">
            <h2 className="font-headline-lg text-headline-lg text-on-background mb-sm">Request Engineering Support</h2>
            <p className="font-body-md text-body-md text-secondary">
              Provide your specifications or technical drawings below. Our procurement specialists will return a detailed quotation and material recommendation within 24 hours.
            </p>
          </div>
          <div className="md:col-span-7 bg-surface-container-lowest p-lg border border-outline-variant rounded shadow-sm">
            <form className="space-y-md">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                <div className="flex flex-col">
                  <label className="font-label-caps text-label-caps text-on-surface-variant mb-xs" htmlFor="name">Full Name / Engineer ID</label>
                  <input className="border border-outline-variant rounded bg-surface p-sm font-body-md text-on-background focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors" id="name" placeholder="e.g. Jane Doe" type="text" />
                </div>
                <div className="flex flex-col">
                  <label className="font-label-caps text-label-caps text-on-surface-variant mb-xs" htmlFor="company">Company Name</label>
                  <input className="border border-outline-variant rounded bg-surface p-sm font-body-md text-on-background focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors" id="company" placeholder="e.g. Acme Corp" type="text" />
                </div>
              </div>
              <div className="flex flex-col">
                <label className="font-label-caps text-label-caps text-on-surface-variant mb-xs" htmlFor="email">Corporate Email</label>
                <input className="border border-outline-variant rounded bg-surface p-sm font-body-md text-on-background focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors" id="email" placeholder="jane@acmecorp.com" type="email" />
              </div>
              <div className="flex flex-col">
                <label className="font-label-caps text-label-caps text-on-surface-variant mb-xs" htmlFor="specs">Technical Requirements / Scope</label>
                <textarea className="border border-outline-variant rounded bg-surface p-sm font-label-mono text-label-mono text-on-background focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors resize-none" id="specs" placeholder="Enter compound type, shore hardness, operational temperature range, and quantity..." rows={4}></textarea>
              </div>
              <button className="w-full bg-primary-container text-on-primary font-label-caps text-label-caps uppercase px-lg py-md rounded hover:bg-primary transition-colors shadow-sm mt-sm" type="button">
                Submit Technical Enquiry
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Floating WhatsApp Button */}
      <a className="fixed bottom-lg right-margin-mobile md:right-margin-desktop z-40 bg-surface-container-lowest border border-outline-variant shadow-sm rounded-full p-sm flex items-center justify-center hover:bg-primary-fixed hover:text-primary-container transition-colors text-on-surface-variant group" href="#">
        <span className="material-symbols-outlined text-[28px]">chat</span>
      </a>
    </>
  );
}
