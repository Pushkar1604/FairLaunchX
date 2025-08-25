// import React, { useState } from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import Header from './components/Header';
// import HomePage from './pages/HomePage';
// import AuctionPage from './pages/AuctionPage';
// import LaunchPage from './pages/LaunchPage';
// import AnalyticsPage from './pages/AnalyticsPage';
// import PortfolioPage from './pages/PortfolioPage';
// import { AuctionProvider } from './context/AuctionContext';

// function App() {
//   return (
//     <AuctionProvider>
//       <Router>
//         <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
//           <Header />
//           <main>
//             <Routes>
//               <Route path="/" element={<HomePage />} />
//               <Route path="/auction/:id" element={<AuctionPage />} />
//               <Route path="/launch" element={<LaunchPage />} />
//               <Route path="/analytics" element={<AnalyticsPage />} />
//               <Route path="/portfolio" element={<PortfolioPage />} />
//             </Routes>
//           </main>
//         </div>
//       </Router>
//     </AuctionProvider>
//   );
// }

// export default App;

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import AuctionPage from './pages/AuctionPage';
import LaunchPage from './pages/LaunchPage';
import AnalyticsPage from './pages/AnalyticsPage';
import PortfolioPage from './pages/PortfolioPage';
import { AuctionProvider } from './context/AuctionContext';

function App() {
  return (
    <AuctionProvider>
      <Router>
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-teal-900/30 to-slate-900">
          <Header />
          <main className="relative">
            {/* Subtle grid pattern overlay */}
            <div className="fixed inset-0 bg-[url('/grid-pattern.svg')] bg-repeat opacity-5 pointer-events-none"></div>
            
            {/* Animated gradient blob */}
            <div className="fixed -top-80 -right-80 w-[800px] h-[800px] rounded-full bg-gradient-to-r from-teal-900/20 to-gold-500/10 opacity-30 animate-blob motion-reduce:animate-none filter blur-3xl"></div>
            
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/auction/:id" element={<AuctionPage />} />
              <Route path="/launch" element={<LaunchPage />} />
              <Route path="/analytics" element={<AnalyticsPage />} />
              <Route path="/portfolio" element={<PortfolioPage />} />
            </Routes>
          </main>

          {/* Global notification container */}
          <div id="notifications" className="fixed bottom-6 right-6 space-y-3 z-50"></div>
        </div>
      </Router>
    </AuctionProvider>
  );
}

export default App;