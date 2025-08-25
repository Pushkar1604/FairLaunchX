import { useState, useEffect, useCallback } from 'react';
import { ethers } from 'ethers';

interface WalletState {
  isConnected: boolean;
  address: string | null;
  balance: string | null;
  chainId: number | null;
  isLoading: boolean;
  error: string | null;
}

interface UseWalletReturn extends WalletState {
  connectWallet: () => Promise<void>;
  disconnectWallet: () => void;
  switchToArchway: () => Promise<void>;
}

const ARCHWAY_CHAIN_CONFIG = {
  chainId: '0x33E', // 830 in hex
  chainName: 'Archway',
  nativeCurrency: {
    name: 'ARCH',
    symbol: 'ARCH',
    decimals: 18,
  },
  rpcUrls: ['https://rpc.mainnet.archway.io'],
  blockExplorerUrls: ['https://www.mintscan.io/archway'],
};

export const useWallet = (): UseWalletReturn => {
  const [walletState, setWalletState] = useState<WalletState>({
    isConnected: false,
    address: null,
    balance: null,
    chainId: null,
    isLoading: false,
    error: null,
  });

  const updateBalance = useCallback(async (address: string, provider: ethers.BrowserProvider) => {
    try {
      const balance = await provider.getBalance(address);
      const formattedBalance = parseFloat(ethers.formatEther(balance)).toFixed(4);
      setWalletState(prev => ({ ...prev, balance: formattedBalance }));
    } catch (error) {
      console.error('Error fetching balance:', error);
    }
  }, []);

  const connectWallet = useCallback(async () => {
    if (!window.ethereum) {
      setWalletState(prev => ({ 
        ...prev, 
        error: 'MetaMask is not installed. Please install MetaMask to continue.' 
      }));
      return;
    }

    setWalletState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const accounts = await provider.send('eth_requestAccounts', []);
      
      if (accounts.length === 0) {
        throw new Error('No accounts found');
      }

      const network = await provider.getNetwork();
      const address = accounts[0];

      setWalletState(prev => ({
        ...prev,
        isConnected: true,
        address,
        chainId: Number(network.chainId),
        isLoading: false,
      }));

      await updateBalance(address, provider);
    } catch (error: any) {
      setWalletState(prev => ({
        ...prev,
        isLoading: false,
        error: error.message || 'Failed to connect wallet',
      }));
    }
  }, [updateBalance]);

  const disconnectWallet = useCallback(() => {
    setWalletState({
      isConnected: false,
      address: null,
      balance: null,
      chainId: null,
      isLoading: false,
      error: null,
    });
    localStorage.removeItem('walletConnected');
  }, []);

  const switchToArchway = useCallback(async () => {
    if (!window.ethereum) return;

    try {
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: ARCHWAY_CHAIN_CONFIG.chainId }],
      });
    } catch (switchError: any) {
      // Chain not added to MetaMask
      if (switchError.code === 4902) {
        try {
          await window.ethereum.request({
            method: 'wallet_addEthereumChain',
            params: [ARCHWAY_CHAIN_CONFIG],
          });
        } catch (addError) {
          console.error('Error adding Archway network:', addError);
        }
      } else {
        console.error('Error switching to Archway network:', switchError);
      }
    }
  }, []);

  // Handle account and network changes
  useEffect(() => {
    if (!window.ethereum) return;

    const handleAccountsChanged = (accounts: string[]) => {
      if (accounts.length === 0) {
        disconnectWallet();
      } else if (accounts[0] !== walletState.address) {
        setWalletState(prev => ({ ...prev, address: accounts[0] }));
        if (accounts[0]) {
          const provider = new ethers.BrowserProvider(window.ethereum);
          updateBalance(accounts[0], provider);
        }
      }
    };

    const handleChainChanged = (chainId: string) => {
      setWalletState(prev => ({ ...prev, chainId: parseInt(chainId, 16) }));
    };

    window.ethereum.on('accountsChanged', handleAccountsChanged);
    window.ethereum.on('chainChanged', handleChainChanged);

    return () => {
      window.ethereum?.removeListener('accountsChanged', handleAccountsChanged);
      window.ethereum?.removeListener('chainChanged', handleChainChanged);
    };
  }, [walletState.address, updateBalance, disconnectWallet]);

  // Auto-connect if previously connected
  useEffect(() => {
    const wasConnected = localStorage.getItem('walletConnected');
    if (wasConnected === 'true' && window.ethereum) {
      connectWallet();
    }
  }, [connectWallet]);

  // Save connection state
  useEffect(() => {
    if (walletState.isConnected) {
      localStorage.setItem('walletConnected', 'true');
    }
  }, [walletState.isConnected]);

  return {
    ...walletState,
    connectWallet,
    disconnectWallet,
    switchToArchway,
  };
};

// Extend Window interface for TypeScript
declare global {
  interface Window {
    ethereum?: any;
  }
}