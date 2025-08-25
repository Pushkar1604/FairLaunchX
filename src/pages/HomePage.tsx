// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';
// import { useAuction } from '../context/AuctionContext';
// import { Clock, Users, TrendingUp, Shield, Zap, ChevronRight, Filter } from 'lucide-react';

// const HomePage = () => {
//   const { auctions } = useAuction();
//   const [filter, setFilter] = useState('all');
//   const [category, setCategory] = useState('all');

//   const filteredAuctions = auctions.filter(auction => {
//     if (filter !== 'all' && auction.status !== filter) return false;
//     if (category !== 'all' && auction.category !== category) return false;
//     return true;
//   });

//   const formatTimeRemaining = (endTime: Date) => {
//     const now = new Date();
//     const diff = endTime.getTime() - now.getTime();
    
//     if (diff <= 0) return 'Ended';
    
//     const days = Math.floor(diff / (1000 * 60 * 60 * 24));
//     const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
//     const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
//     if (days > 0) return `${days}d ${hours}h`;
//     return `${hours}h ${minutes}m`;
//   };

//   const getStatusColor = (status: string) => {
//     switch (status) {
//       case 'active': return 'text-green-400 bg-green-400/10 border-green-400/30';
//       case 'upcoming': return 'text-blue-400 bg-blue-400/10 border-blue-400/30';
//       case 'successful': return 'text-purple-400 bg-purple-400/10 border-purple-400/30';
//       default: return 'text-slate-400 bg-slate-400/10 border-slate-400/30';
//     }
//   };

//   const stats = [
//     { label: 'Total Raised', value: '$2.8M', icon: TrendingUp, color: 'text-green-400' },
//     { label: 'Active Auctions', value: auctions.filter(a => a.status === 'active').length.toString(), icon: Zap, color: 'text-blue-400' },
//     { label: 'Bot Resistance', value: '98.5%', icon: Shield, color: 'text-purple-400' },
//   ];

//   return (
//     <div className="min-h-screen">
//       {/* Hero Section */}
//       <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
//         <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-blue-600/20 backdrop-blur-3xl"></div>
//         <div className="relative max-w-7xl mx-auto text-center">
//           <h1 className="text-5xl md:text-7xl font-bold mb-6">
//             <span className="bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent">
//               Fair Token Launches
//             </span>
//           </h1>
//           <p className="text-xl text-slate-300 mb-8 max-w-3xl mx-auto leading-relaxed">
//             Bot-resistant auctions with instant liquidity. Experience true price discovery 
//             through batch auctions where everyone pays the same fair price. The best Auction Platform to ever made.
//           </p>
//           <div className="flex flex-col sm:flex-row gap-4 justify-center">
//             <Link to="/launch" className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold rounded-xl transition-all duration-200 transform hover:scale-105">
//               Launch Your Project
//               <ChevronRight className="ml-2 w-5 h-5" />
//             </Link>
//             <button className="inline-flex items-center px-8 py-4 border border-slate-600 hover:border-slate-500 text-slate-300 hover:text-white font-semibold rounded-xl transition-all duration-200">
//               View Documentation
//             </button>
//           </div>
//         </div>
//       </section>

//       {/* Stats Section */}
//       <section className="py-12 px-4 sm:px-6 lg:px-8 border-y border-slate-700/50">
//         <div className="max-w-7xl mx-auto">
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             {stats.map((stat, index) => {
//               const Icon = stat.icon;
//               return (
//                 <div key={index} className="text-center group">
//                   <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-800/50 rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-200">
//                     <Icon className={`w-8 h-8 ${stat.color}`} />
//                   </div>
//                   <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
//                   <div className="text-slate-400">{stat.label}</div>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* Auctions Section */}
//       <section className="py-16 px-4 sm:px-6 lg:px-8">
//         <div className="max-w-7xl mx-auto">
//           <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
//             <div>
//               <h2 className="text-3xl font-bold text-white mb-2">Live Auctions</h2>
//               <p className="text-slate-400">Discover and participate in fair token launches</p>
//             </div>
            
//             {/* Filters */}
//             <div className="flex flex-col sm:flex-row gap-4 mt-4 sm:mt-0">
//               <select 
//                 value={filter} 
//                 onChange={(e) => setFilter(e.target.value)}
//                 className="bg-slate-800 border border-slate-600 text-white px-4 py-2 rounded-lg focus:outline-none focus:border-purple-500"
//               >
//                 <option value="all">All Status</option>
//                 <option value="active">Active</option>
//                 <option value="upcoming">Upcoming</option>
//                 <option value="successful">Successful</option>
//               </select>
//               <select 
//                 value={category} 
//                 onChange={(e) => setCategory(e.target.value)}
//                 className="bg-slate-800 border border-slate-600 text-white px-4 py-2 rounded-lg focus:outline-none focus:border-purple-500"
//               >
//                 <option value="all">All Categories</option>
//                 <option value="DeFi">DeFi</option>
//                 <option value="Gaming">Gaming</option>
//                 <option value="Sustainability">Sustainability</option>
//               </select>
//             </div>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {filteredAuctions.map((auction) => (
//               <Link 
//                 key={auction.id} 
//                 to={`/auction/${auction.id}`}
//                 className="group block"
//               >
//                 <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 hover:border-purple-500/50 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-2xl group-hover:shadow-purple-500/10">
//                   {/* Header */}
//                   <div className="flex items-center justify-between mb-4">
//                     <div className="flex items-center space-x-3">
//                       <img 
//                         src={auction.logo} 
//                         alt={auction.projectName}
//                         className="w-12 h-12 rounded-xl object-cover"
//                       />
//                       <div>
//                         <h3 className="text-lg font-semibold text-white group-hover:text-purple-400 transition-colors">
//                           {auction.projectName}
//                         </h3>
//                         <p className="text-sm text-slate-400">{auction.tokenSymbol}</p>
//                       </div>
//                     </div>
//                     <span className={`px-3 py-1 text-xs font-medium rounded-full border ${getStatusColor(auction.status)}`}>
//                       {auction.status.charAt(0).toUpperCase() + auction.status.slice(1)}
//                     </span>
//                   </div>

//                   {/* Description */}
//                   <p className="text-slate-300 text-sm mb-4 line-clamp-2">
//                     {auction.description}
//                   </p>

//                   {/* Stats */}
//                   <div className="grid grid-cols-2 gap-4 mb-4">
//                     <div>
//                       <p className="text-xs text-slate-500 mb-1">Current Price</p>
//                       <p className="text-lg font-semibold text-green-400">${auction.currentPrice}</p>
//                     </div>
//                     <div>
//                       <p className="text-xs text-slate-500 mb-1">Bot Resistance</p>
//                       <p className="text-lg font-semibold text-purple-400">{auction.botResistanceScore}%</p>
//                     </div>
//                   </div>

//                   {/* Footer */}
//                   <div className="flex items-center justify-between pt-4 border-t border-slate-700/50">
//                     <div className="flex items-center space-x-4 text-sm text-slate-400">
//                       <div className="flex items-center space-x-1">
//                         <Users className="w-4 h-4" />
//                         <span>{auction.participants}</span>
//                       </div>
//                       <div className="flex items-center space-x-1">
//                         <Clock className="w-4 h-4" />
//                         <span>{formatTimeRemaining(auction.endTime)}</span>
//                       </div>
//                     </div>
//                     <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-purple-400 transition-colors" />
//                   </div>
//                 </div>
//               </Link>
//             ))}
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default HomePage;

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuction } from '../context/AuctionContext';
import { Clock, Users, TrendingUp, Shield, Zap, ChevronRight, Filter } from 'lucide-react';

const HomePage = () => {
  const { auctions } = useAuction();
  const [filter, setFilter] = useState('all');
  const [category, setCategory] = useState('all');

  const filteredAuctions = auctions.filter(auction => {
    if (filter !== 'all' && auction.status !== filter) return false;
    if (category !== 'all' && auction.category !== category) return false;
    return true;
  });

  const formatTimeRemaining = (endTime: Date) => {
    const now = new Date();
    const diff = endTime.getTime() - now.getTime();
    
    if (diff <= 0) return 'Ended';
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    if (days > 0) return `${days}d ${hours}h`;
    return `${hours}h ${minutes}m`;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/30';
      case 'upcoming': return 'text-blue-400 bg-blue-400/10 border-blue-400/30';
      case 'successful': return 'text-gold-500 bg-gold-500/10 border-gold-500/30';
      default: return 'text-slate-400 bg-slate-400/10 border-slate-400/30';
    }
  };

  const stats = [
    { label: 'Total Raised', value: '$2.8M', icon: TrendingUp, color: 'text-emerald-400' },
    { label: 'Active Auctions', value: auctions.filter(a => a.status === 'active').length.toString(), icon: Zap, color: 'text-blue-400' },
    { label: 'Bot Resistance', value: '98.5%', icon: Shield, color: 'text-gold-500' },
  ];

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-br from-slate-900 to-teal-900/30">
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10 mix-blend-soft-light"></div>
        <div className="relative max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white via-teal-200 to-gold-300 bg-clip-text text-transparent">
              Fair Token Launches
            </span>
          </h1>
          <p className="text-xl text-slate-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Bot-resistant auctions with instant liquidity. Experience true price discovery 
            through batch auctions where everyone pays the same fair price.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/launch" 
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-500 hover:to-teal-600 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg hover:shadow-teal-500/20"
            >
              Launch Your Project
              <ChevronRight className="ml-2 w-5 h-5" />
            </Link>
            <button className="inline-flex items-center px-8 py-4 border border-teal-600/50 hover:border-teal-500 text-teal-300 hover:text-white font-semibold rounded-xl transition-all duration-200 hover:bg-teal-900/20">
              View Documentation
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-slate-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center group">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-800/70 rounded-2xl mb-4 group-hover:bg-teal-900/30 transition-all duration-300">
                    <Icon className={`w-8 h-8 ${stat.color}`} />
                  </div>
                  <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
                  <div className="text-slate-400 group-hover:text-teal-300 transition-colors">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Auctions Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">Live Auctions</h2>
              <p className="text-slate-400">Discover and participate in fair token launches</p>
            </div>
            
            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4 mt-4 sm:mt-0">
              <select 
                value={filter} 
                onChange={(e) => setFilter(e.target.value)}
                className="bg-slate-800 border border-slate-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500/30"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="upcoming">Upcoming</option>
                <option value="successful">Successful</option>
              </select>
              <select 
                value={category} 
                onChange={(e) => setCategory(e.target.value)}
                className="bg-slate-800 border border-slate-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500/30"
              >
                <option value="all">All Categories</option>
                <option value="DeFi">DeFi</option>
                <option value="Gaming">Gaming</option>
                <option value="Sustainability">Sustainability</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAuctions.map((auction) => (
              <Link 
                key={auction.id} 
                to={`/auction/${auction.id}`}
                className="group block"
              >
                <div className="bg-slate-800/70 backdrop-blur-sm border border-slate-700/70 rounded-2xl p-6 hover:border-teal-500/50 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl group-hover:shadow-teal-500/10">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <img 
                        src={auction.logo} 
                        alt={auction.projectName}
                        className="w-12 h-12 rounded-xl object-cover border border-slate-700/50"
                      />
                      <div>
                        <h3 className="text-lg font-semibold text-white group-hover:text-teal-400 transition-colors">
                          {auction.projectName}
                        </h3>
                        <p className="text-sm text-slate-400">{auction.tokenSymbol}</p>
                      </div>
                    </div>
                    <span className={`px-3 py-1 text-xs font-medium rounded-full border ${getStatusColor(auction.status)}`}>
                      {auction.status.charAt(0).toUpperCase() + auction.status.slice(1)}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-slate-300 text-sm mb-4 line-clamp-2">
                    {auction.description}
                  </p>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-xs text-slate-500 mb-1">Current Price</p>
                      <p className="text-lg font-semibold text-emerald-400">${auction.currentPrice}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 mb-1">Bot Resistance</p>
                      <p className="text-lg font-semibold text-gold-500">{auction.botResistanceScore}%</p>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-slate-700/50">
                    <div className="flex items-center space-x-4 text-sm text-slate-400">
                      <div className="flex items-center space-x-1">
                        <Users className="w-4 h-4" />
                        <span>{auction.participants}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{formatTimeRemaining(auction.endTime)}</span>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-teal-400 transition-colors" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;