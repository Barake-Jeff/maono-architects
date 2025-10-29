import React, { useState, useEffect } from 'react';

interface HeaderProps {
  currentPage: string;
  navigateTo: (page: string) => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, navigateTo }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isMenuOpen]);

  const handleNavClick = (page: string) => {
    navigateTo(page);
    setIsMenuOpen(false);
  };

  const NavLink: React.FC<{ page: string; children: React.ReactNode }> = ({ page, children }) => (
    <button
      onClick={() => handleNavClick(page)}
      className={`transition-colors ${currentPage === page ? 'text-zinc-800' : 'text-zinc-500 hover:text-zinc-800'}`}
    >
      {children}
    </button>
  );

  const MobileNavLink: React.FC<{ page: string; children: React.ReactNode; className?: string }> = ({ page, children, className }) => (
    <button onClick={() => handleNavClick(page)} className={className}>
      {children}
    </button>
  );

  const HamburgerIcon = () => (
    <div className="space-y-1.5">
      <span className="block w-6 h-0.5 bg-zinc-800"></span>
      <span className="block w-6 h-0.5 bg-zinc-800"></span>
      <span className="block w-6 h-0.5 bg-zinc-800"></span>
    </div>
  );

  const CloseIcon = () => (
    <div className="w-6 h-6 relative">
      <span className="block w-6 h-0.5 bg-zinc-800 absolute top-1/2 left-0 transform -translate-y-1/2 rotate-45"></span>
      <span className="block w-6 h-0.5 bg-zinc-800 absolute top-1/2 left-0 transform -translate-y-1/2 -rotate-45"></span>
    </div>
  );

  return (
    <>
      <header className="sticky top-0 bg-white/80 backdrop-blur-lg z-20 border-b border-zinc-200">
        <div className="flex items-center justify-between px-4 lg:px-16 py-5">
          <div className="flex items-center space-x-12">
            <button onClick={() => navigateTo('home')} className="text-lg font-bold tracking-widest">
              MAONO
            </button>
            <nav className="hidden md:flex items-center space-x-8 text-sm">
              <NavLink page="home">Projects</NavLink>
              <NavLink page="about">About</NavLink>
              <a href="#" className="text-zinc-500 hover:text-zinc-800 transition-colors">Store</a>
            </nav>
          </div>
          <div className="hidden md:flex items-center space-x-6 text-sm">
            <a href="#" className="hidden sm:block text-zinc-500 hover:text-zinc-800 transition-colors">Submit</a>
            <a href="#" className="hidden sm:block text-zinc-500 hover:text-zinc-800 transition-colors">Sign Up</a>
            <button className="bg-zinc-800 text-white px-6 py-2 hover:bg-zinc-700 transition-colors">
              Search
            </button>
          </div>
          <div className="md:hidden">
            <button 
              onClick={() => setIsMenuOpen(true)}
              aria-label="Open navigation menu"
            >
              <HamburgerIcon />
            </button>
          </div>
        </div>
      </header>

      <div 
        className={`fixed inset-0 bg-white z-50 transform transition-transform duration-300 ease-in-out ${
          isMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-hidden={!isMenuOpen}
      >
        <div className="flex items-center justify-between px-4 py-5 border-b border-zinc-200">
           <button onClick={() => handleNavClick('home')} className="text-lg font-bold tracking-widest">
            MAONO
          </button>
          <button 
            onClick={() => setIsMenuOpen(false)}
            aria-label="Close navigation menu"
          >
            <CloseIcon />
          </button>
        </div>
        
        <nav className="flex flex-col p-8 space-y-8">
          <MobileNavLink page="home" className="text-3xl font-light text-zinc-800">Projects</MobileNavLink>
          <MobileNavLink page="about" className="text-3xl font-light text-zinc-800">About</MobileNavLink>
          <a href="#" className="text-3xl font-light text-zinc-800" onClick={() => setIsMenuOpen(false)}>Store</a>
          <div className="border-t border-zinc-200 pt-8 space-y-8">
             <a href="#" className="block text-xl text-zinc-600" onClick={() => setIsMenuOpen(false)}>Submit</a>
             <a href="#" className="block text-xl text-zinc-600" onClick={() => setIsMenuOpen(false)}>Sign Up</a>
          </div>
        </nav>
      </div>
    </>
  );
};

export default Header;
