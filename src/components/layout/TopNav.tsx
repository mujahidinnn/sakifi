import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X, Sun, Moon, FilePenLine } from "lucide-react";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { SakifiLogo } from "@/components/SakifiLogo";
import { useTheme } from "@/components/ThemeProvider";

const NAV_LINKS = [
  { label: "Utama", href: "/" },
  { label: "Artikel & Edukasi", href: "/articles" },
  { label: "Panduan Transaksi", href: "/transactions" },
  { label: "Kalkulator Syariah", href: "/calculators" },
  { label: "Pusat Dokumen", href: "/contracts" },
];

export function TopNav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-300",
          scrolled
            ? "bg-card/95 backdrop-blur-md shadow-sm border-b border-border"
            : "bg-card/90 backdrop-blur-sm border-b border-border",
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center h-14 gap-6">
          <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
            <SakifiLogo className="w-24" />
          </Link>

          <nav className="hidden md:flex items-center gap-1 flex-1">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.href}
                to={link.href}
                end={link.href === "/"}
                className={({ isActive }) =>
                  cn(
                    "px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-150",
                    isActive
                      ? "text-primary bg-primary/8"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted",
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <Link
              to="/contracts"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors shadow-sm"
            >
              <FilePenLine size={14} />
              Buat Kontrak
            </Link>

            <button
              onClick={toggleTheme}
              aria-label={
                theme === "dark"
                  ? "Beralih ke mode terang"
                  : "Beralih ke mode gelap"
              }
              className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
            >
              {theme === "dark" ? (
                <Sun className="w-4.5 h-4.5" />
              ) : (
                <Moon className="w-4.5 h-4.5" />
              )}
            </button>

            <button
              className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
              onClick={() => setMobileOpen(true)}
              aria-label="Buka menu"
            >
              <Menu className="w-5 h-5 text-foreground" />
            </button>
          </div>
        </div>
      </header>

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="w-72 p-0">
          <div className="flex items-center gap-3 px-5 h-14 border-b border-border">
            <SakifiLogo className="w-24" />
            <button
              className="ml-auto p-1 rounded hover:bg-muted"
              onClick={() => setMobileOpen(false)}
            >
              <X className="w-4 h-4 text-muted-foreground" />
            </button>
          </div>
          <nav className="p-3 space-y-1">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.href}
                to={link.href}
                end={link.href === "/"}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  cn(
                    "flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-foreground hover:bg-muted",
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
            <div className="pt-2 border-t border-border mt-2">
              <Link
                to="/contracts"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center w-full px-4 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
              >
                Buat Kontrak Baru
              </Link>
            </div>
          </nav>
        </SheetContent>
      </Sheet>
    </>
  );
}
