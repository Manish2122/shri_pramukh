import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import { Menu, X, Phone, Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Products" },
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-md py-2"
          : "bg-transparent py-4"
      )}
    >
      <div className="container mx-auto px-4">
        {/* Top Bar for Contact Info - Only visible at top */}
        <div
          className={cn(
            "hidden md:flex justify-end items-center gap-6 mb-2 text-sm text-gray-600 transition-opacity duration-300",
            scrolled ? "opacity-0 h-0 overflow-hidden mb-0" : "opacity-100"
          )}
        >
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-accent" />
            <span>+91 98765 43210</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-accent" />
            <span>info@shripramukh.com</span>
          </div>
        </div>

        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-primary flex items-center justify-center rounded-sm group-hover:bg-accent transition-colors">
              <span className="text-white font-display font-bold text-xl">SP</span>
            </div>
            <div className="flex flex-col">
              <span className={cn("font-display font-bold text-2xl uppercase tracking-wider leading-none", scrolled ? "text-primary" : "text-primary md:text-white")}>
                Shri Pramukh
              </span>
              <span className={cn("text-xs tracking-[0.2em] font-medium text-gray-500", scrolled ? "" : "md:text-gray-300")}>
                HARDWARE MFG.
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                className={cn(
                  "text-sm font-medium uppercase tracking-wide hover:text-accent transition-colors relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-0.5 after:bg-accent after:transition-all hover:after:w-full",
                  location === link.href ? "text-accent after:w-full" : (scrolled ? "text-foreground" : "text-white")
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/contact">
              <Button className="bg-accent hover:bg-accent/90 text-white rounded-none uppercase font-bold tracking-wider px-6">
                Get Quote
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-primary"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-t border-gray-100 shadow-lg p-4 flex flex-col gap-4 animate-in slide-in-from-top-5">
          {navLinks.map((link) => (
            <Link 
              key={link.href} 
              href={link.href}
              className={cn(
                "text-lg font-medium py-2 border-b border-gray-100",
                location === link.href ? "text-accent" : "text-foreground"
              )}
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Button className="w-full bg-accent text-white mt-4">Get Quote</Button>
        </div>
      )}
    </nav>
  );
}
