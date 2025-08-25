// import React, { useState } from 'react';
// import { useAuction } from '../context/AuctionContext';
// import { useWallet } from '../hooks/useWallet';
// import { Wallet, TrendingUp, Clock, CheckCircle, AlertCircle, DollarSign, Activity } from 'lucide-react';

// const PortfolioPage = () => {
//   const { bids, auctions, getTotalUserBids } = useAuction();
//   const { isConnected, address, balance, connectWallet, disconnectWallet } = useWallet();
//   const [activeTab, setActiveTab] = useState('active');

//   const totalBidsValue = getTotalUserBids();
//   const activeBids = bids.filter(bid => bid.status === 'active');
//   const completedBids = bids.filter(bid => bid.status !== 'active');

//   const getBidAuction = (auctionId: string) => {
//     return auctions.find(auction => auction.id === auctionId);
//   };

//   const getStatusColor = (status: string) => {
//     switch (status) {
//       case 'active': return 'text-blue-400 bg-blue-400/10 border-blue-400/30';
//       case 'winning': return 'text-green-400 bg-green-400/10 border-green-400/30';
//       case 'losing': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/30';
//       case 'refunded': return 'text-slate-400 bg-slate-400/10 border-slate-400/30';
//       default: return 'text-slate-400 bg-slate-400/10 border-slate-400/30';
//     }
//   };

//   const portfolioStats = [
//     { 
//       label: 'Total Invested', 
//       value: `$${totalBidsValue.toLocaleString()}`, 
//       icon: DollarSign, 
//       color: 'text-green-400',
//       change: '+12.5%'
//     },
//     { 
//       label: 'Active Bids', 
//       value: activeBids.length.toString(), 
//       icon: Activity, 
//       color: 'text-blue-400',
//       change: '+3'
//     },
//     { 
//       label: 'Successful Auctions', 
//       value: completedBids.filter(bid => bid.status === 'winning').length.toString(), 
//       icon: CheckCircle, 
//       color: 'text-purple-400',
//       change: '+2'
//     },
//     { 
//       label: 'Avg. Gas Saved', 
//       value: '$98.50', 
//       icon: TrendingUp, 
//       color: 'text-orange-400',
//       change: 'vs Traditional'
//     }
//   ];

//   return (
//     <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="mb-8">
//           <h1 className="text-4xl font-bold text-white mb-4">Portfolio</h1>
//           <p className="text-xl text-slate-300">
//             Track your auction participation, bids, and investment performance
//           </p>
//         </div>

//         {/* Portfolio Stats */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//           {portfolioStats.map((stat, index) => {
//             const Icon = stat.icon;
//             return (
//               <div key={index} className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 hover:border-purple-500/50 transition-all duration-300">
//                 <div className="flex items-center justify-between mb-4">
//                   <div className={`w-12 h-12 bg-slate-700/50 rounded-xl flex items-center justify-center`}>
//                     <Icon className={`w-6 h-6 ${stat.color}`} />
//                   </div>
//                   <span className="text-sm font-medium px-2 py-1 rounded-full text-green-400 bg-green-400/10">
//                     {stat.change}
//                   </span>
//                 </div>
//                 <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
//                 <div className="text-sm text-slate-400">{stat.label}</div>
//               </div>
//             );
//           })}
//         </div>

//         {/* Wallet Connection Status */}
//         <div className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 border border-purple-500/30 rounded-2xl p-6 mb-8">
//           <div className="flex items-center space-x-4">
//             <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl flex items-center justify-center">
//               <Wallet className="w-6 h-6 text-white" />
//             </div>
//             {isConnected && address ? (
//               <>
//                 <div className="flex-1">
//                   <h3 className="text-lg font-semibold text-white mb-1">Wallet Connected</h3>
//                   <p className="text-purple-200">
//                     {address.slice(0, 6)}...{address.slice(-6)} 
//                     {balance && ` • Balance: ${balance} ARCH`}
//                   </p>
//                 </div>
//                 <button 
//                   onClick={disconnectWallet}
//                   className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors"
//                 >
//                   Disconnect
//                 </button>
//               </>
//             ) : (
//               <>
//                 <div className="flex-1">
//                   <h3 className="text-lg font-semibold text-white mb-1">Connect Your Wallet</h3>
//                   <p className="text-purple-200">Connect MetaMask to view your portfolio and participate in auctions</p>
//                 </div>
//                 <button 
//                   onClick={connectWallet}
//                   className="px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded-lg transition-colors"
//                 >
//                   Connect Wallet
//                 </button>
//               </>
//             )}
//           </div>
//         </div>

//         {/* Tabs */}
//         <div className="mb-6">
//           <div className="flex space-x-1 bg-slate-800/50 p-1 rounded-xl">
//             <button
//               onClick={() => setActiveTab('active')}
//               className={`flex-1 px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
//                 activeTab === 'active'
//                   ? 'bg-purple-600 text-white'
//                   : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
//               }`}
//             >
//               Active Bids ({activeBids.length})
//             </button>
//             <button
//               onClick={() => setActiveTab('history')}
//               className={`flex-1 px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
//                 activeTab === 'history'
//                   ? 'bg-purple-600 text-white'
//                   : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
//               }`}
//             >
//               Bid History ({completedBids.length})
//             </button>
//           </div>
//         </div>

//         {/* Bids List */}
//         <div className="space-y-4">
//           {!isConnected ? (
//             <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-12 text-center">
//               <div className="w-16 h-16 bg-slate-700/50 rounded-2xl flex items-center justify-center mx-auto mb-4">
//                 <Wallet className="w-8 h-8 text-slate-400" />
//               </div>
//               <h3 className="text-xl font-semibold text-white mb-2">Wallet Not Connected</h3>
//               <p className="text-slate-400 mb-6">
//                 Please connect your MetaMask wallet to view your portfolio and bid history.
//               </p>
//               <button 
//                 onClick={connectWallet}
//                 className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-medium rounded-xl transition-all duration-200 transform hover:scale-105"
//               >
//                 Connect MetaMask
//               </button>
//             </div>
//           ) : (activeTab === 'active' ? activeBids : completedBids).length === 0 ? (
//             <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-12 text-center">
//               <div className="w-16 h-16 bg-slate-700/50 rounded-2xl flex items-center justify-center mx-auto mb-4">
//                 {activeTab === 'active' ? (
//                   <Activity className="w-8 h-8 text-slate-400" />
//                 ) : (
//                   <Clock className="w-8 h-8 text-slate-400" />
//                 )}
//               </div>
//               <h3 className="text-xl font-semibold text-white mb-2">
//                 {activeTab === 'active' ? 'No Active Bids' : 'No Bid History'}
//               </h3>
//               <p className="text-slate-400 mb-6">
//                 {activeTab === 'active' 
//                   ? 'You don\'t have any active bids. Start by participating in live auctions.'
//                   : 'Your completed bids will appear here once auctions end.'
//                 }
//               </p>
//               <button className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-medium rounded-xl transition-all duration-200 transform hover:scale-105">
//                 Browse Auctions
//               </button>
//             </div>
//           ) : (
//             (activeTab === 'active' ? activeBids : completedBids).map((bid) => {
//               const auction = getBidAuction(bid.auctionId);
//               if (!auction) return null;

//               return (
//                 <div key={bid.id} className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 hover:border-purple-500/50 transition-all duration-300">
//                   <div className="flex items-center justify-between mb-4">
//                     <div className="flex items-center space-x-4">
//                       <img 
//                         src={auction.logo} 
//                         alt={auction.projectName}
//                         className="w-12 h-12 rounded-xl object-cover"
//                       />
//                       <div>
//                         <h3 className="text-lg font-semibold text-white">{auction.projectName}</h3>
//                         <p className="text-sm text-slate-400">{auction.tokenSymbol}</p>
//                       </div>
//                     </div>
//                     <span className={`px-3 py-1 text-xs font-medium rounded-full border ${getStatusColor(bid.status)}`}>
//                       {bid.status.charAt(0).toUpperCase() + bid.status.slice(1)}
//                     </span>
//                   </div>

//                   <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
//                     <div>
//                       <p className="text-xs text-slate-500 mb-1">Bid Amount</p>
//                       <p className="text-white font-semibold">{bid.amount.toLocaleString()} ARCH</p>
//                     </div>
//                     <div>
//                       <p className="text-xs text-slate-500 mb-1">Max Price</p>
//                       <p className="text-white font-semibold">${bid.price}</p>
//                     </div>
//                     <div>
//                       <p className="text-xs text-slate-500 mb-1">Current Price</p>
//                       <p className="text-green-400 font-semibold">${auction.currentPrice}</p>
//                     </div>
//                     <div>
//                       <p className="text-xs text-slate-500 mb-1">Bid Date</p>
//                       <p className="text-slate-300">{bid.timestamp.toLocaleDateString()}</p>
//                     </div>
//                   </div>

//                   {bid.status === 'active' && (
//                     <div className="flex items-center justify-between pt-4 border-t border-slate-700/50">
//                       <div className="flex items-center space-x-2 text-sm text-slate-400">
//                         <Clock className="w-4 h-4" />
//                         <span>Auction ends in 23h 45m</span>
//                       </div>
//                       <div className="flex space-x-2">
//                         <button className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white text-sm rounded-lg transition-colors">
//                           Modify Bid
//                         </button>
//                         <button className="px-4 py-2 bg-red-600/20 hover:bg-red-600/30 text-red-400 text-sm rounded-lg transition-colors">
//                           Cancel Bid
//                         </button>
//                       </div>
//                     </div>
//                   )}

//                   {bid.status === 'winning' && (
//                     <div className="flex items-center space-x-2 pt-4 border-t border-slate-700/50 text-green-400">
//                       <CheckCircle className="w-5 h-5" />
//                       <span className="text-sm">Congratulations! Your bid was successful.</span>
//                     </div>
//                   )}

//                   {bid.status === 'refunded' && (
//                     <div className="flex items-center space-x-2 pt-4 border-t border-slate-700/50 text-blue-400">
//                       <AlertCircle className="w-5 h-5" />
//                       <span className="text-sm">Bid exceeded clearing price. Funds have been refunded.</span>
//                     </div>
//                   )}
//                 </div>
//               );
//             })
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default PortfolioPage;


// import React, { useState } from 'react';
// import { useAuction } from '../context/AuctionContext';
// import { useWallet } from '../hooks/useWallet';
// import { Wallet, TrendingUp, Clock, CheckCircle, AlertCircle, DollarSign, Activity } from 'lucide-react';

// const PortfolioPage = () => {
//   const { bids, auctions, getTotalUserBids } = useAuction();
//   const { isConnected, address, balance, connectWallet, disconnectWallet } = useWallet();
//   const [activeTab, setActiveTab] = useState('active');

//   // Color scheme
//   const COLORS = {
//     primary: 'bg-[#2930d7]',      // Deep blue
//     accent: 'bg-[#be0e66]',       // Vibrant pink
//     background: 'bg-[#0a0a1a]',   // Dark navy
//     card: 'bg-[#161632]',         // Card background
//     textPrimary: 'text-[#e0e0ff]',
//     textSecondary: 'text-[#a0a0d0]',
//     border: 'border-[#2930d7]/30',
//     success: 'text-[#4dabf7]',    // Soft blue
//     warning: 'text-[#fcc419]',    // Gold
//   };

//   const totalBidsValue = getTotalUserBids();
//   const activeBids = bids.filter(bid => bid.status === 'active');
//   const completedBids = bids.filter(bid => bid.status !== 'active');

//   const getBidAuction = (auctionId: string) => {
//     return auctions.find(auction => auction.id === auctionId);
//   };

//   const getStatusColor = (status: string) => {
//     switch (status) {
//       case 'active': return 'text-[#4dabf7] bg-[#4dabf7]/10 border-[#4dabf7]/30';
//       case 'winning': return 'text-[#be0e66] bg-[#be0e66]/10 border-[#be0e66]/30';
//       case 'losing': return 'text-[#fcc419] bg-[#fcc419]/10 border-[#fcc419]/30';
//       case 'refunded': return `${COLORS.textSecondary} ${COLORS.textSecondary}/10 border${COLORS.textSecondary}/30`;
//       default: return `${COLORS.textSecondary} ${COLORS.textSecondary}/10 border${COLORS.textSecondary}/30`;
//     }
//   };

//   const portfolioStats = [
//     { 
//       label: 'Total Invested', 
//       value: `$${totalBidsValue.toLocaleString()}`, 
//       icon: DollarSign, 
//       color: 'text-[#4dabf7]',
//       change: '+12.5%'
//     },
//     { 
//       label: 'Active Bids', 
//       value: activeBids.length.toString(), 
//       icon: Activity, 
//       color: 'text-[#be0e66]',
//       change: '+3'
//     },
//     { 
//       label: 'Successful Auctions', 
//       value: completedBids.filter(bid => bid.status === 'winning').length.toString(), 
//       icon: CheckCircle, 
//       color: 'text-[#9c36b5]',
//       change: '+2'
//     },
//     { 
//       label: 'Avg. Gas Saved', 
//       value: '$98.50', 
//       icon: TrendingUp, 
//       color: 'text-[#fcc419]',
//       change: 'vs Traditional'
//     }
//   ];

//   return (
//     <div className={`min-h-screen py-8 px-4 sm:px-6 lg:px-8 ${COLORS.background} ${COLORS.textPrimary}`}>
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="mb-8">
//           <h1 className="text-4xl font-bold text-white mb-4">Portfolio</h1>
//           <p className={`text-xl ${COLORS.textSecondary}`}>
//             Track your auction participation, bids, and investment performance
//           </p>
//         </div>

//         {/* Portfolio Stats */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//           {portfolioStats.map((stat, index) => {
//             const Icon = stat.icon;
//             return (
//               <div 
//                 key={index} 
//                 className={`${COLORS.card} backdrop-blur-sm border ${COLORS.border} rounded-2xl p-6 hover:border-[#be0e66]/50 transition-all duration-300`}
//               >
//                 <div className="flex items-center justify-between mb-4">
//                   <div className={`w-12 h-12 ${COLORS.primary}/20 rounded-xl flex items-center justify-center`}>
//                     <Icon className={`w-6 h-6 ${stat.color}`} />
//                   </div>
//                   <span className={`text-sm font-medium px-2 py-1 rounded-full ${stat.change === 'vs Traditional' ? 'text-[#fcc419] bg-[#fcc419]/10' : 'text-[#4dabf7] bg-[#4dabf7]/10'}`}>
//                     {stat.change}
//                   </span>
//                 </div>
//                 <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
//                 <div className={`text-sm ${COLORS.textSecondary}`}>{stat.label}</div>
//               </div>
//             );
//           })}
//         </div>

//         {/* Wallet Connection Status */}
//         <div className={`${COLORS.primary}/20 border ${COLORS.border} rounded-2xl p-6 mb-8`}>
//           <div className="flex items-center space-x-4">
//             <div className={`w-12 h-12 ${COLORS.primary} rounded-xl flex items-center justify-center`}>
//               <Wallet className="w-6 h-6 text-white" />
//             </div>
//             {isConnected && address ? (
//               <>
//                 <div className="flex-1">
//                   <h3 className="text-lg font-semibold text-white mb-1">Wallet Connected</h3>
//                   <p className="text-[#a0a0d0]">
//                     {address.slice(0, 6)}...{address.slice(-6)} 
//                     {balance && ` • Balance: ${balance} ARCH`}
//                   </p>
//                 </div>
//                 <button 
//                   onClick={disconnectWallet}
//                   className={`px-4 py-2 ${COLORS.card} hover:${COLORS.primary}/30 text-white rounded-lg transition-colors`}
//                 >
//                   Disconnect
//                 </button>
//               </>
//             ) : (
//               <>
//                 <div className="flex-1">
//                   <h3 className="text-lg font-semibold text-white mb-1">Connect Your Wallet</h3>
//                   <p className="text-[#a0a0d0]">Connect MetaMask to view your portfolio and participate in auctions</p>
//                 </div>
//                 <button 
//                   onClick={connectWallet}
//                   className={`px-4 py-2 bg-gradient-to-r from-[#2930d7] to-[#be0e66] hover:from-[#2930d7]/90 hover:to-[#be0e66]/90 text-white rounded-lg transition-colors`}
//                 >
//                   Connect Wallet
//                 </button>
//               </>
//             )}
//           </div>
//         </div>

//         {/* Tabs */}
//         <div className="mb-6">
//           <div className={`flex space-x-1 ${COLORS.card} p-1 rounded-xl`}>
//             <button
//               onClick={() => setActiveTab('active')}
//               className={`flex-1 px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
//                 activeTab === 'active'
//                   ? `${COLORS.primary} text-white`
//                   : `${COLORS.textSecondary} hover:text-white hover:${COLORS.primary}/20`
//               }`}
//             >
//               Active Bids ({activeBids.length})
//             </button>
//             <button
//               onClick={() => setActiveTab('history')}
//               className={`flex-1 px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
//                 activeTab === 'history'
//                   ? `${COLORS.primary} text-white`
//                   : `${COLORS.textSecondary} hover:text-white hover:${COLORS.primary}/20`
//               }`}
//             >
//               Bid History ({completedBids.length})
//             </button>
//           </div>
//         </div>

//         {/* Bids List */}
//         <div className="space-y-4">
//           {!isConnected ? (
//             <div className={`${COLORS.card} border ${COLORS.border} rounded-2xl p-12 text-center`}>
//               <div className={`w-16 h-16 ${COLORS.primary}/20 rounded-2xl flex items-center justify-center mx-auto mb-4`}>
//                 <Wallet className="w-8 h-8 text-[#a0a0d0]" />
//               </div>
//               <h3 className="text-xl font-semibold text-white mb-2">Wallet Not Connected</h3>
//               <p className={`${COLORS.textSecondary} mb-6`}>
//                 Please connect your MetaMask wallet to view your portfolio and bid history.
//               </p>
//               <button 
//                 onClick={connectWallet}
//                 className={`px-6 py-3 bg-gradient-to-r from-[#2930d7] to-[#be0e66] hover:from-[#2930d7]/90 hover:to-[#be0e66]/90 text-white font-medium rounded-xl transition-all duration-200 transform hover:scale-105`}
//               >
//                 Connect MetaMask
//               </button>
//             </div>
//           ) : (activeTab === 'active' ? activeBids : completedBids).length === 0 ? (
//             <div className={`${COLORS.card} border ${COLORS.border} rounded-2xl p-12 text-center`}>
//               <div className={`w-16 h-16 ${COLORS.primary}/20 rounded-2xl flex items-center justify-center mx-auto mb-4`}>
//                 {activeTab === 'active' ? (
//                   <Activity className="w-8 h-8 text-[#a0a0d0]" />
//                 ) : (
//                   <Clock className="w-8 h-8 text-[#a0a0d0]" />
//                 )}
//               </div>
//               <h3 className="text-xl font-semibold text-white mb-2">
//                 {activeTab === 'active' ? 'No Active Bids' : 'No Bid History'}
//               </h3>
//               <p className={`${COLORS.textSecondary} mb-6`}>
//                 {activeTab === 'active' 
//                   ? 'You don\'t have any active bids. Start by participating in live auctions.'
//                   : 'Your completed bids will appear here once auctions end.'
//                 }
//               </p>
//               <button className={`px-6 py-3 bg-gradient-to-r from-[#2930d7] to-[#be0e66] hover:from-[#2930d7]/90 hover:to-[#be0e66]/90 text-white font-medium rounded-xl transition-all duration-200 transform hover:scale-105`}>
//                 Browse Auctions
//               </button>
//             </div>
//           ) : (
//             (activeTab === 'active' ? activeBids : completedBids).map((bid) => {
//               const auction = getBidAuction(bid.auctionId);
//               if (!auction) return null;

//               return (
//                 <div 
//                   key={bid.id} 
//                   className={`${COLORS.card} border ${COLORS.border} rounded-2xl p-6 hover:border-[#be0e66]/50 transition-all duration-300`}
//                 >
//                   <div className="flex items-center justify-between mb-4">
//                     <div className="flex items-center space-x-4">
//                       <img 
//                         src={auction.logo} 
//                         alt={auction.projectName}
//                         className="w-12 h-12 rounded-xl object-cover border ${COLORS.border}"
//                       />
//                       <div>
//                         <h3 className="text-lg font-semibold text-white">{auction.projectName}</h3>
//                         <p className={`text-sm ${COLORS.textSecondary}`}>{auction.tokenSymbol}</p>
//                       </div>
//                     </div>
//                     <span className={`px-3 py-1 text-xs font-medium rounded-full border ${getStatusColor(bid.status)}`}>
//                       {bid.status.charAt(0).toUpperCase() + bid.status.slice(1)}
//                     </span>
//                   </div>

//                   <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
//                     <div>
//                       <p className={`text-xs ${COLORS.textSecondary} mb-1`}>Bid Amount</p>
//                       <p className="text-white font-semibold">{bid.amount.toLocaleString()} ARCH</p>
//                     </div>
//                     <div>
//                       <p className={`text-xs ${COLORS.textSecondary} mb-1`}>Max Price</p>
//                       <p className="text-white font-semibold">${bid.price}</p>
//                     </div>
//                     <div>
//                       <p className={`text-xs ${COLORS.textSecondary} mb-1`}>Current Price</p>
//                       <p className="text-[#4dabf7] font-semibold">${auction.currentPrice}</p>
//                     </div>
//                     <div>
//                       <p className={`text-xs ${COLORS.textSecondary} mb-1`}>Bid Date</p>
//                       <p className={COLORS.textSecondary}>{bid.timestamp.toLocaleDateString()}</p>
//                     </div>
//                   </div>

//                   {bid.status === 'active' && (
//                     <div className="flex items-center justify-between pt-4 border-t border-slate-700/50">
//                       <div className={`flex items-center space-x-2 text-sm ${COLORS.textSecondary}`}>
//                         <Clock className="w-4 h-4" />
//                         <span>Auction ends in 23h 45m</span>
//                       </div>
//                       <div className="flex space-x-2">
//                         <button className={`px-4 py-2 ${COLORS.card} hover:${COLORS.primary}/30 text-white text-sm rounded-lg transition-colors`}>
//                           Modify Bid
//                         </button>
//                         <button className={`px-4 py-2 ${COLORS.accent}/20 hover:${COLORS.accent}/30 text-[#be0e66] text-sm rounded-lg transition-colors`}>
//                           Cancel Bid
//                         </button>
//                       </div>
//                     </div>
//                   )}

//                   {bid.status === 'winning' && (
//                     <div className="flex items-center space-x-2 pt-4 border-t border-slate-700/50 text-[#be0e66]">
//                       <CheckCircle className="w-5 h-5" />
//                       <span className="text-sm">Congratulations! Your bid was successful.</span>
//                     </div>
//                   )}

//                   {bid.status === 'refunded' && (
//                     <div className="flex items-center space-x-2 pt-4 border-t border-slate-700/50 text-[#4dabf7]">
//                       <AlertCircle className="w-5 h-5" />
//                       <span className="text-sm">Bid exceeded clearing price. Funds have been refunded.</span>
//                     </div>
//                   )}
//                 </div>
//               );
//             })
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default PortfolioPage;


import React, { useState } from 'react';
import { useAuction } from '../context/AuctionContext';
import { useWallet } from '../hooks/useWallet';
import { Wallet, TrendingUp, Clock, CheckCircle, AlertCircle, DollarSign, Activity } from 'lucide-react';

const PortfolioPage = () => {
  const { bids, auctions, getTotalUserBids } = useAuction();
  const { isConnected, address, balance, connectWallet, disconnectWallet } = useWallet();
  const [activeTab, setActiveTab] = useState('active');

  // Color scheme
  const COLORS = {
    primary: 'bg-teal-600',         // Bathom teal
    accent: 'bg-gold-500',          // Bevelgome gold
    background: 'bg-slate-900',     // Dark background
    card: 'bg-slate-800/70',        // Card background
    textPrimary: 'text-slate-100',
    textSecondary: 'text-slate-400',
    border: 'border-slate-700',
    success: 'text-emerald-400',    // Success
    warning: 'text-gold-500',       // Warning
    error: 'text-red-400'           // Error
  };

  const totalBidsValue = getTotalUserBids();
  const activeBids = bids.filter(bid => bid.status === 'active');
  const completedBids = bids.filter(bid => bid.status !== 'active');

  const getBidAuction = (auctionId: string) => {
    return auctions.find(auction => auction.id === auctionId);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/30';
      case 'winning': return 'text-teal-400 bg-teal-400/10 border-teal-400/30';
      case 'losing': return 'text-gold-500 bg-gold-500/10 border-gold-500/30';
      case 'refunded': return 'text-slate-400 bg-slate-400/10 border-slate-400/30';
      default: return 'text-slate-400 bg-slate-400/10 border-slate-400/30';
    }
  };

  const portfolioStats = [
    { 
      label: 'Total Invested', 
      value: `$${totalBidsValue.toLocaleString()}`, 
      icon: DollarSign, 
      color: 'text-emerald-400',
      change: '+12.5%'
    },
    { 
      label: 'Active Bids', 
      value: activeBids.length.toString(), 
      icon: Activity, 
      color: 'text-teal-400',
      change: '+3'
    },
    { 
      label: 'Successful Auctions', 
      value: completedBids.filter(bid => bid.status === 'winning').length.toString(), 
      icon: CheckCircle, 
      color: 'text-purple-400',
      change: '+2'
    },
    { 
      label: 'Avg. Gas Saved', 
      value: '$98.50', 
      icon: TrendingUp, 
      color: 'text-gold-500',
      change: 'vs Traditional'
    }
  ];

  return (
    <div className={`min-h-screen py-8 px-4 sm:px-6 lg:px-8 ${COLORS.background} ${COLORS.textPrimary}`}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">Portfolio</h1>
          <p className={`text-xl ${COLORS.textSecondary}`}>
            Track your auction participation, bids, and investment performance
          </p>
        </div>

        {/* Portfolio Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {portfolioStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div 
                key={index} 
                className={`${COLORS.card} backdrop-blur-sm border ${COLORS.border} rounded-2xl p-6 hover:border-teal-500/50 transition-all duration-300`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 bg-teal-600/20 rounded-xl flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <span className={`text-sm font-medium px-2 py-1 rounded-full ${stat.change === 'vs Traditional' ? 'text-gold-500 bg-gold-500/10' : 'text-emerald-400 bg-emerald-400/10'}`}>
                    {stat.change}
                  </span>
                </div>
                <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                <div className={`text-sm ${COLORS.textSecondary}`}>{stat.label}</div>
              </div>
            );
          })}
        </div>

        {/* Wallet Connection Status */}
        <div className={`bg-teal-600/20 border ${COLORS.border} rounded-2xl p-6 mb-8`}>
          <div className="flex items-center space-x-4">
            <div className={`w-12 h-12 ${COLORS.primary} rounded-xl flex items-center justify-center`}>
              <Wallet className="w-6 h-6 text-white" />
            </div>
            {isConnected && address ? (
              <>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-white mb-1">Wallet Connected</h3>
                  <p className="text-slate-400">
                    {address.slice(0, 6)}...{address.slice(-6)} 
                    {balance && ` • Balance: ${balance} ARCH`}
                  </p>
                </div>
                <button 
                  onClick={disconnectWallet}
                  className={`px-4 py-2 ${COLORS.card} hover:bg-teal-600/30 text-white rounded-lg transition-colors`}
                >
                  Disconnect
                </button>
              </>
            ) : (
              <>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-white mb-1">Connect Your Wallet</h3>
                  <p className="text-slate-400">Connect MetaMask to view your portfolio and participate in auctions</p>
                </div>
                <button 
                  onClick={connectWallet}
                  className={`px-4 py-2 bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-500 hover:to-teal-600 text-white rounded-lg transition-colors shadow-lg hover:shadow-teal-500/20`}
                >
                  Connect Wallet
                </button>
              </>
            )}
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <div className={`flex space-x-1 ${COLORS.card} p-1 rounded-xl`}>
            <button
              onClick={() => setActiveTab('active')}
              className={`flex-1 px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                activeTab === 'active'
                  ? `${COLORS.primary} text-white`
                  : `${COLORS.textSecondary} hover:text-white hover:bg-teal-600/20`
              }`}
            >
              Active Bids ({activeBids.length})
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`flex-1 px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                activeTab === 'history'
                  ? `${COLORS.primary} text-white`
                  : `${COLORS.textSecondary} hover:text-white hover:bg-teal-600/20`
              }`}
            >
              Bid History ({completedBids.length})
            </button>
          </div>
        </div>

        {/* Bids List */}
        <div className="space-y-4">
          {!isConnected ? (
            <div className={`${COLORS.card} border ${COLORS.border} rounded-2xl p-12 text-center`}>
              <div className={`w-16 h-16 bg-teal-600/20 rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                <Wallet className="w-8 h-8 text-slate-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">Wallet Not Connected</h3>
              <p className={`${COLORS.textSecondary} mb-6`}>
                Please connect your MetaMask wallet to view your portfolio and bid history.
              </p>
              <button 
                onClick={connectWallet}
                className={`px-6 py-3 bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-500 hover:to-teal-600 text-white font-medium rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-teal-500/20`}
              >
                Connect MetaMask
              </button>
            </div>
          ) : (activeTab === 'active' ? activeBids : completedBids).length === 0 ? (
            <div className={`${COLORS.card} border ${COLORS.border} rounded-2xl p-12 text-center`}>
              <div className={`w-16 h-16 bg-teal-600/20 rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                {activeTab === 'active' ? (
                  <Activity className="w-8 h-8 text-slate-400" />
                ) : (
                  <Clock className="w-8 h-8 text-slate-400" />
                )}
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                {activeTab === 'active' ? 'No Active Bids' : 'No Bid History'}
              </h3>
              <p className={`${COLORS.textSecondary} mb-6`}>
                {activeTab === 'active' 
                  ? 'You don\'t have any active bids. Start by participating in live auctions.'
                  : 'Your completed bids will appear here once auctions end.'
                }
              </p>
              <button className={`px-6 py-3 bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-500 hover:to-teal-600 text-white font-medium rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-teal-500/20`}>
                Browse Auctions
              </button>
            </div>
          ) : (
            (activeTab === 'active' ? activeBids : completedBids).map((bid) => {
              const auction = getBidAuction(bid.auctionId);
              if (!auction) return null;

              return (
                <div 
                  key={bid.id} 
                  className={`${COLORS.card} border ${COLORS.border} rounded-2xl p-6 hover:border-teal-500/50 transition-all duration-300`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <img 
                        src={auction.logo} 
                        alt={auction.projectName}
                        className="w-12 h-12 rounded-xl object-cover border border-slate-700"
                      />
                      <div>
                        <h3 className="text-lg font-semibold text-white">{auction.projectName}</h3>
                        <p className={`text-sm ${COLORS.textSecondary}`}>{auction.tokenSymbol}</p>
                      </div>
                    </div>
                    <span className={`px-3 py-1 text-xs font-medium rounded-full border ${getStatusColor(bid.status)}`}>
                      {bid.status.charAt(0).toUpperCase() + bid.status.slice(1)}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div>
                      <p className={`text-xs ${COLORS.textSecondary} mb-1`}>Bid Amount</p>
                      <p className="text-white font-semibold">{bid.amount.toLocaleString()} ARCH</p>
                    </div>
                    <div>
                      <p className={`text-xs ${COLORS.textSecondary} mb-1`}>Max Price</p>
                      <p className="text-white font-semibold">${bid.price}</p>
                    </div>
                    <div>
                      <p className={`text-xs ${COLORS.textSecondary} mb-1`}>Current Price</p>
                      <p className="text-emerald-400 font-semibold">${auction.currentPrice}</p>
                    </div>
                    <div>
                      <p className={`text-xs ${COLORS.textSecondary} mb-1`}>Bid Date</p>
                      <p className={COLORS.textSecondary}>{bid.timestamp.toLocaleDateString()}</p>
                    </div>
                  </div>

                  {bid.status === 'active' && (
                    <div className="flex items-center justify-between pt-4 border-t border-slate-700/50">
                      <div className={`flex items-center space-x-2 text-sm ${COLORS.textSecondary}`}>
                        <Clock className="w-4 h-4" />
                        <span>Auction ends in 23h 45m</span>
                      </div>
                      <div className="flex space-x-2">
                        <button className={`px-4 py-2 ${COLORS.card} hover:bg-teal-600/30 text-white text-sm rounded-lg transition-colors`}>
                          Modify Bid
                        </button>
                        <button className={`px-4 py-2 bg-gold-500/10 hover:bg-gold-500/20 text-gold-500 text-sm rounded-lg transition-colors`}>
                          Cancel Bid
                        </button>
                      </div>
                    </div>
                  )}

                  {bid.status === 'winning' && (
                    <div className="flex items-center space-x-2 pt-4 border-t border-slate-700/50 text-teal-400">
                      <CheckCircle className="w-5 h-5" />
                      <span className="text-sm">Congratulations! Your bid was successful.</span>
                    </div>
                  )}

                  {bid.status === 'refunded' && (
                    <div className="flex items-center space-x-2 pt-4 border-t border-slate-700/50 text-emerald-400">
                      <AlertCircle className="w-5 h-5" />
                      <span className="text-sm">Bid exceeded clearing price. Funds have been refunded.</span>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default PortfolioPage;