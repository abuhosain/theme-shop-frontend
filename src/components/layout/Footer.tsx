import { Link } from "react-router-dom";
import { Instagram, Twitter, Facebook, Youtube } from "lucide-react";
import brandLogo from "@/assets/brand-logo.png";

const socials = [
  { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
  { icon: Twitter, href: "https://x.com", label: "X / Twitter" },
  { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
  { icon: Youtube, href: "https://youtube.com", label: "YouTube" },
];

const Footer = () => (
  <footer className="border-t bg-secondary/50 mt-10 sm:mt-16">
    <div className="container-shop py-8 sm:py-12">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4">
        <div>
          <img src={brandLogo} alt="Obiram" className="h-10 w-auto object-contain mb-2 sm:mb-4" />
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Curated essentials for modern living. Quality products, thoughtfully designed.
          </p>
        </div>
        <div>
          <h4 className="text-xs sm:text-sm font-semibold text-foreground mb-2 sm:mb-3">Shop</h4>
          <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-muted-foreground">
            <li><Link to="/shop" className="hover:text-foreground transition-colors">All Products</Link></li>
            <li><Link to="/shop" className="hover:text-foreground transition-colors">New Arrivals</Link></li>
            <li><Link to="/shop" className="hover:text-foreground transition-colors">Best Sellers</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs sm:text-sm font-semibold text-foreground mb-2 sm:mb-3">Help</h4>
          <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-muted-foreground">
            <li><span className="hover:text-foreground transition-colors cursor-pointer">Shipping & Returns</span></li>
            <li><span className="hover:text-foreground transition-colors cursor-pointer">FAQ</span></li>
            <li><span className="hover:text-foreground transition-colors cursor-pointer">Contact Us</span></li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs sm:text-sm font-semibold text-foreground mb-2 sm:mb-3">Follow Us</h4>
          <div className="flex gap-3">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex items-center justify-center h-9 w-9 rounded-full bg-background border border-border text-muted-foreground hover:text-foreground hover:border-foreground transition-colors"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-6 sm:mt-10 border-t pt-4 sm:pt-6 text-center text-[10px] sm:text-xs text-muted-foreground">
        © 2026 STORE. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
