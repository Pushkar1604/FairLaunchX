// import React, { useState, useEffect } from 'react';
// import { useParams } from 'react-router-dom';
// import { useAuction } from '../context/AuctionContext';
// import { useWallet } from '../hooks/useWallet';
// import { Clock, Users, TrendingUp, Shield, Target, Zap, AlertTriangle, CheckCircle } from 'lucide-react';

// const AuctionPage = () => {
//   const { id } = useParams<{ id: string }>();
//   const { auctions, placeBid, getUserBids } = useAuction();
//   const { isConnected, address, connectWallet } = useWallet();
//   const [bidAmount, setBidAmount] = useState('');
//   const [bidPrice, setBidPrice] = useState('');
//   const [timeRemaining, setTimeRemaining] = useState('');

//   const auction = auctions.find(a => a.id === id);
//   const userBids = getUserBids(id || '');

//   useEffect(() => {
//     if (!auction) return;

//     const updateTimer = () => {
//       const now = new Date();
//       const diff = auction.endTime.getTime() - now.getTime();
      
//       if (diff <= 0) {
//         setTimeRemaining('Auction Ended');
//         return;
//       }
      
//       const days = Math.floor(diff / (1000 * 60 * 60 * 24));
//       const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
//       const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
//       const seconds = Math.floor((diff % (1000 * 60)) / 1000);
      
//       if (days > 0) {
//         setTimeRemaining(`${days}d ${hours}h ${minutes}m ${seconds}s`);
//       } else {
//         setTimeRemaining(`${hours}h ${minutes}m ${seconds}s`);
//       }
//     };

//     updateTimer();
//     const interval = setInterval(updateTimer, 1000);
//     return () => clearInterval(interval);
//   }, [auction]);

//   if (!auction) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <div className="text-center">
//           <h2 className="text-2xl font-bold text-white mb-4">Auction Not Found</h2>
//           <p className="text-slate-400">The auction you're looking for doesn't exist.</p>
//         </div>
//       </div>
//     );
//   }

//   const handlePlaceBid = (e: React.FormEvent) => {
//     e.preventDefault();
//     if (bidAmount && bidPrice) {
//       placeBid(auction.id, parseFloat(bidAmount), parseFloat(bidPrice));
//       setBidAmount('');
//       setBidPrice('');
//     }
//   };

//   const progressPercentage = (auction.totalBids / auction.maxRaise) * 100;

//   return (
//     <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8 mb-8">
//           <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between">
//             <div className="flex items-center space-x-6 mb-6 lg:mb-0">
//               <img 
//                 src={auction.logo} 
//                 alt={auction.projectName}
//                 className="w-20 h-20 rounded-2xl object-cover"
//               />
//               <div>
//                 <h1 className="text-4xl font-bold text-white mb-2">{auction.projectName}</h1>
//                 <p className="text-xl text-slate-300 mb-2">{auction.tokenSymbol}</p>
//                 <span className="px-4 py-2 bg-gradient-to-r from-purple-600/20 to-blue-600/20 border border-purple-500/30 text-purple-300 rounded-full text-sm font-medium">
//                   {auction.category}
//                 </span>
//               </div>
//             </div>
            
//             <div className="text-right">
//               <div className="text-3xl font-bold text-white mb-2">{timeRemaining}</div>
//               <div className="text-slate-400">Time Remaining</div>
//             </div>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//           {/* Main Content */}
//           <div className="lg:col-span-2 space-y-8">
//             {/* Auction Stats */}
//             <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
//               <h2 className="text-2xl font-bold text-white mb-6">Auction Overview</h2>
              
//               <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
//                 <div className="text-center">
//                   <div className="w-16 h-16 bg-green-500/10 rounded-2xl flex items-center justify-center mx-auto mb-3">
//                     <TrendingUp className="w-8 h-8 text-green-400" />
//                   </div>
//                   <div className="text-2xl font-bold text-white">${auction.currentPrice}</div>
//                   <div className="text-sm text-slate-400">Current Price</div>
//                 </div>
                
//                 <div className="text-center">
//                   <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center mx-auto mb-3">
//                     <Users className="w-8 h-8 text-blue-400" />
//                   </div>
//                   <div className="text-2xl font-bold text-white">{auction.participants}</div>
//                   <div className="text-sm text-slate-400">Participants</div>
//                 </div>
                
//                 <div className="text-center">
//                   <div className="w-16 h-16 bg-purple-500/10 rounded-2xl flex items-center justify-center mx-auto mb-3">
//                     <Shield className="w-8 h-8 text-purple-400" />
//                   </div>
//                   <div className="text-2xl font-bold text-white">{auction.botResistanceScore}%</div>
//                   <div className="text-sm text-slate-400">Bot Resistance</div>
//                 </div>
                
//                 <div className="text-center">
//                   <div className="w-16 h-16 bg-orange-500/10 rounded-2xl flex items-center justify-center mx-auto mb-3">
//                     <Target className="w-8 h-8 text-orange-400" />
//                   </div>
//                   <div className="text-2xl font-bold text-white">{auction.totalTokens.toLocaleString()}</div>
//                   <div className="text-sm text-slate-400">Total Tokens</div>
//                 </div>
//               </div>
//             </div>

//             {/* Progress Bar */}
//             <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
//               <div className="flex justify-between items-center mb-4">
//                 <h3 className="text-xl font-semibold text-white">Funding Progress</h3>
//                 <span className="text-green-400 font-semibold">${auction.totalBids.toLocaleString()}</span>
//               </div>
              
//               <div className="relative w-full bg-slate-700 rounded-full h-4 mb-4">
//                 <div 
//                   className="absolute top-0 left-0 h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full transition-all duration-300"
//                   style={{ width: `${Math.min(progressPercentage, 100)}%` }}
//                 ></div>
//               </div>
              
//               <div className="flex justify-between text-sm text-slate-400">
//                 <span>Min: ${auction.minRaise.toLocaleString()}</span>
//                 <span>{progressPercentage.toFixed(1)}%</span>
//                 <span>Max: ${auction.maxRaise.toLocaleString()}</span>
//               </div>
//             </div>

//             {/* Project Description */}
//             <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
//               <h3 className="text-xl font-semibold text-white mb-4">About the Project</h3>
//               <p className="text-slate-300 leading-relaxed mb-6">{auction.description}</p>
              
//               {/* Features */}
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div className="flex items-center space-x-3 p-4 bg-slate-700/30 rounded-xl">
//                   <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0" />
//                   <span className="text-slate-300">Bot-resistant batch auction</span>
//                 </div>
//                 <div className="flex items-center space-x-3 p-4 bg-slate-700/30 rounded-xl">
//                   <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0" />
//                   <span className="text-slate-300">Instant liquidity post-auction</span>
//                 </div>
//                 <div className="flex items-center space-x-3 p-4 bg-slate-700/30 rounded-xl">
//                   <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0" />
//                   <span className="text-slate-300">Fair price discovery</span>
//                 </div>
//                 <div className="flex items-center space-x-3 p-4 bg-slate-700/30 rounded-xl">
//                   <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0" />
//                   <span className="text-slate-300">Automatic refunds</span>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Sidebar */}
//           <div className="space-y-6">
//             {/* Bid Form */}
//             <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
//               <h3 className="text-xl font-semibold text-white mb-4">Place Bid</h3>
              
//               {auction.status === 'active' ? (
//                 isConnected && address ? (
//                   <form onSubmit={handlePlaceBid} className="space-y-4">
//                     <div>
//                       <label className="block text-sm font-medium text-slate-300 mb-2">
//                         Bid Amount (ARCH)
//                       </label>
//                       <input
//                         type="number"
//                         value={bidAmount}
//                         onChange={(e) => setBidAmount(e.target.value)}
//                         className="w-full bg-slate-700 border border-slate-600 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-purple-500"
//                         placeholder="0.00"
//                         step="0.01"
//                         min="0"
//                       />
//                     </div>
                    
//                     <div>
//                       <label className="block text-sm font-medium text-slate-300 mb-2">
//                         Max Price per Token ($)
//                       </label>
//                       <input
//                         type="number"
//                         value={bidPrice}
//                         onChange={(e) => setBidPrice(e.target.value)}
//                         className="w-full bg-slate-700 border border-slate-600 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-purple-500"
//                         placeholder="0.00"
//                         step="0.01"
//                         min="0"
//                       />
//                     </div>
                    
//                     <button
//                       type="submit"
//                       className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold py-3 rounded-xl transition-all duration-200 transform hover:scale-105"
//                     >
//                       Place Bid
//                     </button>
//                   </form>
//                 ) : (
//                   <div className="text-center py-8">
//                     <Zap className="w-12 h-12 text-purple-400 mx-auto mb-4" />
//                     <p className="text-slate-300 mb-4">Connect your wallet to participate in this auction</p>
//                     <button
//                       onClick={connectWallet}
//                       className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold py-3 rounded-xl transition-all duration-200 transform hover:scale-105"
//                     >
//                       Connect MetaMask
//                     </button>
//                   </div>
//                 )
//               ) : (
//                 <div className="text-center py-8">
//                   <AlertTriangle className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
//                   <p className="text-slate-300">
//                     {auction.status === 'upcoming' ? 'Auction hasn\'t started yet' : 'Auction has ended'}
//                   </p>
//                 </div>
//               )}
//             </div>

//             {/* Your Bids */}
//             {isConnected && userBids.length > 0 && (
//               <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
//                 <h3 className="text-xl font-semibold text-white mb-4">Your Bids</h3>
//                 <div className="space-y-3">
//                   {userBids.map((bid) => (
//                     <div key={bid.id} className="flex justify-between items-center p-3 bg-slate-700/30 rounded-xl">
//                       <div>
//                         <div className="text-white font-medium">{bid.amount} ARCH</div>
//                         <div className="text-sm text-slate-400">@ ${bid.price}/token</div>
//                       </div>
//                       <span className="px-2 py-1 bg-blue-500/20 text-blue-300 text-xs rounded-full">
//                         {bid.status}
//                       </span>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}

//             {/* Auction Mechanics */}
//             <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
//               <h3 className="text-xl font-semibold text-white mb-4">How It Works</h3>
//               <div className="space-y-4 text-sm text-slate-300">
//                 <div className="flex items-start space-x-3">
//                   <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5">1</div>
//                   <p>Submit your bid with maximum price you're willing to pay</p>
//                 </div>
//                 <div className="flex items-start space-x-3">
//                   <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5">2</div>
//                   <p>All bids are collected during the auction period</p>
//                 </div>
//                 <div className="flex items-start space-x-3">
//                   <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5">3</div>
//                   <p>Final price is determined by the lowest winning bid</p>
//                 </div>
//                 <div className="flex items-start space-x-3">
//                   <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5">4</div>
//                   <p>Everyone pays the same price, excess funds refunded</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AuctionPage;


import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useAuction } from '../context/AuctionContext';
import { useWallet } from '../hooks/useWallet';
import { Clock, Users, TrendingUp, Shield, Target, Zap, AlertTriangle, CheckCircle } from 'lucide-react';

const AuctionPage = () => {
  const { id } = useParams<{ id: string }>();
  const { auctions, placeBid, getUserBids } = useAuction();
  const { isConnected, address, connectWallet } = useWallet();
  const [bidAmount, setBidAmount] = useState('');
  const [bidPrice, setBidPrice] = useState('');
  const [timeRemaining, setTimeRemaining] = useState('');

  // Color scheme
  const COLORS = {
    primary: 'bg-[#2930d7]',      // Deep blue
    accent: 'bg-[#be0e66]',       // Vibrant pink
    background: 'bg-[#0a0a1a]',   // Dark navy
    card: 'bg-[#161632]',         // Card background
    textPrimary: 'text-[#e0e0ff]',
    textSecondary: 'text-[#a0a0d0]',
    border: 'border-[#2930d7]/30',
    success: 'text-[#4dabf7]',    // Soft blue
    warning: 'text-[#fcc419]',    // Gold
  };

  const auction = auctions.find(a => a.id === id);
  const userBids = getUserBids(id || '');

  // Timer logic (optional: add useEffect for timeRemaining if needed)
  useEffect(() => {
    if (!auction) return;

    const updateTimer = () => {
      const now = new Date();
      const diff = new Date(auction.endTime).getTime() - now.getTime();

      if (diff <= 0) {
        setTimeRemaining('Auction Ended');
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      if (days > 0) {
        setTimeRemaining(`${days}d ${hours}h ${minutes}m ${seconds}s`);
      } else {
        setTimeRemaining(`${hours}h ${minutes}m ${seconds}s`);
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [auction]);

  // Add the missing handlePlaceBid function
  const handlePlaceBid = (e: React.FormEvent) => {
    e.preventDefault();
    if (bidAmount && bidPrice && auction) {
      placeBid(auction.id, parseFloat(bidAmount), parseFloat(bidPrice));
      setBidAmount('');
      setBidPrice('');
    }
  };

  if (!auction) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${COLORS.background}`}>
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Auction Not Found</h2>
          <p className={COLORS.textSecondary}>The auction you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  const progressPercentage = (auction.totalBids / auction.maxRaise) * 100;

  return (
    <div className={`min-h-screen py-8 px-4 sm:px-6 lg:px-8 ${COLORS.background} ${COLORS.textPrimary}`}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className={`${COLORS.card} backdrop-blur-sm border ${COLORS.border} rounded-2xl p-8 mb-8`}>
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between">
            <div className="flex items-center space-x-6 mb-6 lg:mb-0">
              <img 
                src={auction.logo} 
                alt={auction.projectName}
                className="w-20 h-20 rounded-2xl object-cover border ${COLORS.border}"
              />
              <div>
                <h1 className="text-4xl font-bold text-white mb-2">{auction.projectName}</h1>
                <p className={`text-xl ${COLORS.textSecondary} mb-2`}>{auction.tokenSymbol}</p>
                <span className={`px-4 py-2 ${COLORS.primary}/20 border ${COLORS.border} text-[#be0e66] rounded-full text-sm font-medium`}>
                  {auction.category}
                </span>
              </div>
            </div>
            
            <div className="text-right">
              <div className="text-3xl font-bold text-white mb-2">{timeRemaining}</div>
              <div className={COLORS.textSecondary}>Time Remaining</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Auction Stats */}
            <div className={`${COLORS.card} border ${COLORS.border} rounded-2xl p-6`}>
              <h2 className="text-2xl font-bold text-white mb-6">Auction Overview</h2>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className={`w-16 h-16 ${COLORS.primary}/20 rounded-2xl flex items-center justify-center mx-auto mb-3`}>
                    <TrendingUp className="w-8 h-8 text-[#4dabf7]" />
                  </div>
                  <div className="text-2xl font-bold text-white">${auction.currentPrice}</div>
                  <div className={`text-sm ${COLORS.textSecondary}`}>Current Price</div>
                </div>
                
                <div className="text-center">
                  <div className={`w-16 h-16 ${COLORS.primary}/20 rounded-2xl flex items-center justify-center mx-auto mb-3`}>
                    <Users className="w-8 h-8 text-[#be0e66]" />
                  </div>
                  <div className="text-2xl font-bold text-white">{auction.participants}</div>
                  <div className={`text-sm ${COLORS.textSecondary}`}>Participants</div>
                </div>
                
                <div className="text-center">
                  <div className={`w-16 h-16 ${COLORS.primary}/20 rounded-2xl flex items-center justify-center mx-auto mb-3`}>
                    <Shield className="w-8 h-8 text-[#9c36b5]" />
                  </div>
                  <div className="text-2xl font-bold text-white">{auction.botResistanceScore}%</div>
                  <div className={`text-sm ${COLORS.textSecondary}`}>Bot Resistance</div>
                </div>
                
                <div className="text-center">
                  <div className={`w-16 h-16 ${COLORS.primary}/20 rounded-2xl flex items-center justify-center mx-auto mb-3`}>
                    <Target className="w-8 h-8 text-[#fcc419]" />
                  </div>
                  <div className="text-2xl font-bold text-white">{auction.totalTokens.toLocaleString()}</div>
                  <div className={`text-sm ${COLORS.textSecondary}`}>Total Tokens</div>
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className={`${COLORS.card} border ${COLORS.border} rounded-2xl p-6`}>
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-semibold text-white">Funding Progress</h3>
                <span className="text-[#4dabf7] font-semibold">${auction.totalBids.toLocaleString()}</span>
              </div>
              
              <div className={`relative w-full ${COLORS.background} rounded-full h-4 mb-4`}>
                <div 
                  className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#2930d7] to-[#be0e66] rounded-full transition-all duration-300"
                  style={{ width: `${Math.min(progressPercentage, 100)}%` }}
                ></div>
              </div>
              
              <div className={`flex justify-between text-sm ${COLORS.textSecondary}`}>
                <span>Min: ${auction.minRaise.toLocaleString()}</span>
                <span>{progressPercentage.toFixed(1)}%</span>
                <span>Max: ${auction.maxRaise.toLocaleString()}</span>
              </div>
            </div>

            {/* Project Description */}
            <div className={`${COLORS.card} border ${COLORS.border} rounded-2xl p-6`}>
              <h3 className="text-xl font-semibold text-white mb-4">About the Project</h3>
              <p className={`${COLORS.textSecondary} leading-relaxed mb-6`}>{auction.description}</p>
              
              {/* Features */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  "Bot-resistant batch auction",
                  "Instant liquidity post-auction",
                  "Fair price discovery",
                  "Automatic refunds"
                ].map((feature, index) => (
                  <div key={index} className={`flex items-center space-x-3 p-4 ${COLORS.primary}/10 rounded-xl`}>
                    <CheckCircle className="w-6 h-6 text-[#4dabf7] flex-shrink-0" />
                    <span className={COLORS.textSecondary}>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Bid Form */}
            <div className={`${COLORS.card} border ${COLORS.border} rounded-2xl p-6`}>
              <h3 className="text-xl font-semibold text-white mb-4">Place Bid</h3>
              
              {auction.status === 'active' ? (
                isConnected && address ? (
                  <form onSubmit={handlePlaceBid} className="space-y-4">
                    <div>
                      <label className={`block text-sm font-medium ${COLORS.textSecondary} mb-2`}>
                        Bid Amount (ARCH)
                      </label>
                      <input
                        type="number"
                        value={bidAmount}
                        onChange={(e) => setBidAmount(e.target.value)}
                        className={`w-full ${COLORS.background} border ${COLORS.border} text-white px-4 py-3 rounded-xl focus:outline-none focus:border-[#be0e66]`}
                        placeholder="0.00"
                        step="0.01"
                        min="0"
                      />
                    </div>
                    
                    <div>
                      <label className={`block text-sm font-medium ${COLORS.textSecondary} mb-2`}>
                        Max Price per Token ($)
                      </label>
                      <input
                        type="number"
                        value={bidPrice}
                        onChange={(e) => setBidPrice(e.target.value)}
                        className={`w-full ${COLORS.background} border ${COLORS.border} text-white px-4 py-3 rounded-xl focus:outline-none focus:border-[#be0e66]`}
                        placeholder="0.00"
                        step="0.01"
                        min="0"
                      />
                    </div>
                    
                    <button
                      type="submit"
                      className={`w-full bg-gradient-to-r from-[#2930d7] to-[#be0e66] text-white font-semibold py-3 rounded-xl transition-all duration-200 transform hover:scale-[1.02]`}
                    >
                      Place Bid
                    </button>
                  </form>
                ) : (
                  <div className="text-center py-8">
                    <Zap className="w-12 h-12 text-[#be0e66] mx-auto mb-4" />
                    <p className={`${COLORS.textSecondary} mb-4`}>Connect your wallet to participate</p>
                    <button
                      onClick={connectWallet}
                      className={`w-full bg-gradient-to-r from-[#2930d7] to-[#be0e66] text-white font-semibold py-3 rounded-xl transition-all duration-200 transform hover:scale-[1.02]`}
                    >
                      Connect Wallet
                    </button>
                  </div>
                )
              ) : (
                <div className="text-center py-8">
                  <AlertTriangle className="w-12 h-12 text-[#fcc419] mx-auto mb-4" />
                  <p className={COLORS.textSecondary}>
                    {auction.status === 'upcoming' ? 'Auction starts soon' : 'Auction ended'}
                  </p>
                </div>
              )}
            </div>

            {/* Your Bids */}
            {isConnected && userBids.length > 0 && (
              <div className={`${COLORS.card} border ${COLORS.border} rounded-2xl p-6`}>
                <h3 className="text-xl font-semibold text-white mb-4">Your Bids</h3>
                <div className="space-y-3">
                  {userBids.map((bid) => (
                    <div key={bid.id} className={`flex justify-between items-center p-3 ${COLORS.primary}/10 rounded-xl`}>
                      <div>
                        <div className="text-white font-medium">{bid.amount} ARCH</div>
                        <div className={`text-sm ${COLORS.textSecondary}`}>@ ${bid.price}/token</div>
                      </div>
                      <span className={`px-2 py-1 ${COLORS.primary}/20 text-[#4dabf7] text-xs rounded-full`}>
                        {bid.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Auction Mechanics */}
            <div className={`${COLORS.card} border ${COLORS.border} rounded-2xl p-6`}>
              <h3 className="text-xl font-semibold text-white mb-4">How It Works</h3>
              <div className={`space-y-4 text-sm ${COLORS.textSecondary}`}>
                {[
                  "Submit your bid with maximum price",
                  "All bids collected during auction",
                  "Final price = lowest winning bid",
                  "Everyone pays same price"
                ].map((step, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className={`w-6 h-6 ${COLORS.primary} rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5`}>
                      {index + 1}
                    </div>
                    <p>{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuctionPage;
