"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useCallback } from "react";
import { headerData } from "./Navigation/menuData";
import Logo from "./Logo";
import HeaderLink from "./Navigation/HeaderLink";
import MobileHeaderLink from "./Navigation/MobileHeaderLink";
import Signin from "@/app/components/Auth/SignIn";
import SignUp from "@/app/components/Auth/SignUp";
import { Icon } from "@iconify/react";
import { signOut, useSession } from 'next-auth/react'
import Image from "next/image";

const Header: React.FC = () => {
  const { data: session } = useSession();
  const pathUrl = usePathname();
  const [navbarOpen, setNavbarOpen] = useState(false);
  const [user, setUser] = useState<{ user: any } | null>(null);
  const [sticky, setSticky] = useState(false);
  const [isSignInOpen, setIsSignInOpen] = useState(false);
  const [isSignUpOpen, setIsSignUpOpen] = useState(false);
  const pathname = usePathname();
  const navbarRef = useRef<HTMLDivElement>(null);
  const signInRef = useRef<HTMLDivElement>(null);
  const signUpRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  const handleScroll = useCallback(() => {
    setSticky(window.scrollY >= 80);
  }, []);

  const handleClickOutside = useCallback((event: MouseEvent) => {
    if (
      signInRef.current &&
      !signInRef.current.contains(event.target as Node)
    ) {
      setIsSignInOpen(false);
    }
    if (
      signUpRef.current &&
      !signUpRef.current.contains(event.target as Node)
    ) {
      setIsSignUpOpen(false);
    }
    if (
      mobileMenuRef.current &&
      !mobileMenuRef.current.contains(event.target as Node) &&
      navbarOpen
    ) {
      setNavbarOpen(false);
    }
  }, [navbarOpen]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [pathname, handleScroll]);

  const handleSignOut = () => {
    localStorage.removeItem("user");
    signOut();
    setUser(null);
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [navbarOpen, isSignInOpen, isSignUpOpen, handleScroll, handleClickOutside]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (navbarOpen || isSignInOpen || isSignUpOpen) {
      // Save current scroll position
      const scrollY = window.scrollY;
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.left = '0';
      document.body.style.right = '0';
      document.body.style.overflow = 'hidden';
    } else {
      // Restore scroll position
      const scrollY = document.body.style.top;
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.left = '';
      document.body.style.right = '';
      document.body.style.overflow = '';
      if (scrollY) {
        window.scrollTo(0, parseInt(scrollY || '0') * -1);
      }
    }
    
    return () => {
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.left = '';
      document.body.style.right = '';
      document.body.style.overflow = '';
    };
  }, [navbarOpen, isSignInOpen, isSignUpOpen]);

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        sticky 
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100" 
          : "bg-transparent border-b border-dashed border-black/10"
      }`}
      role="banner"
    >
      <div className="container mx-auto px-4 lg:px-6">
        <div
          className={`flex items-center justify-between transition-all duration-300 ${
            sticky ? "h-16 lg:h-18" : "h-20 lg:h-24"
          }`}
        >
          {/* Logo */}
          <div className="flex-shrink-0">
            <Logo />
          </div>

          {/* Desktop Navigation */}
          <nav 
            className="hidden xl:flex items-center justify-center flex-1 px-8"
            role="navigation"
            aria-label="Main navigation"
          >
            <ul className="flex items-center gap-8" role="menubar">
              {headerData.map((item, index) => (
                <HeaderLink key={index} item={item} />
              ))}
            </ul>
          </nav>

          {/* Right Section - Actions */}
          <div className="flex items-center gap-3">
            {/* User Section */}
            {user?.user || session?.user ? (
              <div className="flex items-center gap-3">
                <div className="relative group">
                  <Image
                    src="/images/profile.png"
                    alt="User profile"
                    width={36}
                    height={36}
                    quality={100}
                    className="rounded-full cursor-pointer ring-2 ring-transparent hover:ring-primary/30 transition-all duration-200"
                  />
                  <div className="absolute invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-all duration-200 bg-gray-900 text-white text-xs font-medium py-1.5 px-3 rounded-lg shadow-lg top-full left-1/2 -translate-x-1/2 mt-2 whitespace-nowrap">
                    {user?.user || session?.user?.name}
                    <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-gray-900 rotate-45"></div>
                  </div>
                </div>
                  <button
                    onClick={() => handleSignOut()}
                    className="hidden lg:inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm select-none transition-colors duration-300 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-primary bg-primary text-white hover:bg-white hover:text-primary font-medium h-10 px-4 text-sm"
                  >
                  <Icon icon="solar:logout-2-outline" className="w-4 h-4" />
                  Sign Out
                </button>
              </div>
            ) : (
              <>
                {isSignInOpen && (
                  <div
                    ref={signInRef}
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50"
                  >
                    <div className="relative mx-auto w-full max-w-md overflow-hidden rounded-2xl bg-white px-8 py-10 shadow-2xl">
                      <button
                        onClick={() => setIsSignInOpen(false)}
                        className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors duration-200"
                        aria-label="Close Sign In Modal"
                      >
                        <Icon icon="solar:close-circle-linear" className="w-6 h-6" />
                      </button>
                      <Signin />
                    </div>
                  </div>
                )}

                {/* Contact Button */}
                <Link
                  href="/contact"
                  className="group hidden xl:inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-sm select-none transition-all duration-300 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 border border-black bg-black text-white hover:bg-white hover:text-black font-medium h-10 pl-4 pr-1.5 text-sm"
                >
                  Contact Us
                  <span className="bg-white group-hover:bg-black rounded-sm p-1.5 flex items-center justify-center transition-colors duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#df0a0a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </span>
                </Link>

                {isSignUpOpen && (
                  <div
                    ref={signUpRef}
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50"
                  >
                    <div className="relative mx-auto w-full max-w-md overflow-hidden rounded-2xl bg-white px-8 py-10 shadow-2xl">
                      <button
                        onClick={() => setIsSignUpOpen(false)}
                        className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors duration-200"
                        aria-label="Close Sign Up Modal"
                      >
                        <Icon icon="solar:close-circle-linear" className="w-6 h-6" />
                      </button>
                      <SignUp />
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setNavbarOpen(!navbarOpen)}
              className="xl:hidden flex flex-col items-center justify-center w-10 h-10 rounded-lg hover:bg-gray-100 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
              aria-label={navbarOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={navbarOpen}
              aria-controls="mobile-menu"
            >
              <span className={`block w-5 h-0.5 bg-gray-700 transition-all duration-300 ${navbarOpen ? 'rotate-45 translate-y-1.5' : ''}`} aria-hidden="true"></span>
              <span className={`block w-5 h-0.5 bg-gray-700 my-1 transition-all duration-300 ${navbarOpen ? 'opacity-0' : ''}`} aria-hidden="true"></span>
              <span className={`block w-5 h-0.5 bg-gray-700 transition-all duration-300 ${navbarOpen ? '-rotate-45 -translate-y-1.5' : ''}`} aria-hidden="true"></span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div 
        className={`xl:hidden fixed inset-0 top-0 left-0 right-0 bottom-0 bg-black/50 backdrop-blur-sm z-[9998] transition-opacity duration-300 ${
          navbarOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}
        onClick={() => setNavbarOpen(false)}
        style={{ touchAction: 'none' }}
      />

      {/* Mobile Menu Drawer */}
      <div
        ref={mobileMenuRef}
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
        className={`xl:hidden fixed top-0 right-0 bottom-0 h-screen w-full max-w-sm bg-white shadow-2xl transform transition-transform duration-300 ease-out z-[9999] ${
          navbarOpen ? "translate-x-0" : "translate-x-full"
        }`}
        style={{ 
          overscrollBehavior: 'contain',
          WebkitOverflowScrolling: 'touch'
        }}
      >
        {/* Mobile Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-100">
          <Logo />
          <button
            onClick={() => setNavbarOpen(false)}
            className="w-10 h-10 flex items-center justify-center rounded-lg text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            aria-label="Close navigation menu"
          >
            <Icon icon="solar:close-circle-linear" className="w-6 h-6" aria-hidden="true" />
          </button>
        </div>

        {/* Mobile Navigation */}
        <nav 
          className="flex flex-col p-4 overflow-y-auto flex-1"
          role="navigation"
          aria-label="Mobile navigation"
          style={{ 
            maxHeight: 'calc(100vh - 160px)',
            overscrollBehavior: 'contain'
          }}
        >
          {headerData.map((item, index) => (
            <MobileHeaderLink key={index} item={item} onClose={() => setNavbarOpen(false)} />
          ))}
        </nav>

        {/* Mobile Actions */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-100 bg-white">
          <Link
            href="/contact"
            className="w-full inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-sm select-none transition-all duration-300 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 border border-black bg-black text-white hover:bg-white hover:text-black font-medium h-12 pl-5 pr-2 text-sm"
            onClick={() => setNavbarOpen(false)}
          >
            Contact Us
            <span className="bg-white group-hover:bg-black rounded-sm p-1.5 flex items-center justify-center transition-colors duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#df0a0a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
