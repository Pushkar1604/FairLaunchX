// import React, { useState } from 'react';
// import { Rocket, Upload, Calendar, DollarSign, Users, Shield, AlertCircle, CheckCircle } from 'lucide-react';

// const LaunchPage = () => {
//   const [step, setStep] = useState(1);
//   const [formData, setFormData] = useState({
//     projectName: '',
//     tokenSymbol: '',
//     description: '',
//     category: '',
//     totalTokens: '',
//     minRaise: '',
//     maxRaise: '',
//     auctionDuration: '48',
//     teamTokens: '',
//     vestingPeriod: '12',
//     website: '',
//     whitepaper: '',
//     social: {
//       twitter: '',
//       discord: '',
//       telegram: ''
//     }
//   });

//   const categories = ['DeFi', 'Gaming', 'NFT', 'Infrastructure', 'Sustainability', 'AI', 'Social'];

//   const handleInputChange = (e: React.TargetEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
//     const { name, value } = e.target;
//     if (name.includes('.')) {
//       const [parent, child] = name.split('.');
//       setFormData(prev => ({
//         ...prev,
//         [parent]: {
//           ...prev[parent as keyof typeof prev] as any,
//           [child]: value
//         }
//       }));
//     } else {
//       setFormData(prev => ({ ...prev, [name]: value }));
//     }
//   };

//   const nextStep = () => setStep(prev => Math.min(prev + 1, 4));
//   const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

//   const renderStepContent = () => {
//     switch (step) {
//       case 1:
//         return (
//           <div className="space-y-6">
//             <h2 className="text-2xl font-bold text-white mb-6">Project Information</h2>
            
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div>
//                 <label className="block text-sm font-medium text-slate-300 mb-2">
//                   Project Name *
//                 </label>
//                 <input
//                   type="text"
//                   name="projectName"
//                   value={formData.projectName}
//                   onChange={handleInputChange}
//                   className="w-full bg-slate-700 border border-slate-600 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-purple-500"
//                   placeholder="Enter project name"
//                 />
//               </div>
              
//               <div>
//                 <label className="block text-sm font-medium text-slate-300 mb-2">
//                   Token Symbol *
//                 </label>
//                 <input
//                   type="text"
//                   name="tokenSymbol"
//                   value={formData.tokenSymbol}
//                   onChange={handleInputChange}
//                   className="w-full bg-slate-700 border border-slate-600 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-purple-500"
//                   placeholder="e.g., TOKEN"
//                 />
//               </div>
//             </div>
            
//             <div>
//               <label className="block text-sm font-medium text-slate-300 mb-2">
//                 Category *
//               </label>
//               <select
//                 name="category"
//                 value={formData.category}
//                 onChange={handleInputChange}
//                 className="w-full bg-slate-700 border border-slate-600 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-purple-500"
//               >
//                 <option value="">Select category</option>
//                 {categories.map(cat => (
//                   <option key={cat} value={cat}>{cat}</option>
//                 ))}
//               </select>
//             </div>
            
//             <div>
//               <label className="block text-sm font-medium text-slate-300 mb-2">
//                 Project Description *
//               </label>
//               <textarea
//                 name="description"
//                 value={formData.description}
//                 onChange={handleInputChange}
//                 rows={4}
//                 className="w-full bg-slate-700 border border-slate-600 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-purple-500"
//                 placeholder="Describe your project, its goals, and unique value proposition..."
//               />
//             </div>
//           </div>
//         );
      
//       case 2:
//         return (
//           <div className="space-y-6">
//             <h2 className="text-2xl font-bold text-white mb-6">Auction Parameters</h2>
            
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div>
//                 <label className="block text-sm font-medium text-slate-300 mb-2">
//                   Total Tokens for Sale *
//                 </label>
//                 <input
//                   type="number"
//                   name="totalTokens"
//                   value={formData.totalTokens}
//                   onChange={handleInputChange}
//                   className="w-full bg-slate-700 border border-slate-600 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-purple-500"
//                   placeholder="1000000"
//                 />
//               </div>
              
//               <div>
//                 <label className="block text-sm font-medium text-slate-300 mb-2">
//                   Auction Duration (hours) *
//                 </label>
//                 <select
//                   name="auctionDuration"
//                   value={formData.auctionDuration}
//                   onChange={handleInputChange}
//                   className="w-full bg-slate-700 border border-slate-600 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-purple-500"
//                 >
//                   <option value="24">24 hours</option>
//                   <option value="48">48 hours</option>
//                   <option value="72">72 hours</option>
//                 </select>
//               </div>
//             </div>
            
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div>
//                 <label className="block text-sm font-medium text-slate-300 mb-2">
//                   Minimum Raise (USD) *
//                 </label>
//                 <input
//                   type="number"
//                   name="minRaise"
//                   value={formData.minRaise}
//                   onChange={handleInputChange}
//                   className="w-full bg-slate-700 border border-slate-600 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-purple-500"
//                   placeholder="50000"
//                 />
//               </div>
              
//               <div>
//                 <label className="block text-sm font-medium text-slate-300 mb-2">
//                   Maximum Raise (USD) *
//                 </label>
//                 <input
//                   type="number"
//                   name="maxRaise"
//                   value={formData.maxRaise}
//                   onChange={handleInputChange}
//                   className="w-full bg-slate-700 border border-slate-600 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-purple-500"
//                   placeholder="500000"
//                 />
//               </div>
//             </div>
            
//             <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4">
//               <div className="flex items-start space-x-3">
//                 <AlertCircle className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
//                 <div className="text-blue-300 text-sm">
//                   <p className="font-medium mb-1">Batch Auction Mechanism</p>
//                   <p>All bids are collected during the auction period. The final price is determined by the lowest bid that clears all tokens, ensuring fair price discovery and bot resistance.</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         );
      
//       case 3:
//         return (
//           <div className="space-y-6">
//             <h2 className="text-2xl font-bold text-white mb-6">Tokenomics & Vesting</h2>
            
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div>
//                 <label className="block text-sm font-medium text-slate-300 mb-2">
//                   Team Tokens (% of total) *
//                 </label>
//                 <input
//                   type="number"
//                   name="teamTokens"
//                   value={formData.teamTokens}
//                   onChange={handleInputChange}
//                   className="w-full bg-slate-700 border border-slate-600 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-purple-500"
//                   placeholder="20"
//                   max="50"
//                 />
//               </div>
              
//               <div>
//                 <label className="block text-sm font-medium text-slate-300 mb-2">
//                   Vesting Period (months) *
//                 </label>
//                 <select
//                   name="vestingPeriod"
//                   value={formData.vestingPeriod}
//                   onChange={handleInputChange}
//                   className="w-full bg-slate-700 border border-slate-600 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-purple-500"
//                 >
//                   <option value="6">6 months</option>
//                   <option value="12">12 months</option>
//                   <option value="18">18 months</option>
//                   <option value="24">24 months</option>
//                 </select>
//               </div>
//             </div>
            
//             <div className="bg-slate-700/30 rounded-xl p-6">
//               <h3 className="text-lg font-semibold text-white mb-4">Token Distribution Preview</h3>
//               <div className="space-y-3">
//                 <div className="flex justify-between items-center">
//                   <span className="text-slate-300">Public Sale</span>
//                   <span className="text-white font-medium">{100 - parseInt(formData.teamTokens || '0')}%</span>
//                 </div>
//                 <div className="flex justify-between items-center">
//                   <span className="text-slate-300">Team (Vested)</span>
//                   <span className="text-white font-medium">{formData.teamTokens || 0}%</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         );
      
//       case 4:
//         return (
//           <div className="space-y-6">
//             <h2 className="text-2xl font-bold text-white mb-6">Project Links & Assets</h2>
            
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div>
//                 <label className="block text-sm font-medium text-slate-300 mb-2">
//                   Website URL
//                 </label>
//                 <input
//                   type="url"
//                   name="website"
//                   value={formData.website}
//                   onChange={handleInputChange}
//                   className="w-full bg-slate-700 border border-slate-600 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-purple-500"
//                   placeholder="https://yourproject.com"
//                 />
//               </div>
              
//               <div>
//                 <label className="block text-sm font-medium text-slate-300 mb-2">
//                   Whitepaper URL
//                 </label>
//                 <input
//                   type="url"
//                   name="whitepaper"
//                   value={formData.whitepaper}
//                   onChange={handleInputChange}
//                   className="w-full bg-slate-700 border border-slate-600 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-purple-500"
//                   placeholder="https://docs.yourproject.com"
//                 />
//               </div>
//             </div>
            
//             <div className="space-y-4">
//               <h3 className="text-lg font-semibold text-white">Social Media</h3>
              
//               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                 <div>
//                   <label className="block text-sm font-medium text-slate-300 mb-2">
//                     Twitter
//                   </label>
//                   <input
//                     type="text"
//                     name="social.twitter"
//                     value={formData.social.twitter}
//                     onChange={handleInputChange}
//                     className="w-full bg-slate-700 border border-slate-600 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-purple-500"
//                     placeholder="@yourproject"
//                   />
//                 </div>
                
//                 <div>
//                   <label className="block text-sm font-medium text-slate-300 mb-2">
//                     Discord
//                   </label>
//                   <input
//                     type="text"
//                     name="social.discord"
//                     value={formData.social.discord}
//                     onChange={handleInputChange}
//                     className="w-full bg-slate-700 border border-slate-600 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-purple-500"
//                     placeholder="discord.gg/yourproject"
//                   />
//                 </div>
                
//                 <div>
//                   <label className="block text-sm font-medium text-slate-300 mb-2">
//                     Telegram
//                   </label>
//                   <input
//                     type="text"
//                     name="social.telegram"
//                     value={formData.social.telegram}
//                     onChange={handleInputChange}
//                     className="w-full bg-slate-700 border border-slate-600 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-purple-500"
//                     placeholder="t.me/yourproject"
//                   />
//                 </div>
//               </div>
//             </div>
            
//             <div>
//               <label className="block text-sm font-medium text-slate-300 mb-2">
//                 Project Logo
//               </label>
//               <div className="border-2 border-dashed border-slate-600 rounded-xl p-8 text-center hover:border-purple-500 transition-colors cursor-pointer">
//                 <Upload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
//                 <p className="text-slate-300 mb-2">Click to upload logo</p>
//                 <p className="text-sm text-slate-500">PNG, JPG up to 2MB (400x400px recommended)</p>
//               </div>
//             </div>
//           </div>
//         );
      
//       default:
//         return null;
//     }
//   };

//   return (
//     <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-4xl mx-auto">
//         {/* Header */}
//         <div className="text-center mb-8">
//           <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl mb-4">
//             <Rocket className="w-8 h-8 text-white" />
//           </div>
//           <h1 className="text-4xl font-bold text-white mb-4">Launch Your Project</h1>
//           <p className="text-xl text-slate-300 max-w-2xl mx-auto">
//             Create a fair, bot-resistant token launch with instant liquidity using Archway's ADO technology
//           </p>
//         </div>

//         {/* Progress Steps */}
//         <div className="mb-8">
//           <div className="flex items-center justify-center space-x-4">
//             {[1, 2, 3, 4].map((stepNumber) => (
//               <div key={stepNumber} className="flex items-center">
//                 <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
//                   stepNumber <= step 
//                     ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white' 
//                     : 'bg-slate-700 text-slate-400'
//                 }`}>
//                   {stepNumber < step ? <CheckCircle className="w-5 h-5" /> : stepNumber}
//                 </div>
//                 {stepNumber < 4 && (
//                   <div className={`w-16 h-1 ml-4 transition-colors ${
//                     stepNumber < step ? 'bg-gradient-to-r from-purple-500 to-blue-500' : 'bg-slate-700'
//                   }`} />
//                 )}
//               </div>
//             ))}
//           </div>
          
//           <div className="flex justify-center mt-4">
//             <div className="text-center">
//               <div className="text-white font-medium">
//                 Step {step} of 4
//               </div>
//               <div className="text-sm text-slate-400">
//                 {step === 1 && 'Project Information'}
//                 {step === 2 && 'Auction Parameters'}
//                 {step === 3 && 'Tokenomics & Vesting'}
//                 {step === 4 && 'Project Links & Assets'}
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Form */}
//         <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8">
//           {renderStepContent()}
          
//           {/* Navigation */}
//           <div className="flex justify-between items-center mt-8 pt-6 border-t border-slate-700/50">
//             <button
//               onClick={prevStep}
//               disabled={step === 1}
//               className={`px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
//                 step === 1
//                   ? 'bg-slate-700 text-slate-500 cursor-not-allowed'
//                   : 'bg-slate-700 text-white hover:bg-slate-600'
//               }`}
//             >
//               Previous
//             </button>
            
//             {step < 4 ? (
//               <button
//                 onClick={nextStep}
//                 className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-medium rounded-xl transition-all duration-200 transform hover:scale-105"
//               >
//                 Next Step
//               </button>
//             ) : (
//               <button className="px-8 py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-medium rounded-xl transition-all duration-200 transform hover:scale-105">
//                 Submit for Review
//               </button>
//             )}
//           </div>
//         </div>

//         {/* Info Panel */}
//         <div className="mt-8 bg-purple-500/10 border border-purple-500/30 rounded-2xl p-6">
//           <h3 className="text-lg font-semibold text-purple-300 mb-3">Why Choose FairLaunchX?</h3>
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
//             <div className="flex items-center space-x-2">
//               <Shield className="w-5 h-5 text-purple-400" />
//               <span className="text-slate-300">Bot-resistant auctions</span>
//             </div>
//             <div className="flex items-center space-x-2">
//               <DollarSign className="w-5 h-5 text-green-400" />
//               <span className="text-slate-300">Instant liquidity</span>
//             </div>
//             <div className="flex items-center space-x-2">
//               <Users className="w-5 h-5 text-blue-400" />
//               <span className="text-slate-300">Fair price discovery</span>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default LaunchPage;

import React, { useState } from 'react';
import { Rocket, Upload, Calendar, DollarSign, Users, Shield, AlertCircle, CheckCircle } from 'lucide-react';

const LaunchPage = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    projectName: '',
    tokenSymbol: '',
    description: '',
    category: '',
    totalTokens: '',
    minRaise: '',
    maxRaise: '',
    auctionDuration: '48',
    teamTokens: '',
    vestingPeriod: '12',
    website: '',
    whitepaper: '',
    social: {
      twitter: '',
      discord: '',
      telegram: ''
    }
  });

  const categories = ['DeFi', 'Gaming', 'NFT', 'Infrastructure', 'Sustainability', 'AI', 'Social'];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent as keyof typeof prev] as any,
          [child]: value
        }
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const nextStep = () => setStep(prev => Math.min(prev + 1, 4));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white mb-6">Project Information</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Project Name *
                </label>
                <input
                  type="text"
                  name="projectName"
                  value={formData.projectName}
                  onChange={handleInputChange}
                  className="w-full bg-slate-800 border border-slate-700 text-white px-4 py-3 rounded-xl focus:outline-none focus:ring-1 focus:ring-teal-500 focus:border-teal-500"
                  placeholder="Enter project name"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Token Symbol *
                </label>
                <input
                  type="text"
                  name="tokenSymbol"
                  value={formData.tokenSymbol}
                  onChange={handleInputChange}
                  className="w-full bg-slate-800 border border-slate-700 text-white px-4 py-3 rounded-xl focus:outline-none focus:ring-1 focus:ring-teal-500 focus:border-teal-500"
                  placeholder="e.g., TOKEN"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Category *
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className="w-full bg-slate-800 border border-slate-700 text-white px-4 py-3 rounded-xl focus:outline-none focus:ring-1 focus:ring-teal-500 focus:border-teal-500"
              >
                <option value="">Select category</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Project Description *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={4}
                className="w-full bg-slate-800 border border-slate-700 text-white px-4 py-3 rounded-xl focus:outline-none focus:ring-1 focus:ring-teal-500 focus:border-teal-500"
                placeholder="Describe your project, its goals, and unique value proposition..."
              />
            </div>
          </div>
        );
      
      case 2:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white mb-6">Auction Parameters</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Total Tokens for Sale *
                </label>
                <input
                  type="number"
                  name="totalTokens"
                  value={formData.totalTokens}
                  onChange={handleInputChange}
                  className="w-full bg-slate-800 border border-slate-700 text-white px-4 py-3 rounded-xl focus:outline-none focus:ring-1 focus:ring-teal-500 focus:border-teal-500"
                  placeholder="1000000"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Auction Duration (hours) *
                </label>
                <select
                  name="auctionDuration"
                  value={formData.auctionDuration}
                  onChange={handleInputChange}
                  className="w-full bg-slate-800 border border-slate-700 text-white px-4 py-3 rounded-xl focus:outline-none focus:ring-1 focus:ring-teal-500 focus:border-teal-500"
                >
                  <option value="24">24 hours</option>
                  <option value="48">48 hours</option>
                  <option value="72">72 hours</option>
                </select>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Minimum Raise (USD) *
                </label>
                <input
                  type="number"
                  name="minRaise"
                  value={formData.minRaise}
                  onChange={handleInputChange}
                  className="w-full bg-slate-800 border border-slate-700 text-white px-4 py-3 rounded-xl focus:outline-none focus:ring-1 focus:ring-teal-500 focus:border-teal-500"
                  placeholder="50000"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Maximum Raise (USD) *
                </label>
                <input
                  type="number"
                  name="maxRaise"
                  value={formData.maxRaise}
                  onChange={handleInputChange}
                  className="w-full bg-slate-800 border border-slate-700 text-white px-4 py-3 rounded-xl focus:outline-none focus:ring-1 focus:ring-teal-500 focus:border-teal-500"
                  placeholder="500000"
                />
              </div>
            </div>
            
            <div className="bg-teal-900/20 border border-teal-500/30 rounded-xl p-4">
              <div className="flex items-start space-x-3">
                <AlertCircle className="w-5 h-5 text-teal-400 mt-0.5 flex-shrink-0" />
                <div className="text-teal-300 text-sm">
                  <p className="font-medium mb-1">Batch Auction Mechanism</p>
                  <p>All bids are collected during the auction period. The final price is determined by the lowest bid that clears all tokens, ensuring fair price discovery and bot resistance.</p>
                </div>
              </div>
            </div>
          </div>
        );
      
      case 3:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white mb-6">Tokenomics & Vesting</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Team Tokens (% of total) *
                </label>
                <input
                  type="number"
                  name="teamTokens"
                  value={formData.teamTokens}
                  onChange={handleInputChange}
                  className="w-full bg-slate-800 border border-slate-700 text-white px-4 py-3 rounded-xl focus:outline-none focus:ring-1 focus:ring-teal-500 focus:border-teal-500"
                  placeholder="20"
                  max="50"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Vesting Period (months) *
                </label>
                <select
                  name="vestingPeriod"
                  value={formData.vestingPeriod}
                  onChange={handleInputChange}
                  className="w-full bg-slate-800 border border-slate-700 text-white px-4 py-3 rounded-xl focus:outline-none focus:ring-1 focus:ring-teal-500 focus:border-teal-500"
                >
                  <option value="6">6 months</option>
                  <option value="12">12 months</option>
                  <option value="18">18 months</option>
                  <option value="24">24 months</option>
                </select>
              </div>
            </div>
            
            <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50">
              <h3 className="text-lg font-semibold text-white mb-4">Token Distribution Preview</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-slate-300">Public Sale</span>
                  <span className="text-white font-medium">{100 - parseInt(formData.teamTokens || '0')}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-300">Team (Vested)</span>
                  <span className="text-white font-medium">{formData.teamTokens || 0}%</span>
                </div>
              </div>
            </div>
          </div>
        );
      
      case 4:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white mb-6">Project Links & Assets</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Website URL
                </label>
                <input
                  type="url"
                  name="website"
                  value={formData.website}
                  onChange={handleInputChange}
                  className="w-full bg-slate-800 border border-slate-700 text-white px-4 py-3 rounded-xl focus:outline-none focus:ring-1 focus:ring-teal-500 focus:border-teal-500"
                  placeholder="https://yourproject.com"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Whitepaper URL
                </label>
                <input
                  type="url"
                  name="whitepaper"
                  value={formData.whitepaper}
                  onChange={handleInputChange}
                  className="w-full bg-slate-800 border border-slate-700 text-white px-4 py-3 rounded-xl focus:outline-none focus:ring-1 focus:ring-teal-500 focus:border-teal-500"
                  placeholder="https://docs.yourproject.com"
                />
              </div>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white">Social Media</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Twitter
                  </label>
                  <input
                    type="text"
                    name="social.twitter"
                    value={formData.social.twitter}
                    onChange={handleInputChange}
                    className="w-full bg-slate-800 border border-slate-700 text-white px-4 py-3 rounded-xl focus:outline-none focus:ring-1 focus:ring-teal-500 focus:border-teal-500"
                    placeholder="@yourproject"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Discord
                  </label>
                  <input
                    type="text"
                    name="social.discord"
                    value={formData.social.discord}
                    onChange={handleInputChange}
                    className="w-full bg-slate-800 border border-slate-700 text-white px-4 py-3 rounded-xl focus:outline-none focus:ring-1 focus:ring-teal-500 focus:border-teal-500"
                    placeholder="discord.gg/yourproject"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Telegram
                  </label>
                  <input
                    type="text"
                    name="social.telegram"
                    value={formData.social.telegram}
                    onChange={handleInputChange}
                    className="w-full bg-slate-800 border border-slate-700 text-white px-4 py-3 rounded-xl focus:outline-none focus:ring-1 focus:ring-teal-500 focus:border-teal-500"
                    placeholder="t.me/yourproject"
                  />
                </div>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Project Logo
              </label>
              <div className="border-2 border-dashed border-slate-700 rounded-xl p-8 text-center hover:border-teal-500 transition-colors cursor-pointer">
                <Upload className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                <p className="text-slate-300 mb-2">Click to upload logo</p>
                <p className="text-sm text-slate-500">PNG, JPG up to 2MB (400x400px recommended)</p>
              </div>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-900 to-teal-900/10">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-teal-600 to-teal-700 rounded-2xl mb-4 shadow-lg">
            <Rocket className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-4">Launch Your Project</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Create a fair, bot-resistant token launch with instant liquidity
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-4">
            {[1, 2, 3, 4].map((stepNumber) => (
              <div key={stepNumber} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                  stepNumber <= step 
                    ? 'bg-gradient-to-r from-teal-600 to-teal-700 text-white shadow-md' 
                    : 'bg-slate-800 text-slate-400 border border-slate-700'
                }`}>
                  {stepNumber < step ? <CheckCircle className="w-5 h-5" /> : stepNumber}
                </div>
                {stepNumber < 4 && (
                  <div className={`w-16 h-1 ml-4 transition-all ${
                    stepNumber < step ? 'bg-gradient-to-r from-teal-600 to-teal-700' : 'bg-slate-800'
                  }`} />
                )}
              </div>
            ))}
          </div>
          
          <div className="flex justify-center mt-4">
            <div className="text-center">
              <div className="text-white font-medium">
                Step {step} of 4
              </div>
              <div className="text-sm text-slate-400">
                {step === 1 && 'Project Information'}
                {step === 2 && 'Auction Parameters'}
                {step === 3 && 'Tokenomics & Vesting'}
                {step === 4 && 'Project Links & Assets'}
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="bg-slate-800/70 backdrop-blur-sm border border-slate-700/70 rounded-2xl p-8 shadow-xl">
          {renderStepContent()}
          
          {/* Navigation */}
          <div className="flex justify-between items-center mt-8 pt-6 border-t border-slate-700/50">
            <button
              onClick={prevStep}
              disabled={step === 1}
              className={`px-6 py-3 rounded-xl font-medium transition-all ${
                step === 1
                  ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                  : 'bg-slate-800 text-white hover:bg-slate-700 border border-slate-700'
              }`}
            >
              Previous
            </button>
            
            {step < 4 ? (
              <button
                onClick={nextStep}
                className="px-8 py-3 bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-500 hover:to-teal-600 text-white font-medium rounded-xl transition-all shadow-lg hover:shadow-teal-500/20"
              >
                Next Step
              </button>
            ) : (
              <button className="px-8 py-3 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-medium rounded-xl transition-all shadow-lg hover:shadow-gold-500/20">
                Submit for Review
              </button>
            )}
          </div>
        </div>

        {/* Info Panel */}
        <div className="mt-8 bg-teal-900/20 border border-teal-500/30 rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-teal-300 mb-3">Why Choose FairLaunchX?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-teal-400" />
              <span className="text-slate-300">Bot-resistant auctions</span>
            </div>
            <div className="flex items-center space-x-2">
              <DollarSign className="w-5 h-5 text-emerald-400" />
              <span className="text-slate-300">Instant liquidity</span>
            </div>
            <div className="flex items-center space-x-2">
              <Users className="w-5 h-5 text-blue-400" />
              <span className="text-slate-300">Fair price discovery</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LaunchPage;