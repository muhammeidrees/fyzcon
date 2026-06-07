import Link from "next/link"
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa"

export function Footer() {
  return (
    <footer className="bg-primary text-white py-16 md:py-24 lg:py-32 border-t-4 border-secondary relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 skew-x-12 translate-x-1/2 opacity-20 pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-16">
          <div className="col-span-1 sm:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6 group">
              <div className="h-10 w-10 rounded-sm bg-secondary flex items-center justify-center text-primary font-heading font-medium text-2xl">
                F
              </div>
              <span className="text-3xl font-heading font-medium tracking-wide text-white">
                FYZCON
              </span>
            </Link>
            <p className="text-white/60 mb-8 font-light leading-relaxed text-sm md:text-base max-w-sm">
              Strategic financial solutions for ambitious businesses, startups, and professionals. Architecting financial excellence globally.
            </p>
            <div className="flex items-center gap-5 text-white/60">
              <Link href="#" className="hover:text-secondary transition-colors"><FaTwitter size={20} /></Link>
              <Link href="#" className="hover:text-secondary transition-colors"><FaLinkedin size={20} /></Link>
              <Link href="#" className="hover:text-secondary transition-colors"><FaInstagram size={20} /></Link>
              <Link href="#" className="hover:text-secondary transition-colors"><FaFacebook size={20} /></Link>
            </div>
          </div>

          <div>
            <h3 className="font-heading font-semibold mb-6 text-secondary uppercase tracking-widest text-xs md:text-sm">Expertise</h3>
            <ul className="space-y-4 font-light text-sm md:text-base">
              <li><Link href="#" className="text-white/70 hover:text-white transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 bg-secondary rounded-full opacity-0 -ml-3 transition-all"></span> Tax & Compliance</Link></li>
              <li><Link href="#" className="text-white/70 hover:text-white transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 bg-secondary rounded-full opacity-0 -ml-3 transition-all"></span> Entity Formation</Link></li>
              <li><Link href="#" className="text-white/70 hover:text-white transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 bg-secondary rounded-full opacity-0 -ml-3 transition-all"></span> Virtual CFO</Link></li>
              <li><Link href="#" className="text-white/70 hover:text-white transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 bg-secondary rounded-full opacity-0 -ml-3 transition-all"></span> Growth Advisory</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold mb-6 text-secondary uppercase tracking-widest text-xs md:text-sm">Firm</h3>
            <ul className="space-y-4 font-light text-sm md:text-base">
              <li><Link href="#about" className="text-white/70 hover:text-white transition-colors">Corporate Profile</Link></li>
              <li><Link href="#process" className="text-white/70 hover:text-white transition-colors">Methodology</Link></li>
              <li><Link href="#blog" className="text-white/70 hover:text-white transition-colors">Insights</Link></li>
              <li><Link href="#contact" className="text-white/70 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading font-semibold mb-6 text-secondary uppercase tracking-widest text-xs md:text-sm">Global Office</h3>
            <address className="not-italic text-white/70 space-y-4 font-light text-sm md:text-base leading-relaxed">
              <p>Temple Road<br />Aluva<br />Ernakulam, Kerala</p>
              <p className="pt-2">
                <a href="mailto:admin@fyzcon.com" className="hover:text-white transition-colors text-secondary">
                  admin@fyzcon.com
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 md:mt-16 pt-8 flex flex-col md:flex-row items-center justify-between text-xs md:text-sm text-white/50 gap-4 font-light tracking-wide text-center md:text-left">
          <p>© {new Date().getFullYear()} FYZCON. All rights reserved.</p>
          <div className="flex items-center justify-center flex-wrap gap-4 md:gap-8">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
