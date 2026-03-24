'use client';

import { useState, useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { 
  Menu, 
  Phone, 
  Mail, 
  ChevronDown,
  Home,
  Users,
  FileText,
  BookOpen,
  Contact,
  LucideIcon
} from "lucide-react";

// Helper to detect client-side rendering
const emptySubscribe = () => () => {};
const getSnapshot = () => true;
const getServerSnapshot = () => false;

interface NavigationItem {
  title: string;
  href: string;
  icon: LucideIcon;
  submenu?: { title: string; href: string }[];
}

interface NavItemsProps {
  items: NavigationItem[];
  pathname: string | null;
  mobile?: boolean;
}

const navigationItems: NavigationItem[] = [
  {
    title: "Forside",
    href: "/",
    icon: Home
  },
  {
    title: "Services",
    href: "/services",
    icon: FileText,
    submenu: [
      { title: "Boligventilation", href: "/services/boligventilation" },
      { title: "Komfortventilation", href: "/services/komfortventilation" },
      { title: "Industriventilation", href: "/services/industriventilation" },
      { title: "Energioptimering", href: "/services/energioptimering" },
      { title: "Affugtning & Befugtning", href: "/services/affugtning-befugtning" },
      { title: "Projektering", href: "/services/projektering" },
      { title: "Indregulering", href: "/services/indregulering" },
      { title: "Service & Vedligehold", href: "/services/service-vedligehold" }
    ]
  },
  {
    title: "Om Os",
    href: "/about",
    icon: Users,
    submenu: [
      { title: "Virksomhedshistorie", href: "/about/history" },
      { title: "Vores Team", href: "/about/team" },
      { title: "Case Studies", href: "/about/cases" }
    ]
  },
  {
    title: "Ressourcer",
    href: "/resources",
    icon: BookOpen,
    submenu: [
      { title: "Blog & Guides", href: "/resources/blog" },
      { title: "FAQ", href: "/resources/faq" }
    ]
  },
  {
    title: "Kontakt",
    href: "/contact",
    icon: Contact
  }
];

function isActive(href: string, pathname: string | null) {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname?.startsWith(href) ?? false;
}

function NavItems({ items, pathname, mobile = false }: NavItemsProps) {
  return (
    <>
      {items.map((item) => (
        <div key={item.title} className="relative group">
          <Link
            href={item.href}
            className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
              isActive(item.href, pathname)
                ? "bg-accent text-accent-foreground"
                : "text-muted-foreground hover:text-foreground hover:bg-accent"
            } ${mobile ? "w-full justify-start" : ""}`}
          >
            <item.icon className="h-4 w-4" />
            <span>{item.title}</span>
            {item.submenu && <ChevronDown className="h-3 w-3" />}
          </Link>
          
          {item.submenu && (
            <div className={`${
              mobile 
                ? "pl-6 mt-2 space-y-1" 
                : "absolute left-0 mt-2 w-64 bg-white rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50"
            }`}>
              {item.submenu.map((subItem) => (
                <Link
                  key={subItem.href}
                  href={subItem.href}
                  className={`block px-4 py-2 text-sm ${
                    mobile
                      ? "text-muted-foreground hover:text-foreground hover:bg-accent rounded"
                      : "text-muted-foreground hover:text-foreground hover:bg-accent"
                  } ${pathname === subItem.href ? "bg-accent text-accent-foreground" : ""}`}
                >
                  {subItem.title}
                </Link>
              ))}
            </div>
          )}
        </div>
      ))}
    </>
  );
}

// Mobile menu component that only renders on client
function MobileMenu({ 
  items, 
  pathname 
}: { 
  items: NavigationItem[]; 
  pathname: string | null;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="sm">
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-80">
        <div className="flex flex-col space-y-4 mt-8">
          <NavItems items={items} pathname={pathname} mobile />
          <div className="pt-4 border-t border-border">
            <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-4">
              <Phone className="h-4 w-4" />
              <span>+45 75 95 44 22</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-4">
              <Mail className="h-4 w-4" />
              <span>info@deberventilation.dk</span>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

const Navigation = () => {
  const pathname = usePathname();
  
  // Use useSyncExternalStore to detect client-side rendering
  // This is the recommended way to avoid hydration mismatches
  const isClient = useSyncExternalStore(emptySubscribe, getSnapshot, getServerSnapshot);

  return (
    <nav className="bg-background/85 backdrop-blur-sm border-b border-border sticky top-0 z-50 shadow-sm">
      <div className="flex justify-center">
        <div className="w-full max-w-7xl px-4">
          <div className="flex items-center justify-between h-16 relative">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2 z-10">
              <Image 
                src="/logo.png"
                alt="Deber Ventilation - Professionelle ventilationsløsninger siden 1976" 
                width={300}
                height={100}
                className="w-auto h-36"
                priority
              />
            </Link>

            {/* Desktop Navigation - Centered */}
            <div className="hidden md:flex items-center space-x-1 absolute left-1/2 -translate-x-1/2">
              <NavItems items={navigationItems} pathname={pathname} />
            </div>

            {/* Contact Info */}
            <div className="hidden md:flex items-center space-x-4 z-10">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>+45 75 95 44 22</span>
              </div>
            </div>

            {/* Mobile menu - only render on client to avoid hydration mismatch */}
            <div className="md:hidden z-10">
              {isClient ? (
                <MobileMenu items={navigationItems} pathname={pathname} />
              ) : (
                <Button variant="ghost" size="sm" disabled>
                  <Menu className="h-5 w-5" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
