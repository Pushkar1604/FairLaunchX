// import React, { createContext, useContext, useState, useEffect } from 'react';

// interface Auction {
//   id: string;
//   projectName: string;
//   tokenSymbol: string;
//   description: string;
//   totalTokens: number;
//   currentPrice: number;
//   minRaise: number;
//   maxRaise: number;
//   startTime: Date;
//   endTime: Date;
//   status: 'upcoming' | 'active' | 'ended' | 'successful';
//   totalBids: number;
//   participants: number;
//   logo: string;
//   category: string;
//   botResistanceScore: number;
//   liquidityReady: boolean;
// }

// interface Bid {
//   id: string;
//   auctionId: string;
//   amount: number;
//   price: number;
//   timestamp: Date;
//   status: 'active' | 'winning' | 'losing' | 'refunded';
// }

// interface AuctionContextType {
//   auctions: Auction[];
//   bids: Bid[];
//   placeBid: (auctionId: string, amount: number, price: number) => void;
//   getUserBids: (auctionId: string) => Bid[];
//   getTotalUserBids: () => number;
// }

// const AuctionContext = createContext<AuctionContextType | undefined>(undefined);

// export const useAuction = () => {
//   const context = useContext(AuctionContext);
//   if (!context) {
//     throw new Error('useAuction must be used within an AuctionProvider');
//   }
//   return context;
// };

// export const AuctionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
//   const [auctions, setAuctions] = useState<Auction[]>([]);
//   const [bids, setBids] = useState<Bid[]>([]);

//   useEffect(() => {
//     // Initialize with mock data
//     const mockAuctions: Auction[] = [
//       {
//         id: '1',
//         projectName: 'DefiProtocol',
//         tokenSymbol: 'DFP',
//         description: 'Revolutionary DeFi protocol with advanced yield farming mechanisms',
//         totalTokens: 100000,
//         currentPrice: 0.25,
//         minRaise: 50000,
//         maxRaise: 500000,
//         startTime: new Date(Date.now() - 24 * 60 * 60 * 1000),
//         endTime: new Date(Date.now() + 24 * 60 * 60 * 1000),
//         status: 'active',
//         totalBids: 1250000,
//         participants: 847,
//         logo: 'https://images.pexels.com/photos/8369648/pexels-photo-8369648.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=2',
//         category: 'DeFi',
//         botResistanceScore: 98,
//         liquidityReady: true,
//       },
//       {
//         id: '2',
//         projectName: 'MetaVerse',
//         tokenSymbol: 'META',
//         description: 'Next-generation metaverse platform with AI-powered virtual worlds',
//         totalTokens: 75000,
//         currentPrice: 0.18,
//         minRaise: 30000,
//         maxRaise: 300000,
//         startTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
//         endTime: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
//         status: 'upcoming',
//         totalBids: 0,
//         participants: 0,
//         logo: 'https://images.pexels.com/photos/8566526/pexels-photo-8566526.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=2',
//         category: 'Gaming',
//         botResistanceScore: 95,
//         liquidityReady: false,
//       },
//       {
//         id: '3',
//         projectName: 'GreenEnergy',
//         tokenSymbol: 'GREEN',
//         description: 'Sustainable energy blockchain for renewable power trading',
//         totalTokens: 200000,
//         currentPrice: 0.12,
//         minRaise: 80000,
//         maxRaise: 800000,
//         startTime: new Date(Date.now() - 48 * 60 * 60 * 1000),
//         endTime: new Date(Date.now() - 1 * 60 * 60 * 1000),
//         status: 'successful',
//         totalBids: 2100000,
//         participants: 1247,
//         logo: 'https://images.pexels.com/photos/9800029/pexels-photo-9800029.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=2',
//         category: 'Sustainability',
//         botResistanceScore: 99,
//         liquidityReady: true,
//       },
//     ];

//     setAuctions(mockAuctions);
//   }, []);

//   const placeBid = (auctionId: string, amount: number, price: number) => {
//     const newBid: Bid = {
//       id: Date.now().toString(),
//       auctionId,
//       amount,
//       price,
//       timestamp: new Date(),
//       status: 'active',
//     };
//     setBids(prev => [...prev, newBid]);
//   };

//   const getUserBids = (auctionId: string) => {
//     return bids.filter(bid => bid.auctionId === auctionId);
//   };

//   const getTotalUserBids = () => {
//     return bids.reduce((total, bid) => total + bid.amount, 0);
//   };

//   return (
//     <AuctionContext.Provider value={{
//       auctions,
//       bids,
//       placeBid,
//       getUserBids,
//       getTotalUserBids,
//     }}>
//       {children}
//     </AuctionContext.Provider>
//   );
// };






// import React, { createContext, useContext, useState, useEffect } from 'react';

// interface Auction {
//   id: string;
//   projectName: string;
//   tokenSymbol: string;
//   description: string;
//   totalTokens: number;
//   currentPrice: number;
//   minRaise: number;
//   maxRaise: number;
//   startTime: Date;
//   endTime: Date;
//   status: 'upcoming' | 'active' | 'ended' | 'successful';
//   totalBids: number;
//   participants: number;
//   logo: string;
//   category: string;
//   botResistanceScore: number;
//   liquidityReady: boolean;
//   features: string[];
// }

// interface Bid {
//   id: string;
//   auctionId: string;
//   amount: number;
//   price: number;
//   timestamp: Date;
//   status: 'active' | 'winning' | 'losing' | 'refunded';
//   userAddress?: string;
// }

// interface AuctionContextType {
//   auctions: Auction[];
//   bids: Bid[];
//   placeBid: (auctionId: string, amount: number, price: number) => void;
//   getUserBids: (auctionId: string) => Bid[];
//   getTotalUserBids: () => number;
//   getAuctionById: (id: string) => Auction | undefined;
// }

// const AuctionContext = createContext<AuctionContextType | undefined>(undefined);

// export const useAuction = () => {
//   const context = useContext(AuctionContext);
//   if (!context) {
//     throw new Error('useAuction must be used within an AuctionProvider');
//   }
//   return context;
// };

// export const AuctionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
//   const [auctions, setAuctions] = useState<Auction[]>([]);
//   const [bids, setBids] = useState<Bid[]>([]);

//   useEffect(() => {
//     // Enhanced mock data with UI-friendly properties
//     const mockAuctions: Auction[] = [
//       {
//         id: '1',
//         projectName: 'DefiProtocol',
//         tokenSymbol: 'DFP',
//         description: 'Revolutionary DeFi protocol with advanced yield farming mechanisms and zero gas fee innovations.',
//         totalTokens: 1000000,
//         currentPrice: 0.25,
//         minRaise: 50000,
//         maxRaise: 500000,
//         startTime: new Date(Date.now() - 24 * 60 * 60 * 1000),
//         endTime: new Date(Date.now() + 24 * 60 * 60 * 1000),
//         status: 'active',
//         totalBids: 1250000,
//         participants: 847,
//         logo: 'https://images.unsplash.com/photo-1639762681057-408e52192e55?w=200&h=200&auto=format&fit=crop',
//         category: 'DeFi',
//         botResistanceScore: 98,
//         liquidityReady: true,
//         features: [
//           'Bot-resistant batch auctions',
//           'Instant liquidity',
//           'Fair price discovery',
//           'Gas optimization'
//         ]
//       },
//       {
//         id: '2',
//         projectName: 'MetaVerse',
//         tokenSymbol: 'META',
//         description: 'Next-generation metaverse platform with AI-powered virtual worlds and blockchain-based asset ownership.',
//         totalTokens: 750000,
//         currentPrice: 0.18,
//         minRaise: 30000,
//         maxRaise: 300000,
//         startTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
//         endTime: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
//         status: 'upcoming',
//         totalBids: 0,
//         participants: 0,
//         logo: 'https://images.unsplash.com/photo-1639762681492-01d2776e0b4a?w=200&h=200&auto=format&fit=crop',
//         category: 'Gaming',
//         botResistanceScore: 95,
//         liquidityReady: false,
//         features: [
//           'Virtual land NFTs',
//           'AI-generated content',
//           'Cross-platform compatibility',
//           'Low-latency rendering'
//         ]
//       },
//       {
//         id: '3',
//         projectName: 'GreenEnergy',
//         tokenSymbol: 'GREEN',
//         description: 'Sustainable energy blockchain for renewable power trading with carbon credit integration.',
//         totalTokens: 2000000,
//         currentPrice: 0.12,
//         minRaise: 80000,
//         maxRaise: 800000,
//         startTime: new Date(Date.now() - 48 * 60 * 60 * 1000),
//         endTime: new Date(Date.now() - 1 * 60 * 60 * 1000),
//         status: 'successful',
//         totalBids: 2100000,
//         participants: 1247,
//         logo: 'https://images.unsplash.com/photo-1639762681057-408e52192e55?w=200&h=200&auto=format&fit=crop',
//         category: 'Sustainability',
//         botResistanceScore: 99,
//         liquidityReady: true,
//         features: [
//           'Carbon credit trading',
//           'Renewable energy tracking',
//           'Zero-knowledge proofs',
//           'Community governance'
//         ]
//       }
//     ];

//     const mockBids: Bid[] = [
//       {
//         id: '101',
//         auctionId: '1',
//         amount: 5000,
//         price: 0.28,
//         timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
//         status: 'active',
//         userAddress: '0x742d...35f1'
//       },
//       {
//         id: '102',
//         auctionId: '1',
//         amount: 3000,
//         price: 0.26,
//         timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000),
//         status: 'active',
//         userAddress: '0x742d...35f1'
//       },
//       {
//         id: '201',
//         auctionId: '3',
//         amount: 10000,
//         price: 0.15,
//         timestamp: new Date(Date.now() - 72 * 60 * 60 * 1000),
//         status: 'winning',
//         userAddress: '0x742d...35f1'
//       }
//     ];

//     setAuctions(mockAuctions);
//     setBids(mockBids);
//   }, []);

//   const placeBid = (auctionId: string, amount: number, price: number) => {
//     const newBid: Bid = {
//       id: Date.now().toString(),
//       auctionId,
//       amount,
//       price,
//       timestamp: new Date(),
//       status: 'active',
//     };
//     setBids(prev => [...prev, newBid]);
    
//     // Update auction stats
//     setAuctions(prev => prev.map(auction => 
//       auction.id === auctionId ? {
//         ...auction,
//         totalBids: auction.totalBids + amount,
//         participants: auction.participants + 1
//       } : auction
//     ));
//   };

//   const getUserBids = (auctionId: string) => {
//     return bids.filter(bid => bid.auctionId === auctionId);
//   };

//   const getTotalUserBids = () => {
//     return bids.reduce((total, bid) => total + bid.amount, 0);
//   };

//   const getAuctionById = (id: string) => {
//     return auctions.find(auction => auction.id === id);
//   };

//   return (
//     <AuctionContext.Provider value={{
//       auctions,
//       bids,
//       placeBid,
//       getUserBids,
//       getTotalUserBids,
//       getAuctionById
//     }}>
//       {children}
//     </AuctionContext.Provider>
//   );
// };


import React, { createContext, useContext, useState, useEffect } from 'react';

interface Auction {
  id: string;
  projectName: string;
  tokenSymbol: string;
  description: string;
  totalTokens: number;
  currentPrice: number;
  minRaise: number;
  maxRaise: number;
  startTime: Date;
  endTime: Date;
  status: 'upcoming' | 'active' | 'ended' | 'successful';
  totalBids: number;
  participants: number;
  logo: string;
  category: string;
  botResistanceScore: number;
  liquidityReady: boolean;
  features: string[];
}

interface Bid {
  id: string;
  auctionId: string;
  amount: number;
  price: number;
  timestamp: Date;
  status: 'active' | 'winning' | 'losing' | 'refunded';
  userAddress?: string;
}

interface AuctionContextType {
  auctions: Auction[];
  bids: Bid[];
  placeBid: (auctionId: string, amount: number, price: number) => void;
  getUserBids: (auctionId: string) => Bid[];
  getTotalUserBids: () => number;
  getAuctionById: (id: string) => Auction | undefined;
}

const AuctionContext = createContext<AuctionContextType | undefined>(undefined);

export const useAuction = () => {
  const context = useContext(AuctionContext);
  if (!context) {
    throw new Error('useAuction must be used within an AuctionProvider');
  }
  return context;
};

export const AuctionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [auctions, setAuctions] = useState<Auction[]>([]);
  const [bids, setBids] = useState<Bid[]>([]);

  useEffect(() => {
    // Enhanced mock data with UI-friendly properties
    const mockAuctions: Auction[] = [
      {
        id: '1',
        projectName: 'DefiProtocol',
        tokenSymbol: 'DFP',
        description: 'Revolutionary DeFi protocol with advanced yield farming mechanisms and zero gas fee innovations.',
        totalTokens: 1000000,
        currentPrice: 0.25,
        minRaise: 50000,
        maxRaise: 500000,
        startTime: new Date(Date.now() - 24 * 60 * 60 * 1000),
        endTime: new Date(Date.now() + 24 * 60 * 60 * 1000),
        status: 'active',
        totalBids: 1250000,
        participants: 847,
        logo: 'https://images.unsplash.com/photo-1639762681057-408e52192e55?w=200&h=200&auto=format&fit=crop',
        category: 'DeFi',
        botResistanceScore: 98,
        liquidityReady: true,
        features: [
          'Bot-resistant batch auctions',
          'Instant liquidity',
          'Fair price discovery',
          'Gas optimization'
        ]
      },
      {
        id: '2',
        projectName: 'MetaVerse',
        tokenSymbol: 'META',
        description: 'Next-generation metaverse platform with AI-powered virtual worlds and blockchain-based asset ownership.',
        totalTokens: 750000,
        currentPrice: 0.18,
        minRaise: 30000,
        maxRaise: 300000,
        startTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
        endTime: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
        status: 'upcoming',
        totalBids: 0,
        participants: 0,
        logo: 'https://images.unsplash.com/photo-1639762681492-01d2776e0b4a?w=200&h=200&auto=format&fit=crop',
        category: 'Gaming',
        botResistanceScore: 95,
        liquidityReady: false,
        features: [
          'Virtual land NFTs',
          'AI-generated content',
          'Cross-platform compatibility',
          'Low-latency rendering'
        ]
      },
      {
        id: '3',
        projectName: 'GreenEnergy',
        tokenSymbol: 'GREEN',
        description: 'Sustainable energy blockchain for renewable power trading with carbon credit integration.',
        totalTokens: 2000000,
        currentPrice: 0.12,
        minRaise: 80000,
        maxRaise: 800000,
        startTime: new Date(Date.now() - 48 * 60 * 60 * 1000),
        endTime: new Date(Date.now() - 1 * 60 * 60 * 1000),
        status: 'successful',
        totalBids: 2100000,
        participants: 1247,
        logo: 'https://images.unsplash.com/photo-1639762681057-408e52192e55?w=200&h=200&auto=format&fit=crop',
        category: 'Sustainability',
        botResistanceScore: 99,
        liquidityReady: true,
        features: [
          'Carbon credit trading',
          'Renewable energy tracking',
          'Zero-knowledge proofs',
          'Community governance'
        ]
      }
    ];

    const mockBids: Bid[] = [
      {
        id: '101',
        auctionId: '1',
        amount: 5000,
        price: 0.28,
        timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
        status: 'active',
        userAddress: '0x742d...35f1'
      },
      {
        id: '102',
        auctionId: '1',
        amount: 3000,
        price: 0.26,
        timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000),
        status: 'active',
        userAddress: '0x742d...35f1'
      },
      {
        id: '201',
        auctionId: '3',
        amount: 10000,
        price: 0.15,
        timestamp: new Date(Date.now() - 72 * 60 * 60 * 1000),
        status: 'winning',
        userAddress: '0x742d...35f1'
      }
    ];

    setAuctions(mockAuctions);
    setBids(mockBids);
  }, []);

  const placeBid = (auctionId: string, amount: number, price: number) => {
    const newBid: Bid = {
      id: Date.now().toString(),
      auctionId,
      amount,
      price,
      timestamp: new Date(),
      status: 'active',
    };
    setBids(prev => [...prev, newBid]);
    
    // Update auction stats
    setAuctions(prev => prev.map(auction => 
      auction.id === auctionId ? {
        ...auction,
        totalBids: auction.totalBids + amount,
        participants: auction.participants + 1
      } : auction
    ));
  };

  const getUserBids = (auctionId: string) => {
    return bids.filter(bid => bid.auctionId === auctionId);
  };

  const getTotalUserBids = () => {
    return bids.reduce((total, bid) => total + bid.amount, 0);
  };

  const getAuctionById = (id: string) => {
    return auctions.find(auction => auction.id === id);
  };

  return (
    <AuctionContext.Provider value={{
      auctions,
      bids,
      placeBid,
      getUserBids,
      getTotalUserBids,
      getAuctionById
    }}>
      {children}
    </AuctionContext.Provider>
  );
};