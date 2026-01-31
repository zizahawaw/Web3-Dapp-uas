import React, { useState } from 'react';
import { ethers } from 'ethers';

const DonationForm = ({ walletData, contractAddress, onDonationSuccess }) => {
  const [amount, setAmount] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const DONATION_CONTRACT_ABI = [
    "function donate() public payable",
    "function getContractBalance() public view returns (uint256)",
    "function getDonorCount() public view returns (uint256)",
    "event DonationReceived(address indexed donor, uint256 amount)"
  ];

  const SEPOLIA_CONTRACT_ADDRESS = contractAddress;

  const validateForm = () => {
    if (!walletData.connected) {
      setError("⚠️ Hubungkan wallet terlebih dahulu!");
      return false;
    }

    if (!amount || parseFloat(amount) <= 0) {
      setError("❌ Jumlah donasi harus lebih dari 0!");
      return false;
    }

    if (parseFloat(amount) > parseFloat(walletData.balance)) {
      setError("❌ Saldo tidak cukup!");
      return false;
    }

    if (walletData.network !== 'Sepolia' && walletData.network !== 'Ethereum Mainnet') {
      setError("⚠️ Gunakan network Sepolia atau Mainnet!");
      return false;
    }

    return true;
  };

  const handleDonate = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      if (!SEPOLIA_CONTRACT_ADDRESS || SEPOLIA_CONTRACT_ADDRESS === "0x") {
        await handleDirectTransfer();
      } else {
        await handleSmartContractDonate();
      }

    } catch (error) {
      console.error("Donation error:", error);
      
      if (error.code === 'INSUFFICIENT_FUNDS') {
        setError("❌ Saldo tidak cukup untuk transaksi ini!");
      } else if (error.code === 4001) {
        setError("❌ Anda menolak transaksi di MetaMask.");
      } else {
        setError(`❌ Error: ${error.message}`);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDirectTransfer = async () => {
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const donationAddress = "0x1234567890123456789012345678901234567890"; 
      
      const tx = await signer.sendTransaction({
        to: donationAddress,
        value: ethers.parseEther(amount)
      });

      setSuccess(`⏳ Transaksi dikirim! Hash: ${tx.hash}`);
      console.log("Transaction hash:", tx.hash);

      const receipt = await tx.wait();
      setSuccess(`✅ Donasi berhasil! Transaksi dikonfirmasi.\nAmount: ${amount} ETH\nHash: ${receipt.hash}`);

      setAmount('');
      setMessage('');

      if (onDonationSuccess) {
        onDonationSuccess({
          amount,
          message,
          txHash: receipt.hash,
          timestamp: new Date().toISOString()
        });
      }

    
      await saveDonationToBackend(amount, message, receipt.hash);

    } catch (error) {
      throw error;
    }
  };

  const handleSmartContractDonate = async () => {
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();

      const contract = new ethers.Contract(
        SEPOLIA_CONTRACT_ADDRESS,
        DONATION_CONTRACT_ABI,
        signer
      );


      const tx = await contract.donate({
        value: ethers.parseEther(amount)
      });

      setSuccess(`⏳ Transaksi dikirim! Hash: ${tx.hash}`);
      console.log("Transaction hash:", tx.hash);

      // Wait for confirmation
      const receipt = await tx.wait();
      setSuccess(`✅ Donasi berhasil! Transaksi dikonfirmasi.\nAmount: ${amount} ETH\nHash: ${receipt.hash}`);

   
      setAmount('');
      setMessage('');

    
      if (onDonationSuccess) {
        onDonationSuccess({
          amount,
          message,
          txHash: receipt.hash,
          timestamp: new Date().toISOString()
        });
      }

    
      await saveDonationToBackend(amount, message, receipt.hash);

    } catch (error) {
      throw error;
    }
  };

  const saveDonationToBackend = async (donationAmount, donationMessage, txHash) => {
    try {
      const response = await fetch('http://localhost:5000/api/donations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          donor: walletData.address,
          amount: donationAmount,
          message: donationMessage,
          txHash: txHash,
          timestamp: new Date().toISOString()
        })
      });

      if (response.ok) {
        console.log("✅ Donasi disimpan ke backend");
      }
    } catch (error) {
      console.error("Error saving to backend:", error);
    }
  };

  const handlePresetAmount = (presetAmount) => {
    if (parseFloat(presetAmount) <= parseFloat(walletData.balance)) {
      setAmount(presetAmount);
      setError('');
    } else {
      setError(`❌ Saldo tidak cukup untuk donasi ${presetAmount} ETH`);
    }
  };

  return (
    <div className="donation-form-container">
      <div className="donation-header">
        <h2>
          <i className="fas fa-hand-holding-heart"></i>
          Lakukan Donasi
        </h2>
        <p>Bantu membuat perbedaan dengan donasi Anda</p>
      </div>

      {!walletData.connected ? (
        <div className="donation-placeholder">
          <i className="fas fa-wallet"></i>
          <p>Hubungkan wallet Anda untuk melakukan donasi</p>
        </div>
      ) : (
        <form onSubmit={handleDonate} className="donation-form">
          {error && (
            <div className="form-message error">
              <i className="fas fa-exclamation-circle"></i>
              {error}
            </div>
          )}
          {success && (
            <div className="form-message success">
              <i className="fas fa-check-circle"></i>
              {success}
            </div>
          )}
          <div className="form-group">
            <label htmlFor="amount">
              Jumlah Donasi (ETH)
              {walletData.balance && (
                <span className="balance-info">
                  Balance: {walletData.balance} ETH
                </span>
              )}
            </label>
            <div className="amount-input-group">
              <input
                type="number"
                id="amount"
                value={amount}
                onChange={(e) => {
                  setAmount(e.target.value);
                  setError('');
                  setSuccess('');
                }}
                placeholder="0.0"
                step="0.01"
                min="0"
                disabled={loading}
                className="amount-input"
              />
              <span className="amount-currency">ETH</span>
            </div>
          </div>
          <div className="preset-amounts">
            <p>Donasi cepat:</p>
            <div className="preset-buttons">
              {['0.01', '0.1', '0.5', '1.0'].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  className="preset-btn"
                  onClick={() => handlePresetAmount(preset)}
                  disabled={loading || parseFloat(preset) > parseFloat(walletData.balance)}
                >
                  {preset} ETH
                </button>
              ))}
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="message">
              Pesan (Opsional)
            </label>
            <textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tulis pesan untuk penerima donasi..."
              rows="3"
              disabled={loading}
              maxLength="200"
              className="message-input"
            />
            <div className="message-counter">
              {message.length}/200
            </div>
          </div>
          {walletData.network && walletData.network !== 'Sepolia' && (
            <div className="network-warning">
              <i className="fas fa-exclamation-triangle"></i>
              <p>
                Anda menggunakan network <strong>{walletData.network}</strong>. 
                Pastikan ini adalah network yang tepat untuk donasi.
              </p>
            </div>
          )}
          <button
            type="submit"
            disabled={loading || !amount || !walletData.connected}
            className="donate-button"
          >
            {loading ? (
              <>
                <i className="fas fa-spinner fa-spin"></i>
                Memproses Donasi...
              </>
            ) : (
              <>
                <i className="fas fa-heart"></i>
                Lakukan Donasi Sekarang
              </>
            )}
          </button>
          <div className="donation-info">
            <h4>ℹ️ Informasi Donasi</h4>
            <ul>
              <li>Donasi Anda akan disimpan secara aman di blockchain</li>
              <li>Anda akan melihat transaksi di wallet Anda</li>
              <li>Gas fee akan dikenakan sesuai kondisi network</li>
              <li>Setiap donasi tercatat permanen di smart contract</li>
            </ul>
          </div>
        </form>
      )}
    </div>
  );
};

export default DonationForm;
