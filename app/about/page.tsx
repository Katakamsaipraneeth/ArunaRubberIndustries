export default function About() {
  return (
    <div className="flex-grow pt-20">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop py-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
          <div className="lg:col-span-6 space-y-md">
            <span className="font-label-caps text-label-caps text-tertiary uppercase">Company Profile</span>
            <h1 className="font-headline-xl text-headline-xl text-on-background">Engineering Excellence in Rubber Manufacturing.</h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">Based in Hyderabad, India, Aruna Rubber Industries has spent decades perfecting the science of industrial rubber products. We combine rigorous material engineering with precise manufacturing to deliver components that withstand the most demanding environments.</p>
          </div>
          <div className="lg:col-span-6 mt-lg lg:mt-0">
            <img alt="Industrial Manufacturing Facility" className="w-full h-[500px] object-cover border border-outline-variant rounded-lg shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCCiEVaFRQNE3oxHXjx6gfloRjmdI7NIHXkvGmAll17m2rc7-Vly3HUBKjfZC-yqjDFLrnHjIrSG2Y3URI9OKxb-48M854JoOTi9Y7tgo09CxEsFBevCXxjcUfbH9xu3xPMXppCpGiEHGT6jEJSDGqTNPbgvMuWkn_71m2Hv4i2DstgvjFobbMxNZJY8LvjOzvoqZ2yVkNsAgMIeU_u_mD6J_Sk7EicIU3zW1zSm8UmJKEsrqsd3CU_v96AVx_Enb_agnI_M1kNvXxj"/>
          </div>
        </div>
      </section>

      {/* Capabilities Bento Grid */}
      <section className="bg-surface-container-low py-xl border-y border-outline-variant">
        <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop space-y-lg">
          <div className="text-center space-y-sm">
            <h2 className="font-headline-lg text-headline-lg text-on-background">Core Capabilities & Infrastructure</h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl mx-auto">Our facility is equipped for scale, precision, and rigorous quality control.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {/* Advanced Compounding */}
            <div className="col-span-1 md:col-span-2 bg-surface p-lg border border-outline-variant rounded-lg shadow-sm hover:border-primary transition-colors flex flex-col justify-end min-h-[300px] relative overflow-hidden group">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=800')] bg-cover bg-center opacity-20 group-hover:opacity-30 transition-opacity"></div>
              <div className="relative z-10 space-y-sm">
                <span className="material-symbols-outlined text-primary text-[40px]" style={{ fontVariationSettings: "'FILL' 1" }}>science</span>
                <h3 className="font-headline-md text-headline-md text-on-background">Advanced Compounding Lab</h3>
                <p className="font-body-md text-body-md text-on-surface-variant">In-house formulation and testing of custom rubber compounds to meet specific environmental, thermal, and chemical resistance requirements.</p>
              </div>
            </div>

            {/* ISO Certification */}
            <div className="col-span-1 bg-surface p-lg border border-outline-variant rounded-lg shadow-sm hover:border-primary transition-colors space-y-sm">
              <span className="material-symbols-outlined text-primary text-[40px]" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
              <h3 className="font-headline-md text-headline-md text-on-background">ISO 9001:2015</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">Strict adherence to international quality management standards ensuring consistent product reliability.</p>
              <div className="pt-sm border-t border-outline-variant mt-sm">
                <span className="font-label-mono text-label-mono text-secondary">CERT #AR-88204</span>
              </div>
            </div>

            {/* Precision Molding */}
            <div className="col-span-1 bg-surface p-lg border border-outline-variant rounded-lg shadow-sm hover:border-primary transition-colors space-y-sm">
              <span className="material-symbols-outlined text-primary text-[40px]" style={{ fontVariationSettings: "'FILL' 1" }}>precision_manufacturing</span>
              <h3 className="font-headline-md text-headline-md text-on-background">Precision Molding</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">High-tonnage compression and injection molding presses capable of handling complex geometries.</p>
            </div>

            {/* Quality Testing */}
            <div className="col-span-1 md:col-span-2 bg-surface p-lg border border-outline-variant rounded-lg shadow-sm hover:border-primary transition-colors space-y-sm">
              <div className="flex items-start justify-between">
                <div className="space-y-sm max-w-lg">
                  <span className="material-symbols-outlined text-primary text-[40px]" style={{ fontVariationSettings: "'FILL' 1" }}>biotech</span>
                  <h3 className="font-headline-md text-headline-md text-on-background">Rigorous Quality Testing</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant">Every batch undergoes severe stress, tensile, and endurance testing before leaving the factory floor.</p>
                </div>
                <div className="hidden md:block">
                  <ul className="space-y-xs font-label-mono text-label-mono text-secondary text-right">
                    <li>Tensile Strength Analysis</li>
                    <li>Rheometer Testing</li>
                    <li>Specific Gravity Check</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Table */}
      <section className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop py-xl">
        <div className="space-y-lg">
          <div className="space-y-sm">
            <h2 className="font-headline-lg text-headline-lg text-on-background">Our Operating Principles</h2>
          </div>
          <div className="w-full border border-outline-variant rounded-lg overflow-hidden shadow-sm">
            {/* Table Header */}
            <div className="bg-on-background text-surface grid grid-cols-4 p-md border-b border-outline-variant">
              <div className="col-span-1 font-label-mono text-label-mono uppercase">Principle</div>
              <div className="col-span-3 font-label-mono text-label-mono uppercase">Definition</div>
            </div>
            {/* Table Rows */}
            <div className="bg-surface grid grid-cols-4 p-md border-b border-outline-variant hover:bg-surface-container-low transition-colors">
              <div className="col-span-1 font-headline-md text-headline-md text-on-background">Durability First</div>
              <div className="col-span-3 font-body-md text-body-md text-on-surface-variant flex items-center">We engineer products designed to outlast the equipment they are installed in.</div>
            </div>
            <div className="bg-surface-container-lowest grid grid-cols-4 p-md border-b border-outline-variant hover:bg-surface-container-low transition-colors">
              <div className="col-span-1 font-headline-md text-headline-md text-on-background">Absolute Precision</div>
              <div className="col-span-3 font-body-md text-body-md text-on-surface-variant flex items-center">Tolerances are strictly monitored. Close enough is never acceptable on our factory floor.</div>
            </div>
            <div className="bg-surface grid grid-cols-4 p-md border-b border-outline-variant hover:bg-surface-container-low transition-colors">
              <div className="col-span-1 font-headline-md text-headline-md text-on-background">Process Integrity</div>
              <div className="col-span-3 font-body-md text-body-md text-on-surface-variant flex items-center">Standardized, documented, and repeatable manufacturing processes ensure zero batch-to-batch variation.</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
