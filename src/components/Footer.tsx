import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { SiteSegment } from './Navbar';

interface FooterProps {
  segment: SiteSegment;
  onSwitchSegment: (seg: SiteSegment) => void;
}

export function Footer({ segment, onSwitchSegment }: FooterProps) {
  const isLight = segment === 'd2c';

  return (
    <footer
      className={`border-t py-14 ${
        isLight
          ? 'border-slate-200 bg-white text-slate-900'
          : 'border-white/10 bg-[#05070B] text-white'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <BrandLogo size="lg" showTagline theme={isLight ? 'light' : 'dark'} />
            <p className={`mt-4 max-w-sm text-xs leading-relaxed ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
              {isLight
                ? 'Sculpted 3D-printed lamps, planters, desk organizers & personalized gifts crafted fresh to order across India.'
                : 'Precision on-demand 3D printing & additive batch production. From single custom prototypes to 5,000+ end-use components.'}
            </p>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider">
              {isLight ? 'Consumer Store' : 'B2B Studio'}
            </h4>
            <ul className={`mt-4 space-y-2.5 text-xs ${isLight ? 'text-slate-600' : 'text-slate-400'}`}>
              {isLight ? (
                <>
                  <li>
                    <a href="#shop" className="hover:text-[#FF5A1F]">
                      Shop All Products
                    </a>
                  </li>
                  <li>
                    <a href="#promise" className="hover:text-[#FF5A1F]">
                      Why 3D Printwala
                    </a>
                  </li>
                  <li>
                    <a href="#reviews" className="hover:text-[#FF5A1F]">
                      Customer Reviews
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        onSwitchSegment('b2b');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="font-semibold text-[#6366F1] hover:underline"
                    >
                      B2B &amp; Bulk Manufacturing →
                    </button>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <a href="#quote" className="hover:text-white">
                      Instant STL Quote
                    </a>
                  </li>
                  <li>
                    <a href="#bulk" className="hover:text-white">
                      Bulk Manufacturing Inquiry
                    </a>
                  </li>
                  <li>
                    <a href="#processes" className="hover:text-white">
                      FDM / SLA / SLS Capabilities
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        onSwitchSegment('d2c');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="font-semibold text-[#FF8B5E] hover:underline"
                    >
                      Consumer D2C Storefront →
                    </button>
                  </li>
                </>
              )}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider">
              Customer &amp; Print Support
            </h4>
            <ul className={`mt-4 space-y-3 text-xs ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#FF5A1F]" />
                <span>hello@3dprintwala.in</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#6366F1]" />
                <span>+91 98000 3DPRT (Mon–Sat, 9 AM – 8 PM)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-emerald-500" />
                <span>Made with ♥ in Bengaluru &amp; Pune, India</span>
              </li>
            </ul>
            <button
              type="button"
              onClick={() => {
                onSwitchSegment(isLight ? 'b2b' : 'd2c');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#FF5A1F] hover:underline"
            >
              {isLight ? 'Switch to B2B & Bulk RFQ' : 'Switch to Consumer Storefront'}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div
          className={`mt-12 flex flex-col items-center justify-between gap-4 border-t pt-6 text-[11px] sm:flex-row ${
            isLight ? 'border-slate-200 text-slate-500' : 'border-white/10 text-slate-500'
          }`}
        >
          <span>© {new Date().getFullYear()} 3D Printwala. All rights reserved.</span>
          <span className="font-mono">3D Printwala D2C Store &amp; B2B Additive Studio</span>
        </div>
      </div>
    </footer>
  );
}
