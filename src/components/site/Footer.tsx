import { Link } from "@tanstack/react-router";
import { MapPin, Mail, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-3xl font-bold">ENOL Lubricants</p>
          <p className="mt-1 text-amber italic">Innovation. We Trust.</p>
          <p className="mt-4 max-w-md text-sm text-navy-foreground/70">
            Asian Lubricants Company Pvt. Ltd. manufactures, packages and distributes automotive and
            industrial lubricants from Dhulabari, Jhapa — serving Nepal since 2015.
          </p>
        </div>
        <div>
          <p className="font-display text-lg font-semibold uppercase tracking-wider">Company</p>
          <ul className="mt-4 space-y-2 text-sm text-navy-foreground/75">
            <li><Link to="/about" className="hover:text-amber">About Us</Link></li>
            <li><Link to="/products" className="hover:text-amber">Our Products</Link></li>
            <li><Link to="/manufacturing" className="hover:text-amber">Manufacturing & Quality</Link></li>
            <li><Link to="/dealer-network" className="hover:text-amber">Dealer Network</Link></li>
            <li><Link to="/investors" className="hover:text-amber">Investor Relations</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-display text-lg font-semibold uppercase tracking-wider">Contact</p>
          <ul className="mt-4 space-y-3 text-sm text-navy-foreground/75">
            <li className="flex gap-2"><MapPin className="h-4 w-4 shrink-0 text-amber" /> Dhulabari, Jhapa, Koshi Province, Nepal</li>
            <li className="flex gap-2"><Phone className="h-4 w-4 shrink-0 text-amber" /> +977 9842431779 | 01 4516555</li>
            <li className="flex gap-2"><Mail className="h-4 w-4 shrink-0 text-amber" /> Contact our administrative team</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-navy-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 px-6 py-5 text-xs text-navy-foreground/60 sm:flex-row">
          <span>© {new Date().getFullYear()} Asian Lubricants Company Pvt. Ltd. All rights reserved.</span>
          <span>ENOL® is a registered trademark.</span>
        </div>
      </div>
    </footer>
  );
}
