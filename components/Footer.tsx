import React from 'react';

const CalicoLogo = () => (
  <svg width="60" height="60" viewBox="0 0 100 100" className="text-black">
    <rect width="100" height="100" fill="currentColor"/>
  </svg>
);

const AudoLogo = () => (
  <svg viewBox="0 0 200 40" className="h-6 w-auto text-black fill-current">
    <text x="0" y="30" fontFamily="serif" fontSize="40" fontWeight="bold">Audo</text>
  </svg>
);

const FarrowBallLogo = () => (
  <div className="w-16 h-16 rounded-full border-2 border-black flex items-center justify-center">
    <span className="font-bold text-black text-2xl">FB</span>
  </div>
);

const PiauleLogo = () => (
    <svg viewBox="0 0 200 40" className="h-5 w-auto text-black fill-current">
        <text x="0" y="30" fontFamily="serif" fontSize="40" fontWeight="bold">PIAULE</text>
    </svg>
);

const MakersGuildLogo = () => (
    <div className="w-16 h-16 rounded-full border-2 border-black flex items-center justify-center">
        <span className="font-bold text-black text-xl">M</span>
    </div>
);


const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-zinc-200 px-4 lg:px-16 py-16">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-12 text-center mb-16">
        <div className="flex flex-col items-center justify-between space-y-3">
          <CalicoLogo />
          <p className="text-xs text-zinc-600">Exceptionally Crafted Bespoke Wallpapers</p>
        </div>
        <div className="flex flex-col items-center justify-between space-y-3">
          <AudoLogo />
          <p className="text-xs text-zinc-600">A Sense of Community</p>
        </div>
        <div className="flex flex-col items-center justify-between space-y-3">
          <FarrowBallLogo />
          <p className="text-xs text-zinc-600">Handcrafted Paint & Wallpaper</p>
        </div>
        <div className="flex flex-col items-center justify-between space-y-3">
          <PiauleLogo />
          <p className="text-xs text-zinc-600">Landscape Hotel in Catskill, NY</p>
        </div>
        <div className="flex flex-col items-center justify-between space-y-3">
          <MakersGuildLogo />
          <p className="text-xs text-zinc-600">Interior Design Details</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 text-sm mb-16">
        <div className="space-y-3">
          <h4 className="font-bold mb-4">Stories</h4>
          <a href="#" className="block text-zinc-600 hover:text-black">Architecture</a>
          <a href="#" className="block text-zinc-600 hover:text-black">Interiors</a>
          <a href="#" className="block text-zinc-600 hover:text-black">Furniture</a>
          <a href="#" className="block text-zinc-600 hover:text-black">Lighting</a>
          <a href="#" className="block text-zinc-600 hover:text-black">Objects</a>
          <a href="#" className="block text-zinc-600 hover:text-black">Travel</a>
        </div>
        <div className="space-y-3">
          <h4 className="font-bold mb-4">Store</h4>
          <a href="#" className="block text-zinc-600 hover:text-black">Seating</a>
          <a href="#" className="block text-zinc-600 hover:text-black">Tables</a>
          <a href="#" className="block text-zinc-600 hover:text-black">Lighting</a>
          <a href="#" className="block text-zinc-600 hover:text-black">Storage</a>
          <a href="#" className="block text-zinc-600 hover:text-black">Outdoor</a>
          <a href="#" className="block text-zinc-600 hover:text-black">Accessories</a>
        </div>
        <div className="space-y-3">
          <h4 className="font-bold mb-4">About</h4>
          <a href="#" className="block text-zinc-600 hover:text-black">Contact Us</a>
          <a href="#" className="block text-zinc-600 hover:text-black">Submit</a>
          <a href="#" className="block text-zinc-600 hover:text-black">FAQ</a>
          <a href="#" className="block text-zinc-600 hover:text-black">Privacy</a>
          <a href="#" className="block text-zinc-600 hover:text-black">Terms & Conditions</a>
          <a href="#" className="block text-zinc-600 hover:text-black">Trade Program</a>
        </div>
        <div className="space-y-3">
          <h4 className="font-bold mb-4">Connect</h4>
          <a href="#" className="block text-zinc-600 hover:text-black">Pinterest</a>
          <a href="#" className="block text-zinc-600 hover:text-black">Instagram</a>
          <a href="#" className="block text-zinc-600 hover:text-black">Facebook</a>
          <a href="#" className="block text-zinc-600 hover:text-black">Tumblr</a>
          <a href="#" className="block text-zinc-600 hover:text-black">LinkedIn</a>
          <a href="#" className="block text-zinc-600 hover:text-black">TikTok</a>
        </div>
        <div className="col-span-2 md:col-span-4 lg:col-span-2 space-y-3">
          <h4 className="font-bold mb-4">Newsletter</h4>
          <div className="flex border-b border-zinc-400">
            <input type="email" placeholder="Email Address" className="w-full bg-transparent py-2 focus:outline-none placeholder-zinc-400"/>
            <button className="text-zinc-600 hover:text-black">Send</button>
          </div>
        </div>
      </div>
      <div className="text-center text-xs text-zinc-400">
        © 2025 MAONO ARCHITECTS LLC. ALL RIGHTS RESERVED
      </div>
    </footer>
  );
};

export default Footer;
