// import React from 'react';
// import { Wallet, AlertCircle, CheckCircle, ExternalLink } from 'lucide-react';
// import { useWallet } from '../hooks/useWallet';

// const WalletButton: React.FC = () => {
//   const { 
//     isConnected, 
//     address, 
//     balance, 
//     chainId, 
//     isLoading, 
//     error, 
//     connectWallet, 
//     disconnectWallet, 
//     switchToArchway 
//   } = useWallet();

//   const formatAddress = (addr: string) => {
//     return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
//   };

//   const isArchway = chainId === 830;

//   if (isConnected && address) {
//     return (
//       <div className="relative group">
//         <button className="flex items-center space-x-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-all duration-200 transform hover:scale-105">
//           <div className="flex items-center space-x-2">
//             <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
//             <Wallet className="w-4 h-4" />
//             <div className="text-left">
//               <div className="text-sm">{formatAddress(address)}</div>
//               {balance && (
//                 <div className="text-xs opacity-80">{balance} {isArchway ? 'ARCH' : 'ETH'}</div>
//               )}
//             </div>
//           </div>
//         </button>

//         {/* Dropdown Menu */}
//         <div className="absolute right-0 top-full mt-2 w-80 bg-slate-800 border border-slate-700 rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
//           <div className="p-4">
//             {/* Wallet Info */}
//             <div className="mb-4">
//               <div className="flex items-center justify-between mb-2">
//                 <span className="text-sm text-slate-400">Connected Wallet</span>
//                 <div className="flex items-center space-x-1">
//                   <CheckCircle className="w-4 h-4 text-green-400" />
//                   <span className="text-xs text-green-400">Connected</span>
//                 </div>
//               </div>
//               <div className="text-white font-mono text-sm bg-slate-700/50 px-3 py-2 rounded-lg">
//                 {address}
//               </div>
//             </div>

//             {/* Network Status */}
//             <div className="mb-4">
//               <div className="flex items-center justify-between mb-2">
//                 <span className="text-sm text-slate-400">Network</span>
//                 {!isArchway && (
//                   <button
//                     onClick={switchToArchway}
//                     className="text-xs text-orange-400 hover:text-orange-300 flex items-center space-x-1"
//                   >
//                     <span>Switch to Archway</span>
//                     <ExternalLink className="w-3 h-3" />
//                   </button>
//                 )}
//               </div>
//               <div className={`flex items-center space-x-2 px-3 py-2 rounded-lg ${
//                 isArchway 
//                   ? 'bg-green-500/10 border border-green-500/30' 
//                   : 'bg-orange-500/10 border border-orange-500/30'
//               }`}>
//                 <div className={`w-2 h-2 rounded-full ${
//                   isArchway ? 'bg-green-400' : 'bg-orange-400'
//                 }`}></div>
//                 <span className={`text-sm ${
//                   isArchway ? 'text-green-400' : 'text-orange-400'
//                 }`}>
//                   {isArchway ? 'Archway Mainnet' : `Chain ID: ${chainId}`}
//                 </span>
//               </div>
//             </div>

//             {/* Balance */}
//             {balance && (
//               <div className="mb-4">
//                 <div className="text-sm text-slate-400 mb-2">Balance</div>
//                 <div className="text-lg font-semibold text-white">
//                   {balance} {isArchway ? 'ARCH' : 'ETH'}
//                 </div>
//               </div>
//             )}

//             {/* Actions */}
//             <div className="space-y-2">
//               <button
//                 onClick={() => window.open(`https://www.mintscan.io/archway/account/${address}`, '_blank')}
//                 className="w-full flex items-center justify-center space-x-2 bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg text-sm transition-colors"
//               >
//                 <ExternalLink className="w-4 h-4" />
//                 <span>View on Explorer</span>
//               </button>
//               <button
//                 onClick={disconnectWallet}
//                 className="w-full bg-red-600/20 hover:bg-red-600/30 text-red-400 px-4 py-2 rounded-lg text-sm transition-colors"
//               >
//                 Disconnect Wallet
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="relative">
//       <button
//         onClick={connectWallet}
//         disabled={isLoading}
//         className="flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 disabled:from-slate-600 disabled:to-slate-600 text-white px-4 py-2 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 disabled:transform-none disabled:cursor-not-allowed"
//       >
//         {isLoading ? (
//           <>
//             <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
//             <span>Connecting...</span>
//           </>
//         ) : (
//           <>
//             <Wallet className="w-4 h-4" />
//             <span>Connect Wallet</span>
//           </>
//         )}
//       </button>

//       {/* Error Message */}
//       {error && (
//         <div className="absolute top-full left-0 right-0 mt-2 p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
//           <div className="flex items-start space-x-2">
//             <AlertCircle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
//             <div className="text-sm text-red-300">{error}</div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default WalletButton;

import React from 'react';
import { Wallet, AlertCircle, CheckCircle, ExternalLink } from 'lucide-react';
import { useWallet } from '../hooks/useWallet';

const WalletButton: React.FC = () => {
  const { 
    isConnected, 
    address, 
    balance, 
    chainId, 
    isLoading, 
    error, 
    connectWallet, 
    disconnectWallet, 
    switchToArchway 
  } = useWallet();

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  const isArchway = chainId === 830;

  if (isConnected && address) {
    return (
      <div className="relative group">
        <button className="flex items-center space-x-3 bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-500 hover:to-teal-600 text-white px-4 py-2 rounded-xl font-medium transition-all duration-200 shadow-lg hover:shadow-teal-500/20">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
            <Wallet className="w-4 h-4" />
            <div className="text-left">
              <div className="text-sm">{formatAddress(address)}</div>
              {balance && (
                <div className="text-xs opacity-80">{balance} {isArchway ? 'ARCH' : 'ETH'}</div>
              )}
            </div>
          </div>
        </button>

        {/* Dropdown Menu */}
        <div className="absolute right-0 top-full mt-2 w-80 bg-slate-800 border border-slate-700 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 backdrop-blur-sm">
          <div className="p-4">
            {/* Wallet Info */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-slate-400">Connected Wallet</span>
                <div className="flex items-center space-x-1">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs text-emerald-400">Connected</span>
                </div>
              </div>
              <div className="text-white font-mono text-sm bg-slate-700/50 px-3 py-2 rounded-lg border border-slate-700">
                {address}
              </div>
            </div>

            {/* Network Status */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-slate-400">Network</span>
                {!isArchway && (
                  <button
                    onClick={switchToArchway}
                    className="text-xs text-gold-500 hover:text-gold-400 flex items-center space-x-1"
                  >
                    <span>Switch to Archway</span>
                    <ExternalLink className="w-3 h-3" />
                  </button>
                )}
              </div>
              <div className={`flex items-center space-x-2 px-3 py-2 rounded-lg border ${
                isArchway 
                  ? 'bg-emerald-500/10 border-emerald-500/30' 
                  : 'bg-gold-500/10 border-gold-500/30'
              }`}>
                <div className={`w-2 h-2 rounded-full ${
                  isArchway ? 'bg-emerald-400' : 'bg-gold-500'
                }`}></div>
                <span className={`text-sm ${
                  isArchway ? 'text-emerald-400' : 'text-gold-500'
                }`}>
                  {isArchway ? 'Archway Mainnet' : `Chain ID: ${chainId}`}
                </span>
              </div>
            </div>

            {/* Balance */}
            {balance && (
              <div className="mb-4">
                <div className="text-sm text-slate-400 mb-2">Balance</div>
                <div className="text-lg font-semibold text-white">
                  {balance} <span className="text-teal-300">{isArchway ? 'ARCH' : 'ETH'}</span>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="space-y-2">
              <button
                onClick={() => window.open(`https://www.mintscan.io/archway/account/${address}`, '_blank')}
                className="w-full flex items-center justify-center space-x-2 bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg text-sm transition-colors border border-slate-700"
              >
                <ExternalLink className="w-4 h-4" />
                <span>View on Explorer</span>
              </button>
              <button
                onClick={disconnectWallet}
                className="w-full bg-red-600/20 hover:bg-red-600/30 text-red-400 px-4 py-2 rounded-lg text-sm transition-colors border border-red-500/30"
              >
                Disconnect Wallet
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      <button
        onClick={connectWallet}
        disabled={isLoading}
        className="flex items-center space-x-2 bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-500 hover:to-teal-600 disabled:from-slate-700 disabled:to-slate-700 text-white px-4 py-2 rounded-xl font-medium transition-all duration-200 shadow-lg hover:shadow-teal-500/20 disabled:shadow-none disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <>
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            <span>Connecting...</span>
          </>
        ) : (
          <>
            <Wallet className="w-4 h-4" />
            <span>Connect Wallet</span>
          </>
        )}
      </button>

      {/* Error Message */}
      {error && (
        <div className="absolute top-full left-0 right-0 mt-2 p-3 bg-red-500/10 border border-red-500/30 rounded-lg backdrop-blur-sm">
          <div className="flex items-start space-x-2">
            <AlertCircle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
            <div className="text-sm text-red-300">{error}</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WalletButton;