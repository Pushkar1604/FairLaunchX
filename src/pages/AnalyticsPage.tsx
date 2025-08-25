// import React from 'react';
// import { BarChart3, TrendingUp, Shield, Users, DollarSign, Zap, Activity, Target } from 'lucide-react';

// const AnalyticsPage = () => {
//   const stats = [
//     { 
//       label: 'Total Value Locked', 
//       value: '$12.4M', 
//       change: '+23.5%', 
//       changeType: 'positive',
//       icon: DollarSign,
//       color: 'text-green-400'
//     },
//     { 
//       label: 'Active Participants', 
//       value: '3,247', 
//       change: '+15.2%', 
//       changeType: 'positive',
//       icon: Users,
//       color: 'text-blue-400'
//     },
//     { 
//       label: 'Bot Resistance Score', 
//       value: '98.5%', 
//       change: '+2.1%', 
//       changeType: 'positive',
//       icon: Shield,
//       color: 'text-purple-400'
//     },
//     { 
//       label: 'Avg Gas Cost', 
//       value: '$0.42', 
//       change: '-67.3%', 
//       changeType: 'positive',
//       icon: Zap,
//       color: 'text-orange-400'
//     }
//   ];

//   const recentAuctions = [
//     { name: 'DefiProtocol', raised: '$1.25M', participants: 847, botScore: 98, status: 'Successful' },
//     { name: 'GreenEnergy', raised: '$2.1M', participants: 1247, botScore: 99, status: 'Successful' },
//     { name: 'MetaVerse', raised: '$890K', participants: 623, botScore: 96, status: 'Active' },
//     { name: 'AIChain', raised: '$1.67M', participants: 932, botScore: 97, status: 'Successful' },
//   ];

//   const monthlyData = [
//     { month: 'Jan', auctions: 8, raised: 2.1, participants: 1200 },
//     { month: 'Feb', auctions: 12, raised: 3.4, participants: 1800 },
//     { month: 'Mar', auctions: 15, raised: 4.2, participants: 2100 },
//     { month: 'Apr', auctions: 18, raised: 5.8, participants: 2650 },
//     { month: 'May', auctions: 22, raised: 7.1, participants: 3100 },
//     { month: 'Jun', auctions: 25, raised: 8.9, participants: 3600 },
//   ];

//   return (
//     <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="mb-8">
//           <h1 className="text-4xl font-bold text-white mb-4">Platform Analytics</h1>
//           <p className="text-xl text-slate-300">
//             Real-time insights into auction performance, bot resistance, and platform metrics
//           </p>
//         </div>

//         {/* Key Metrics */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//           {stats.map((stat, index) => {
//             const Icon = stat.icon;
//             return (
//               <div key={index} className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 hover:border-purple-500/50 transition-all duration-300">
//                 <div className="flex items-center justify-between mb-4">
//                   <div className={`w-12 h-12 bg-slate-700/50 rounded-xl flex items-center justify-center`}>
//                     <Icon className={`w-6 h-6 ${stat.color}`} />
//                   </div>
//                   <span className={`text-sm font-medium px-2 py-1 rounded-full ${
//                     stat.changeType === 'positive' 
//                       ? 'text-green-400 bg-green-400/10' 
//                       : 'text-red-400 bg-red-400/10'
//                   }`}>
//                     {stat.change}
//                   </span>
//                 </div>
//                 <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
//                 <div className="text-sm text-slate-400">{stat.label}</div>
//               </div>
//             );
//           })}
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
//           {/* Monthly Performance Chart */}
//           <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
//             <h3 className="text-xl font-semibold text-white mb-6">Monthly Performance</h3>
//             <div className="space-y-4">
//               {monthlyData.map((data, index) => (
//                 <div key={index} className="flex items-center justify-between p-4 bg-slate-700/30 rounded-xl">
//                   <div className="flex items-center space-x-4">
//                     <div className="text-white font-medium w-12">{data.month}</div>
//                     <div>
//                       <div className="text-white font-semibold">{data.auctions} Auctions</div>
//                       <div className="text-sm text-slate-400">{data.participants.toLocaleString()} participants</div>
//                     </div>
//                   </div>
//                   <div className="text-right">
//                     <div className="text-green-400 font-semibold">${data.raised}M</div>
//                     <div className="text-xs text-slate-500">Raised</div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Bot Resistance Metrics */}
//           <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
//             <h3 className="text-xl font-semibold text-white mb-6">Bot Resistance Analysis</h3>
//             <div className="space-y-6">
//               <div className="text-center">
//                 <div className="text-4xl font-bold text-purple-400 mb-2">98.5%</div>
//                 <div className="text-slate-300">Average Bot Resistance Score</div>
//               </div>
              
//               <div className="space-y-4">
//                 <div className="flex justify-between items-center">
//                   <span className="text-slate-300">Successful Bot Attacks</span>
//                   <span className="text-red-400 font-semibold">0</span>
//                 </div>
//                 <div className="flex justify-between items-center">
//                   <span className="text-slate-300">Failed Bot Attempts</span>
//                   <span className="text-green-400 font-semibold">1,247</span>
//                 </div>
//                 <div className="flex justify-between items-center">
//                   <span className="text-slate-300">Gas Wars Prevented</span>
//                   <span className="text-blue-400 font-semibold">100%</span>
//                 </div>
//               </div>
              
//               <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4">
//                 <div className="flex items-center space-x-2 mb-2">
//                   <Shield className="w-5 h-5 text-green-400" />
//                   <span className="text-green-400 font-medium">Security Status: Excellent</span>
//                 </div>
//                 <p className="text-sm text-slate-300">
//                   Zero successful bot attacks detected across all auctions. Batch auction mechanism 
//                   successfully prevents MEV extraction and gas wars.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Recent Auctions Table */}
//         <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 mb-8">
//           <div className="flex items-center justify-between mb-6">
//             <h3 className="text-xl font-semibold text-white">Recent Auctions</h3>
//             <button className="text-purple-400 hover:text-purple-300 text-sm font-medium">
//               View All
//             </button>
//           </div>
          
//           <div className="overflow-x-auto">
//             <table className="w-full">
//               <thead>
//                 <tr className="border-b border-slate-700/50">
//                   <th className="text-left text-slate-400 font-medium py-3">Project</th>
//                   <th className="text-left text-slate-400 font-medium py-3">Amount Raised</th>
//                   <th className="text-left text-slate-400 font-medium py-3">Participants</th>
//                   <th className="text-left text-slate-400 font-medium py-3">Bot Score</th>
//                   <th className="text-left text-slate-400 font-medium py-3">Status</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {recentAuctions.map((auction, index) => (
//                   <tr key={index} className="border-b border-slate-700/30 hover:bg-slate-700/20 transition-colors">
//                     <td className="py-4">
//                       <div className="font-medium text-white">{auction.name}</div>
//                     </td>
//                     <td className="py-4">
//                       <div className="text-green-400 font-semibold">{auction.raised}</div>
//                     </td>
//                     <td className="py-4">
//                       <div className="text-slate-300">{auction.participants.toLocaleString()}</div>
//                     </td>
//                     <td className="py-4">
//                       <div className="text-purple-400 font-semibold">{auction.botScore}%</div>
//                     </td>
//                     <td className="py-4">
//                       <span className={`px-3 py-1 text-xs font-medium rounded-full ${
//                         auction.status === 'Successful'
//                           ? 'text-green-400 bg-green-400/10 border border-green-400/30'
//                           : 'text-blue-400 bg-blue-400/10 border border-blue-400/30'
//                       }`}>
//                         {auction.status}
//                       </span>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>

//         {/* Comparison with Traditional IDOs */}
//         <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
//           <h3 className="text-xl font-semibold text-white mb-6">vs Traditional IDO Platforms</h3>
          
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//             <div className="text-center">
//               <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-6 mb-4">
//                 <div className="text-3xl font-bold text-red-400 mb-2">$127</div>
//                 <div className="text-slate-300 text-sm">Traditional Avg Gas Cost</div>
//               </div>
//               <div className="text-red-400 text-sm">vs</div>
//               <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-6 mt-4">
//                 <div className="text-3xl font-bold text-green-400 mb-2">$0.42</div>
//                 <div className="text-slate-300 text-sm">FairLaunchX Avg Gas Cost</div>
//               </div>
//             </div>
            
//             <div className="text-center">
//               <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-6 mb-4">
//                 <div className="text-3xl font-bold text-red-400 mb-2">73%</div>
//                 <div className="text-slate-300 text-sm">Bot Allocation Rate</div>
//               </div>
//               <div className="text-red-400 text-sm">vs</div>
//               <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-6 mt-4">
//                 <div className="text-3xl font-bold text-green-400 mb-2">0%</div>
//                 <div className="text-slate-300 text-sm">FairLaunchX Bot Success</div>
//               </div>
//             </div>
            
//             <div className="text-center">
//               <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-6 mb-4">
//                 <div className="text-3xl font-bold text-red-400 mb-2">2-4 weeks</div>
//                 <div className="text-slate-300 text-sm">Liquidity Delay</div>
//               </div>
//               <div className="text-red-400 text-sm">vs</div>
//               <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-6 mt-4">
//                 <div className="text-3xl font-bold text-green-400 mb-2">Instant</div>
//                 <div className="text-slate-300 text-sm">FairLaunchX Liquidity</div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AnalyticsPage;

// import React from 'react';
// import { BarChart3, TrendingUp, Shield, Users, DollarSign, Zap, Activity, Target } from 'lucide-react';

// const AnalyticsPage = () => {
//   // Color scheme constants
//   const COLORS = {
//     primary: 'bg-[#2930d7]',      // Deep blue from "bathom"
//     accent: 'bg-[#be0e66]',       // Vibrant pink from "BEVELGOME"
//     background: 'bg-[#0a0a1a]',   // Dark navy background
//     card: 'bg-[#161632]',         // Slightly lighter card background
//     textPrimary: 'text-[#e0e0ff]',
//     textSecondary: 'text-[#a0a0d0]',
//   };

//   const stats = [
//     { 
//       label: 'Total Value Locked', 
//       value: '$12.4M', 
//       change: '+23.5%', 
//       icon: DollarSign,
//       color: 'text-[#4dabf7]'  // Soft blue
//     },
//     { 
//       label: 'Active Participants', 
//       value: '3,247', 
//       change: '+15.2%', 
//       icon: Users,
//       color: 'text-[#be0e66]'  // Vibrant pink
//     },
//     { 
//       label: 'Bot Resistance Score', 
//       value: '98.5%', 
//       change: '+2.1%', 
//       icon: Shield,
//       color: 'text-[#9c36b5]'  // Purple
//     },
//     { 
//       label: 'Avg Gas Cost', 
//       value: '$0.42', 
//       change: '-67.3%', 
//       icon: Zap,
//       color: 'text-[#fcc419]'  // Gold
//     }
//   ];

//   return (
//     <div className={`min-h-screen py-8 px-4 ${COLORS.background} ${COLORS.textPrimary}`}>
//       <div className="max-w-7xl mx-auto">
//         {/* Header */}
//         <div className="mb-8">
//           <h1 className="text-4xl font-bold mb-4">Platform Analytics</h1>
//           <p className={`text-xl ${COLORS.textSecondary}`}>
//             Real-time insights into auction performance
//           </p>
//         </div>

//         {/* Key Metrics */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
//           {stats.map((stat, index) => (
//             <div 
//               key={index} 
//               className={`${COLORS.card} rounded-2xl p-6 border border-[#2930d7]/30 hover:border-[#be0e66]/50 transition-all`}
//             >
//               <div className="flex items-center justify-between mb-4">
//                 <div className={`w-12 h-12 ${COLORS.primary}/20 rounded-xl flex items-center justify-center`}>
//                   <stat.icon className={`w-6 h-6 ${stat.color}`} />
//                 </div>
//                 <span className={`text-sm font-medium px-2 py-1 rounded-full ${stat.change.startsWith('+') ? 'bg-green-900/30 text-green-400' : 'bg-red-900/30 text-red-400'}`}>
//                   {stat.change}
//                 </span>
//               </div>
//               <div className="text-2xl font-bold mb-1">{stat.value}</div>
//               <div className={`text-sm ${COLORS.textSecondary}`}>{stat.label}</div>
//             </div>
//           ))}
//         </div>

//         {/* Example Chart Section (Add your charts here) */}
//         <div className={`${COLORS.card} rounded-2xl p-6 mb-8 border border-[#2930d7]/30`}>
//           <h3 className="text-xl font-semibold mb-6">Monthly Performance</h3>
//           <div className={`h-64 ${COLORS.background}/50 rounded-lg flex items-center justify-center ${COLORS.textSecondary}`}>
//             {/* Placeholder for chart (e.g., Recharts) */}
//             <BarChart3 className="w-12 h-12 opacity-30" />
//             <span className="ml-2">Interactive chart will go here</span>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AnalyticsPage;












import React from 'react';
import { BarChart3, TrendingUp, Shield, Users, DollarSign, Zap, Activity, Target } from 'lucide-react';

const AnalyticsPage = () => {
  const stats = [
    { 
      label: 'Total Value Locked', 
      value: '$12.4M', 
      change: '+23.5%', 
      changeType: 'positive',
      icon: DollarSign,
      color: 'text-emerald-400'
    },
    { 
      label: 'Active Participants', 
      value: '3,247', 
      change: '+15.2%', 
      changeType: 'positive',
      icon: Users,
      color: 'text-teal-400'
    },
    { 
      label: 'Bot Resistance Score', 
      value: '98.5%', 
      change: '+2.1%', 
      changeType: 'positive',
      icon: Shield,
      color: 'text-gold-500'
    },
    { 
      label: 'Avg Gas Cost', 
      value: '$0.42', 
      change: '-67.3%', 
      changeType: 'positive',
      icon: Zap,
      color: 'text-orange-400'
    }
  ];

  const recentAuctions = [
    { name: 'DefiProtocol', raised: '$1.25M', participants: 847, botScore: 98, status: 'Successful' },
    { name: 'GreenEnergy', raised: '$2.1M', participants: 1247, botScore: 99, status: 'Successful' },
    { name: 'MetaVerse', raised: '$890K', participants: 623, botScore: 96, status: 'Active' },
    { name: 'AIChain', raised: '$1.67M', participants: 932, botScore: 97, status: 'Successful' },
  ];

  const monthlyData = [
    { month: 'Jan', auctions: 8, raised: 2.1, participants: 1200 },
    { month: 'Feb', auctions: 12, raised: 3.4, participants: 1800 },
    { month: 'Mar', auctions: 15, raised: 4.2, participants: 2100 },
    { month: 'Apr', auctions: 18, raised: 5.8, participants: 2650 },
    { month: 'May', auctions: 22, raised: 7.1, participants: 3100 },
    { month: 'Jun', auctions: 25, raised: 8.9, participants: 3600 },
  ];

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-900 to-teal-900/10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">Platform Analytics</h1>
          <p className="text-xl text-slate-300">
            Real-time insights into auction performance, bot resistance, and platform metrics
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-slate-800/70 backdrop-blur-sm border border-slate-700/70 rounded-2xl p-6 hover:border-teal-500/50 transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 bg-teal-600/20 rounded-xl flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <span className={`text-sm font-medium px-2 py-1 rounded-full ${
                    stat.changeType === 'positive' 
                      ? 'text-emerald-400 bg-emerald-400/10' 
                      : 'text-red-400 bg-red-400/10'
                  }`}>
                    {stat.change}
                  </span>
                </div>
                <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-slate-400">{stat.label}</div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Monthly Performance Chart */}
          <div className="bg-slate-800/70 backdrop-blur-sm border border-slate-700/70 rounded-2xl p-6">
            <h3 className="text-xl font-semibold text-white mb-6">Monthly Performance</h3>
            <div className="space-y-4">
              {monthlyData.map((data, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-slate-700/30 rounded-xl hover:bg-teal-900/20 transition-colors">
                  <div className="flex items-center space-x-4">
                    <div className="text-white font-medium w-12">{data.month}</div>
                    <div>
                      <div className="text-white font-semibold">{data.auctions} Auctions</div>
                      <div className="text-sm text-slate-400">{data.participants.toLocaleString()} participants</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-emerald-400 font-semibold">${data.raised}M</div>
                    <div className="text-xs text-slate-500">Raised</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bot Resistance Metrics */}
          <div className="bg-slate-800/70 backdrop-blur-sm border border-slate-700/70 rounded-2xl p-6">
            <h3 className="text-xl font-semibold text-white mb-6">Bot Resistance Analysis</h3>
            <div className="space-y-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-gold-500 mb-2">98.5%</div>
                <div className="text-slate-300">Average Bot Resistance Score</div>
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-slate-300">Successful Bot Attacks</span>
                  <span className="text-red-400 font-semibold">0</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-300">Failed Bot Attempts</span>
                  <span className="text-emerald-400 font-semibold">1,247</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-300">Gas Wars Prevented</span>
                  <span className="text-teal-400 font-semibold">100%</span>
                </div>
              </div>
              
              <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Shield className="w-5 h-5 text-emerald-400" />
                  <span className="text-emerald-400 font-medium">Security Status: Excellent</span>
                </div>
                <p className="text-sm text-slate-300">
                  Zero successful bot attacks detected across all auctions. Batch auction mechanism 
                  successfully prevents MEV extraction and gas wars.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Auctions Table */}
        <div className="bg-slate-800/70 backdrop-blur-sm border border-slate-700/70 rounded-2xl p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-white">Recent Auctions</h3>
            <button className="text-teal-400 hover:text-teal-300 text-sm font-medium">
              View All
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700/50">
                  <th className="text-left text-slate-400 font-medium py-3">Project</th>
                  <th className="text-left text-slate-400 font-medium py-3">Amount Raised</th>
                  <th className="text-left text-slate-400 font-medium py-3">Participants</th>
                  <th className="text-left text-slate-400 font-medium py-3">Bot Score</th>
                  <th className="text-left text-slate-400 font-medium py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentAuctions.map((auction, index) => (
                  <tr key={index} className="border-b border-slate-700/30 hover:bg-slate-700/20 transition-colors">
                    <td className="py-4">
                      <div className="font-medium text-white">{auction.name}</div>
                    </td>
                    <td className="py-4">
                      <div className="text-emerald-400 font-semibold">{auction.raised}</div>
                    </td>
                    <td className="py-4">
                      <div className="text-slate-300">{auction.participants.toLocaleString()}</div>
                    </td>
                    <td className="py-4">
                      <div className="text-gold-500 font-semibold">{auction.botScore}%</div>
                    </td>
                    <td className="py-4">
                      <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                        auction.status === 'Successful'
                          ? 'text-emerald-400 bg-emerald-400/10 border border-emerald-400/30'
                          : 'text-teal-400 bg-teal-400/10 border border-teal-400/30'
                      }`}>
                        {auction.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Comparison with Traditional IDOs */}
        <div className="bg-slate-800/70 backdrop-blur-sm border border-slate-700/70 rounded-2xl p-6">
          <h3 className="text-xl font-semibold text-white mb-6">vs Traditional IDO Platforms</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-6 mb-4">
                <div className="text-3xl font-bold text-red-400 mb-2">$127</div>
                <div className="text-slate-300 text-sm">Traditional Avg Gas Cost</div>
              </div>
              <div className="text-red-400 text-sm">vs</div>
              <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-6 mt-4">
                <div className="text-3xl font-bold text-emerald-400 mb-2">$0.42</div>
                <div className="text-slate-300 text-sm">FairLaunchX Avg Gas Cost</div>
              </div>
            </div>
            
            <div className="text-center">
              <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-6 mb-4">
                <div className="text-3xl font-bold text-red-400 mb-2">73%</div>
                <div className="text-slate-300 text-sm">Bot Allocation Rate</div>
              </div>
              <div className="text-red-400 text-sm">vs</div>
              <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-6 mt-4">
                <div className="text-3xl font-bold text-emerald-400 mb-2">0%</div>
                <div className="text-slate-300 text-sm">FairLaunchX Bot Success</div>
              </div>
            </div>
            
            <div className="text-center">
              <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-6 mb-4">
                <div className="text-3xl font-bold text-red-400 mb-2">2-4 weeks</div>
                <div className="text-slate-300 text-sm">Liquidity Delay</div>
              </div>
              <div className="text-red-400 text-sm">vs</div>
              <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-6 mt-4">
                <div className="text-3xl font-bold text-emerald-400 mb-2">Instant</div>
                <div className="text-slate-300 text-sm">FairLaunchX Liquidity</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;