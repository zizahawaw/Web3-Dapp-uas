
import React, { useState, useEffect } from 'react';
import './App.css';
import WalletConnect from './components/WalletConnect';
import BalanceDisplay from './components/BalanceDisplay';
import TransactionList from './components/TransactionList';
import DonationForm from './components/DonationForm';

const DONATION_CONTRACT_ADDRESS = '0x02783B90F4c2e4c627f9519DB627c363404fD622';

function App() {
  const [theme, setTheme] = useState('light');
  const [walletData, setWalletData] = useState({
    address: '',
    balance: '0.0000',
    network: '',
    connected: false
  });

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const handleWalletConnect = (data) => {
    console.log('Wallet connected:', data);
    setWalletData({
      address: data.address || '',
      balance: data.balance || '0.100',
      network: data.network || 'Sepolia',
      connected: true
    });
  };

  const handleDisconnect = () => {
    console.log('Wallet disconnected');
    setWalletData({
      address: '',
      balance: '0.0000',
      network: '',
      connected: false
    });
  };

  const handleRefreshBalance = (newBalance) => {
    console.log('Refreshing balance to:', newBalance);
    setWalletData(prev => ({
      ...prev,
      balance: newBalance || '0.100'
    }));
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">Web3 DAPP UAS</h1>
        </div>
        <button className="theme-toggle" onClick={toggleTheme}>
          <i className={theme === 'light' ? 'fas fa-moon' : 'fas fa-sun'}></i>
          {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
        </button>
      </header>

      <div className="dashboard">
        <div className="section card">
          <WalletConnect 
            onConnect={handleWalletConnect}
            onDisconnect={handleDisconnect}
            onRefreshBalance={handleRefreshBalance}
            walletData={walletData}
          />
        </div>
        <div className="section card">
          <BalanceDisplay 
            balance={walletData.balance}
            network={walletData.network}
            isConnected={walletData.connected}
            walletAddress={walletData.address}
            refreshBalance={() => handleRefreshBalance('0.100')}
          />
        </div>
        <div className="section card">
          <DonationForm 
            walletData={walletData}
            contractAddress={DONATION_CONTRACT_ADDRESS}
            onDonationSuccess={(data) => {
              console.log('Donation success:', data);
              alert('Terima kasih atas donasi Anda!');
            }}
          />
        </div>
        <div className="section card">
          <TransactionList />
        </div>
      </div>

      <footer className="app-footer">
        <p>Web3 DAPP UAS • Aplikasi Crypto untuk Ujian Akhir Semester</p>
      </footer>
    </div>
  );
}

export default App;