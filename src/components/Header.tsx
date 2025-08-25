// import React, { useState } from 'react';
// import { Link, useLocation } from 'react-router-dom';
// import { Zap, Menu, X, Wallet, BarChart3, Rocket, User } from 'lucide-react';
// import WalletButton from './WalletButton';

// const Header = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const location = useLocation();

//   const navigation = [
//     { name: 'Auctions', href: '/', icon: Zap },
//     { name: 'Launch', href: '/launch', icon: Rocket },
//     { name: 'Analytics', href: '/analytics', icon: BarChart3 },
//     { name: 'Portfolio', href: '/portfolio', icon: User },
//   ];

//   const isActive = (path: string) => location.pathname === path;

//   return (
//     <header className="bg-slate-900/50 backdrop-blur-md border-b border-slate-700/50 sticky top-0 z-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center h-16">
//           {/* Logo */}
//           <Link to="/" className="flex items-center space-x-2 group">
//             <div className="p-2 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg group-hover:scale-105 transition-transform">
//               <Zap className="w-6 h-6 text-white" />
//             </div>
//             <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
//               FairLaunchX
//             </span>
//           </Link>

//           {/* Desktop Navigation */}
//           <nav className="hidden md:flex space-x-8">
//             {navigation.map((item) => {
//               const Icon = item.icon;
//               return (
//                 <Link
//                   key={item.name}
//                   to={item.href}
//                   className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
//                     isActive(item.href)
//                       ? 'bg-purple-600/20 text-purple-400 border border-purple-500/30'
//                       : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
//                   }`}
//                 >
//                   <Icon className="w-4 h-4" />
//                   <span>{item.name}</span>
//                 </Link>
//               );
//             })}
//           </nav>

//           {/* Connect Wallet Button */}
//           <div className="hidden md:flex items-center space-x-4">
//             <WalletButton />
//           </div>

//           {/* Mobile menu button */}
//           <button
//             onClick={() => setIsMenuOpen(!isMenuOpen)}
//             className="md:hidden p-2 text-slate-300 hover:text-white transition-colors"
//           >
//             {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
//           </button>
//         </div>

//         {/* Mobile Navigation */}
//         {isMenuOpen && (
//           <div className="md:hidden py-4 border-t border-slate-700/50">
//             <div className="flex flex-col space-y-2">
//               {navigation.map((item) => {
//                 const Icon = item.icon;
//                 return (
//                   <Link
//                     key={item.name}
//                     to={item.href}
//                     onClick={() => setIsMenuOpen(false)}
//                     className={`flex items-center space-x-3 px-3 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
//                       isActive(item.href)
//                         ? 'bg-purple-600/20 text-purple-400 border border-purple-500/30'
//                         : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
//                     }`}
//                   >
//                     <Icon className="w-5 h-5" />
//                     <span>{item.name}</span>
//                   </Link>
//                 );
//               })}
//               <div className="mt-4">
//                 <WalletButton />
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </header>
//   );
// };

// export default Header;


import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Zap, Menu, X, Wallet, BarChart3, Rocket, User } from 'lucide-react';
import WalletButton from './WalletButton';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  // Color scheme
  const COLORS = {
    primary: 'bg-[#2930d7]',      // Deep blue
    accent: 'bg-[#be0e66]',       // Vibrant pink
    background: 'bg-[#0a0a1a]',   // Dark navy
    textPrimary: 'text-[#e0e0ff]',
    textSecondary: 'text-[#a0a0d0]',
    border: 'border-[#2930d7]/30',
  };

  const navigation = [
    { name: 'Auctions', href: '/', icon: Zap },
    { name: 'Launch', href: '/launch', icon: Rocket },
    { name: 'Analytics', href: '/analytics', icon: BarChart3 },
    { name: 'Portfolio', href: '/portfolio', icon: User },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className={`${COLORS.background}/50 backdrop-blur-md border-b ${COLORS.border} sticky top-0 z-50`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className={`p-2 bg-gradient-to-r from-[#2930d7] to-[#be0e66] rounded-lg group-hover:scale-105 transition-transform`}>
              <Zap className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-[#2930d7] to-[#be0e66] bg-clip-text text-transparent">
              FairLaunchX
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive(item.href)
                      ? `${COLORS.primary}/20 text-[#be0e66] border ${COLORS.border}`
                      : `${COLORS.textSecondary} hover:text-white hover:${COLORS.primary}/20`
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Connect Wallet Button */}
          <div className="hidden md:flex items-center space-x-4">
            <WalletButton />
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-[#a0a0d0] hover:text-white transition-colors"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className={`md:hidden py-4 border-t ${COLORS.border}`}>
            <div className="flex flex-col space-y-2">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`flex items-center space-x-3 px-3 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isActive(item.href)
                        ? `${COLORS.primary}/20 text-[#be0e66] border ${COLORS.border}`
                        : `${COLORS.textSecondary} hover:text-white hover:${COLORS.primary}/20`
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
              <div className="mt-4">
                <WalletButton />
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;