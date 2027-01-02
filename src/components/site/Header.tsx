import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { websiteQuery } from "@/lib/catalog";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { useSession } from "@/components/auth/SessionProvider";
import { Button } from "@/components/ui/button";
import logo from "@/assets/enol-logo.jpeg";

const nav = [
  { to: "/about", label: "About" },
  { to: "/products", label: "Products" },
  { to: "/manufacturing", label: "Manufacturing" },
  { to: "/dealer-network", label: "Dealer Network" },
  { to: "/institutional", label: "Institutional" },
  { to: "/investors", label: "Investors" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const {user,signOut}=useSession();
  const {data:pages=[]}=useQuery(websiteQuery());
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur">
      <div className="hidden bg-navy text-navy-foreground md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1.5 text-xs">
          <span>Asian Lubricants Company Pvt. Ltd. · Dhulabari, Jhapa, Nepal</span>
          <span className="flex items-center gap-4">
            {user ? <><Link to="/dealer" className="hover:text-amber">Dealer portal</Link><Link to="/customer" className="hover:text-amber">Customer portal</Link><Link to="/notifications" className="hover:text-amber">Notifications</Link><Link to="/account" className="hover:text-amber">My account</Link><Button variant="link" className="h-auto p-0 text-navy-foreground" onClick={signOut}>Sign out</Button></> : <><Link to="/dealer" className="hover:text-amber">Dealer Login</Link><Link to="/customer" className="hover:text-amber">Customer Login</Link><Link to="/auth" className="hover:text-amber">Staff Login</Link></>}
          </span>
        </div>
      </div>
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-6 py-3 lg:flex lg:justify-between">
        <Link to="/" className="flex shrink-0 items-center gap-3">
          <img src={logo} alt="ENOL Lubricants" width={48} height={48} className="h-12 w-12 rounded-full object-contain" />
          <span className="leading-tight">
            <span className="block font-display text-xl font-bold tracking-wide text-primary">ENOL</span>
            <span className="block text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Lubricants</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="rounded-md px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
              activeProps={{ className: "text-primary" }}
            >
              {n.label}
            </Link>
          ))}
          {pages.some(p=>p.page_type==='page')&&<details className="relative"><summary className="cursor-pointer px-3 py-2 text-sm font-medium">Company</summary><div className="absolute right-0 top-10 w-56 rounded-lg border border-border bg-card p-3 shadow-elegant">{pages.filter(p=>p.page_type==='page').map(p=><Link key={p.slug} to="/company/$slug" params={{slug:p.slug}} className="block py-2 text-sm">{p.title}</Link>)}</div></details>}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            to="/contact"
            search={{ type: "quotation" }}
            className="hidden items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground shadow-elegant transition-transform hover:-translate-y-0.5 sm:inline-flex"
          >
            <Phone className="h-4 w-4" /> Get a Quote
          </Link>
          <Button variant="ghost" size="icon" aria-label="Menu" className="lg:hidden" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-border bg-card px-6 py-3 lg:hidden">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="block py-2 font-medium">
              {n.label}
            </Link>
          ))}
          {pages.filter(p=>p.page_type==='page').map(p=><Link key={p.slug} to="/company/$slug" params={{slug:p.slug}} onClick={()=>setOpen(false)} className="block py-2">{p.title}</Link>)}
          <Link to={user ? "/account" : "/auth"} onClick={()=>setOpen(false)} className="block py-2 font-medium text-primary">{user ? "My account" : "Sign in"}</Link>
        </nav>
      )}
    </header>
  );
}
