export default function Products() {
  return (
    <div className="flex-grow pt-20 mt-lg max-w-7xl mx-auto w-full px-margin-mobile md:px-margin-desktop grid grid-cols-1 md:grid-cols-12 gap-gutter pb-xl">
      {/* Header Section */}
      <header className="col-span-1 md:col-span-12 mb-lg">
        <h1 className="font-headline-xl text-headline-xl-mobile md:text-headline-xl text-on-background mb-sm">Industrial Components Catalog</h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl">High-precision rubber engineering solutions for critical industrial applications. Engineered for durability, calibrated for precision.</p>
      </header>

      {/* Sidebar / Filters (4 cols on desktop) */}
      <aside className="col-span-1 md:col-span-3 space-y-lg">
        {/* Search */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-sm flex items-center focus-within:border-primary transition-colors">
          <span className="material-symbols-outlined text-outline mr-sm">search</span>
          <input className="bg-transparent border-none outline-none w-full font-body-md text-body-md text-on-background placeholder-outline" placeholder="Search catalog..." type="text" />
        </div>

        {/* Filters */}
        <div className="bg-surface-container-low border border-outline-variant p-md rounded-lg">
          <h3 className="font-label-caps text-label-caps uppercase text-on-background mb-md tracking-wider">Filter by Application</h3>
          <div className="space-y-sm">
            <label className="flex items-center space-x-sm cursor-pointer group">
              <input className="w-4 h-4 rounded-sm border-outline-variant text-primary focus:ring-primary accent-primary" type="checkbox" />
              <span className="font-body-md text-body-md text-on-surface-variant group-hover:text-primary transition-colors">Automotive</span>
            </label>
            <label className="flex items-center space-x-sm cursor-pointer group">
              <input defaultChecked className="w-4 h-4 rounded-sm border-outline-variant text-primary focus:ring-primary accent-primary" type="checkbox" />
              <span className="font-body-md text-body-md text-on-surface-variant group-hover:text-primary transition-colors">Heavy Machinery</span>
            </label>
            <label className="flex items-center space-x-sm cursor-pointer group">
              <input className="w-4 h-4 rounded-sm border-outline-variant text-primary focus:ring-primary accent-primary" type="checkbox" />
              <span className="font-body-md text-body-md text-on-surface-variant group-hover:text-primary transition-colors">Hydraulics</span>
            </label>
            <label className="flex items-center space-x-sm cursor-pointer group">
              <input className="w-4 h-4 rounded-sm border-outline-variant text-primary focus:ring-primary accent-primary" type="checkbox" />
              <span className="font-body-md text-body-md text-on-surface-variant group-hover:text-primary transition-colors">Aerospace</span>
            </label>
          </div>
          <div className="mt-lg border-t border-outline-variant pt-md">
            <h3 className="font-label-caps text-label-caps uppercase text-on-background mb-md tracking-wider">Material Grade</h3>
            <select className="w-full bg-surface-container-lowest border border-outline-variant rounded p-sm font-label-mono text-label-mono text-on-background focus:border-primary outline-none">
              <option>NBR (Nitrile)</option>
              <option>FKM (Viton)</option>
              <option>Silicone (VMQ)</option>
              <option>EPDM</option>
            </select>
          </div>
        </div>
      </aside>

      {/* Product Grid (8 cols on desktop) */}
      <section className="col-span-1 md:col-span-9 grid grid-cols-1 md:grid-cols-2 gap-gutter">
        {/* Category Card: O-Rings */}
        <article className="group bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden flex flex-col transition-all hover:shadow-sm hover:border-primary">
          <div className="h-48 bg-surface-container-high relative overflow-hidden">
            <img alt="Precision rubber O-rings stacked on a metallic industrial workbench" className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 transition-all duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB_wFiJ4fzO134mPGEH0dJy9d_9to9Uue-v3bhglmYZ2-EMEQrIz_LfAO2c5wNiZyPO_PD8SsAS_pDmUrExOaFxKFSQk2wWHbSRocsZXZdttiXSwI4cUxOXZxoSVmdhb-NZdn1FBU0n8AV-gR4P7oU2BzK4a_sFwcaKRHfphq_jv01uXyfQqA25RiDIC8NteVLOT4ChNr6ZJfHFTIwNNrMvNdUCZN3rshZDBtKjCr4GwgueUne-Wzu3Kn62MO8r9g9hhg0Kq90hv5a4" />
            <div className="absolute top-sm right-sm bg-surface/90 px-sm py-xs rounded text-label-mono font-label-mono text-primary border border-outline-variant">
              ISO 3601
            </div>
          </div>
          <div className="p-md flex-grow flex flex-col">
            <h2 className="font-headline-md text-headline-md text-on-background mb-xs group-hover:text-primary transition-colors">Precision O-Rings</h2>
            <p className="font-body-md text-body-md text-on-surface-variant mb-md flex-grow">Standard and metric sizes. Formulated for extreme temperature resistance and high-pressure fluid sealing applications.</p>
            <div className="flex space-x-sm mt-auto">
              <button className="flex-1 bg-surface-container-lowest border border-outline text-on-background font-label-caps text-label-caps uppercase py-sm rounded hover:border-primary hover:text-primary transition-colors flex justify-center items-center">
                <span className="material-symbols-outlined text-[18px] mr-xs">download</span> Specs
              </button>
              <button className="flex-1 bg-primary text-on-primary font-label-caps text-label-caps uppercase py-sm rounded hover:bg-primary-container transition-colors">
                Inquire
              </button>
            </div>
          </div>
        </article>

        {/* Category Card: Oil Seals */}
        <article className="group bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden flex flex-col transition-all hover:shadow-sm hover:border-primary">
          <div className="h-48 bg-surface-container-high relative overflow-hidden">
            <img alt="Industrial rotary shaft oil seals arranged symmetrically" className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 transition-all duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCW4NmphvUXSTZWjE5upAuhpOr02sbO--QYbFEJhQDD_4ZRALo47OMLQ45o1uTYt0Sz6eOHK4b_BE9ipqcX8ZrPmmDYMSbCYpmpjXbU9f_nA81RC33QSrwlXY-0mj8LGHGSvAoDuLVapz--w_7o_O88b6copnctAd-PbzhUXWGNkr_A76UBOj2z4U7XKe51yXWz_4lXTVTCfRWnD75R8OvuF5XrCx6_aqxSz99TnnrLE-QMjuNmjWdJBYo0q_5X8tTbDwGl-9A8kEsT" />
            <div className="absolute top-sm right-sm bg-surface/90 px-sm py-xs rounded text-label-mono font-label-mono text-primary border border-outline-variant">
              DIN 3760
            </div>
          </div>
          <div className="p-md flex-grow flex flex-col">
            <h2 className="font-headline-md text-headline-md text-on-background mb-xs group-hover:text-primary transition-colors">Rotary Oil Seals</h2>
            <p className="font-body-md text-body-md text-on-surface-variant mb-md flex-grow">Metal-cased and rubber-covered rotary shaft seals designed for optimal lubricant retention and dirt exclusion.</p>
            <div className="flex space-x-sm mt-auto">
              <button className="flex-1 bg-surface-container-lowest border border-outline text-on-background font-label-caps text-label-caps uppercase py-sm rounded hover:border-primary hover:text-primary transition-colors flex justify-center items-center">
                <span className="material-symbols-outlined text-[18px] mr-xs">download</span> Specs
              </button>
              <button className="flex-1 bg-primary text-on-primary font-label-caps text-label-caps uppercase py-sm rounded hover:bg-primary-container transition-colors">
                Inquire
              </button>
            </div>
          </div>
        </article>

        {/* Category Card: Split Oil Seals */}
        <article className="group bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden flex flex-col transition-all hover:shadow-sm hover:border-primary">
          <div className="h-48 bg-surface-container-high relative overflow-hidden">
            <img alt="Heavy duty split oil seal being installed on a large shaft" className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 transition-all duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAwzOmwhiFX6MVnd9mr_KVseEWcyzn7Il6eP_c0gvCUzC41WTZqfG7vbDHARbZcJXeDqgIKtiRo7MtLcjIEAyAO9VdLvtWEJx50QBKmwSQzhjdjsXHmA_pg0xsVIhgTnZ_BpL2zoyw7o7THtkftj-2WDwa2d1Ra5OoGa6hESMD2SzIM14vpEuEfpE-o3Yynt1YTTn12iMWuR2Z3eBFq9F2Nja3CY3gXusYgYklSgoCBm8i1pnfn-2YEndrHVJ37sVBLyXBGhAYUWN4Z" />
            <div className="absolute top-sm right-sm bg-surface/90 px-sm py-xs rounded text-label-mono font-label-mono text-primary border border-outline-variant">
              HEAVY DUTY
            </div>
          </div>
          <div className="p-md flex-grow flex flex-col">
            <h2 className="font-headline-md text-headline-md text-on-background mb-xs group-hover:text-primary transition-colors">Split Oil Seals</h2>
            <p className="font-body-md text-body-md text-on-surface-variant mb-md flex-grow">Engineered for rapid installation on heavy machinery without equipment teardown. Minimizes downtime significantly.</p>
            <div className="flex space-x-sm mt-auto">
              <button className="flex-1 bg-surface-container-lowest border border-outline text-on-background font-label-caps text-label-caps uppercase py-sm rounded hover:border-primary hover:text-primary transition-colors flex justify-center items-center">
                <span className="material-symbols-outlined text-[18px] mr-xs">download</span> Specs
              </button>
              <button className="flex-1 bg-primary text-on-primary font-label-caps text-label-caps uppercase py-sm rounded hover:bg-primary-container transition-colors">
                Inquire
              </button>
            </div>
          </div>
        </article>

        {/* Category Card: Custom Components */}
        <article className="group bg-on-background border border-outline-variant rounded-lg overflow-hidden flex flex-col transition-all hover:shadow-sm">
          <div className="h-48 bg-inverse-surface relative overflow-hidden">
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent"></div>
            <div className="w-full h-full flex items-center justify-center">
              <span className="material-symbols-outlined text-[80px] text-primary-fixed-dim font-light">precision_manufacturing</span>
            </div>
            <div className="absolute top-sm right-sm bg-surface/10 px-sm py-xs rounded text-label-mono font-label-mono text-primary-fixed-dim border border-outline-variant/30">
              OEM SPEC
            </div>
          </div>
          <div className="p-md flex-grow flex flex-col">
            <h2 className="font-headline-md text-headline-md text-surface-bright mb-xs">Custom Molded Components</h2>
            <p className="font-body-md text-body-md text-surface-variant mb-md flex-grow">Bespoke rubber engineering based on proprietary CAD designs. Complete tool room capabilities for rapid prototyping and mass production.</p>
            <div className="flex mt-auto">
              <button className="w-full bg-tertiary-container hover:bg-tertiary text-on-primary font-label-caps text-label-caps uppercase py-sm rounded transition-colors flex justify-center items-center tracking-wider">
                Contact Engineering Team <span className="material-symbols-outlined text-[18px] ml-xs">arrow_forward</span>
              </button>
            </div>
          </div>
        </article>
      </section>
    </div>
  );
}
