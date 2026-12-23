import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import ThemeToggle from "./ThemeToggle";

function Header() {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems: { path: string; label: string; accent?: "eth" }[] = [
    { path: "/eth", label: "ETH Zurich", accent: "eth" },
    { path: "/research", label: "Research" },
    { path: "/publications", label: "Publications" },
    { path: "/teaching", label: "Teaching" },
    { path: "/blog", label: "Blog" },
    { path: "/profile", label: "About" },
    { path: "/join", label: "Join" },
    { path: "/contact", label: "Contact" },
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  // GitHub Pages also serves every page at its folder URL (/research/).
  const pathname = location.pathname.replace(/(.)\/+$/, "$1");
  const isItemActive = (path: string) =>
    pathname === path || (path === "/eth" && pathname === "/sabbatical");

  return (
    <header className="bg-surface shadow-sm border-b border-gray-200" role="banner">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-6">
          {/* Branding, affiliation, and current sabbatical */}
          <div className="flex items-center space-x-3">
            <Link to="/" className="flex-shrink-0" onClick={closeMobileMenu} aria-label="Home - Prof. Vijay Janapa Reddi">
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-gray-200">
                <img 
                  src="/images/profile-256.webp"
                  width={256}
                  height={320}
                  alt="Prof. Vijay Janapa Reddi"
                  className="w-full h-full object-cover"
                />
              </div>
            </Link>
            <div>
              <Link to="/" className="block" onClick={closeMobileMenu}>
                <div className="text-gray-900 font-semibold">Prof. Vijay Janapa Reddi</div>
                <div className="text-gray-600 text-sm">Gordon McKay Professor</div>
                {/* The full school name wraps in the header column; the About page and footer carry it. */}
                <div className="text-gray-500 text-xs">Harvard SEAS</div>
              </Link>
              <Link
                to="/eth"
                onClick={closeMobileMenu}
                className="inline-flex items-center mt-1 px-2 py-0.5 rounded-full text-[11px] font-medium bg-eth/10 text-eth hover:bg-eth/20 transition-colors whitespace-nowrap"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-eth mr-1.5" aria-hidden="true"></span>
                On sabbatical at ETH Zurich
              </Link>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-2 xl:gap-4">
            <nav className="flex lg:space-x-4 xl:space-x-6" role="navigation" aria-label="Main navigation">
              {navItems.map((item) => {
                const isActive = isItemActive(item.path);
                const isEth = item.accent === "eth";
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`px-2 xl:px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-200 ${
                      isActive
                        ? isEth
                          ? "text-eth border-b-2 border-eth"
                          : "text-crimson border-b-2 border-crimson"
                        : isEth
                          ? "text-eth hover:text-eth-dark"
                          : "text-gray-700 hover:text-crimson"
                    }`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <ThemeToggle />
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center gap-1">
            <ThemeToggle />
            <button 
              className="text-gray-700 hover:text-crimson focus:outline-none"
              onClick={toggleMobileMenu}
              aria-label="Toggle mobile menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden">
            <nav className="px-2 pt-2 pb-3 space-y-1 bg-surface border-t border-gray-200" role="navigation" aria-label="Mobile navigation">
              {navItems.map((item) => {
                const isActive = isItemActive(item.path);
                const isEth = item.accent === "eth";
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`block px-3 py-2 text-base font-medium transition-colors duration-200 ${
                      isActive
                        ? isEth
                          ? "text-eth bg-eth-50"
                          : "text-crimson bg-gray-50"
                        : isEth
                          ? "text-eth hover:bg-eth-50"
                          : "text-gray-700 hover:text-crimson hover:bg-gray-50"
                    }`}
                    onClick={closeMobileMenu}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;