import React, { useState } from 'react';

const BalanceDisplay = ({ 
  balance = '0.100',
  network = 'Sepolia',
  isConnected = false,
  refreshBalance,
  walletAddress
}) => {
  const [activeTab, setActiveTab] = useState('token');
  
  const formatAddress = (address) => {
    if (!address) return '';
    return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
  };

  return (
    <div className="balance-display">
      <div className="balance-header">
        <h2 className="balance-title">
          <i className="fas fa-coins"></i>
          Danai dompet Anda
        </h2>
        <p className="balance-subtitle">
          Siapkan dompet Anda untuk menggunakan web3
        </p>
      </div>
      
      {!isConnected ? (
        <div className="balance-placeholder">
          <p>Hubungkan wallet untuk melihat balance</p>
        </div>
      ) : (
        <>
          <div className="network-indicator">
            <div className="network-info">
              <span className="network-name">
                <i className="fab fa-ethereum"></i> {network}
              </span>
              {walletAddress && (
                <span className="wallet-address">{formatAddress(walletAddress)}</span>
              )}
            </div>
          </div>
          <div className="main-balance-card">
            <div className="balance-info">
              <div className="token-header">
                <span className="token-name">SepoliaETH</span>
                <span className="conversion-info">Nilai konversi tidak tersedia</span>
              </div>
              
              <div className="balance-display-main">
                <div className="balance-amount">{balance}</div>
                <div className="token-unit">SepoliaETH</div>
              </div>
            </div>
            
            <div className="balance-actions-grid">
              <button className="action-button-balance">
                <i className="fas fa-shopping-cart"></i>
                <span>Beli</span>
              </button>
              <button className="action-button-balance">
                <i className="fas fa-exchange-alt"></i>
                <span>Swap</span>
              </button>
              <button className="action-button-balance">
                <i className="fas fa-paper-plane"></i>
                <span>Kirim</span>
              </button>
              <button className="action-button-balance">
                <i className="fas fa-qrcode"></i>
                <span>Terima</span>
              </button>
            </div>

            <button className="fund-button">
              <i className="fas fa-plus-circle"></i>
              <span>Tambahkan dana</span>
            </button>
          </div>
      
          <div className="balance-navigation">
            <button 
              className={`nav-button ${activeTab === 'token' ? 'active' : ''}`}
              onClick={() => setActiveTab('token')}
            >
              <i className="fas fa-coins"></i>
              <span>Token</span>
            </button>
            <button 
              className={`nav-button ${activeTab === 'defi' ? 'active' : ''}`}
              onClick={() => setActiveTab('defi')}
            >
              <i className="fas fa-chart-line"></i>
              <span>DeFi</span>
            </button>
            <button 
              className={`nav-button ${activeTab === 'nft' ? 'active' : ''}`}
              onClick={() => setActiveTab('nft')}
            >
              <i className="fas fa-image"></i>
              <span>NFT</span>
            </button>
            <button 
              className={`nav-button ${activeTab === 'activity' ? 'active' : ''}`}
              onClick={() => setActiveTab('activity')}
            >
              <i className="fas fa-history"></i>
              <span>Aktivitas</span>
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default BalanceDisplay;