import { ethers } from 'ethers';
import { useState, useEffect } from 'react';

function WalletConnect(props) {
    const [account, setAccount] = useState('');
    const [balance, setBalance] = useState('');
    const [network, setNetwork] = useState('');
    const [loading, setLoading] = useState(false);
    const [provider, setProvider] = useState(null);
    const [error, setError] = useState('');

    // Reset semua state saat unmount
    useEffect(() => {
        return () => {
            setAccount('');
            setBalance('');
            setNetwork('');
        };
    }, []);

    // Setup provider dan listeners
    useEffect(() => {
        if (window.ethereum) {
            const setupProvider = async () => {
                try {
                    const provider = new ethers.BrowserProvider(window.ethereum);
                    setProvider(provider);
                    
                    // Cek koneksi wallet yang sudah ada
                    const accounts = await provider.listAccounts();
                    if (accounts.length > 0) {
                        const address = accounts[0].address;
                        await handleWalletConnected(provider, address);
                    }

                    // Setup event listeners
                    setupEventListeners(provider);
                    
                } catch (error) {
                    console.error("Error setting up provider:", error);
                    setError("Gagal menghubungkan ke provider");
                }
            };

            setupProvider();

            return () => {
                // Cleanup listeners
                if (window.ethereum.removeListener) {
                    window.ethereum.removeListener('accountsChanged', () => {});
                    window.ethereum.removeListener('chainChanged', () => {});
                }
            };
        } else {
            setError("MetaMask tidak terdeteksi. Silakan instal extension.");
        }
    }, []);

    const setupEventListeners = (provider) => {
        // Account changed
        window.ethereum.on('accountsChanged', async (accounts) => {
            if (accounts.length === 0) {
                // Disconnected
                disconnectWallet();
            } else {
                // Account changed or reconnected
                const address = accounts[0];
                await handleWalletConnected(provider, address);
            }
        });

        // Chain changed
        window.ethereum.on('chainChanged', async (chainId) => {
            console.log("Chain changed to:", chainId);
            if (account) {
                await updateWalletInfo(provider, account);
            }
        });
    };

    const getNetworkName = (chainId) => {
        const networks = {
            '0x1': 'Ethereum Mainnet',
            '0xaa36a7': 'Sepolia',
            '0x5': 'Goerli',
            '0x89': 'Polygon',
            '0x13881': 'Mumbai',
            '0xa': 'Optimism',
            '0xa4b1': 'Arbitrum'
        };
        return networks[chainId] || `Unknown Network (${chainId})`;
    };

    const handleWalletConnected = async (provider, address) => {
        try {
            setAccount(address);
            await updateWalletInfo(provider, address);
            
            if (props.onConnect) {
                props.onConnect({
                    address: address,
                    balance: balance,
                    network: network,
                    connected: true
                });
            }
        } catch (error) {
            console.error("Error handling wallet connection:", error);
            setError("Gagal mengambil informasi wallet");
        }
    };

    const updateWalletInfo = async (provider, address) => {
        try {
            // Update balance
            const balanceWei = await provider.getBalance(address);
            const balanceEth = ethers.formatEther(balanceWei);
            const formattedBalance = parseFloat(balanceEth).toFixed(3);
            setBalance(formattedBalance);
            
            // Update network
            const networkInfo = await provider.getNetwork();
            const chainIdHex = '0x' + networkInfo.chainId.toString(16);
            const networkName = getNetworkName(chainIdHex);
            setNetwork(networkName);
            
            // Update parent jika perlu
            if (props.onRefreshBalance) {
                props.onRefreshBalance(formattedBalance);
            }
            
            console.log("Wallet info updated:", {
                address,
                balance: formattedBalance,
                network: networkName,
                chainId: chainIdHex
            });
            
            return { balance: formattedBalance, network: networkName };
        } catch (error) {
            console.error("Error updating wallet info:", error);
            setError("Gagal memperbarui informasi wallet");
            return { balance: "0.000", network: "Unknown" };
        }
    };

    const connectWallet = async () => {
        if (!window.ethereum) {
            alert("⚠️ Silakan instal MetaMask extension!");
            return;
        }
        
        setLoading(true);
        setError('');
        
        try {
            const provider = new ethers.BrowserProvider(window.ethereum);
            
            // Request account access
            const accounts = await provider.send("eth_requestAccounts", []);
            const address = accounts[0];
            
            // Setup provider dan listeners
            setProvider(provider);
            await handleWalletConnected(provider, address);
            
            console.log("✅ Wallet connected successfully:", address);
            
        } catch (error) {
            console.error("❌ Error connecting wallet:", error);
            
            if (error.code === 4001) {
                setError("Anda menolak koneksi wallet.");
                alert("❌ Anda menolak koneksi wallet.");
            } else if (error.code === -32002) {
                setError("Permintaan koneksi sudah pending. Buka MetaMask.");
                alert("⚠️ Permintaan koneksi sudah pending. Silakan buka MetaMask.");
            } else {
                setError("Gagal menghubungkan wallet: " + error.message);
                alert("❌ Gagal menghubungkan wallet!");
            }
        } finally {
            setLoading(false);
        }
    };

    const disconnectWallet = () => {
        setAccount('');
        setBalance('');
        setNetwork('');
        setError('');
        setProvider(null);
        
        console.log("Wallet disconnected");
        
        if (props.onDisconnect) {
            props.onDisconnect();
        }
    };

    const refreshBalance = async () => {
        if (!provider || !account) {
            alert("⚠️ Wallet tidak terhubung!");
            return;
        }
        
        try {
            setLoading(true);
            const result = await updateWalletInfo(provider, account);
            
            if (result.balance !== "0.000") {
                alert(`✅ Balance berhasil diupdate! ${result.balance} ETH`);
            } else {
                alert(`ℹ️ Balance: ${result.balance} ETH\n💡 Pastikan Anda di network yang benar dan memiliki saldo.`);
            }
        } catch (error) {
            console.error("Error refreshing balance:", error);
            alert("❌ Gagal mengupdate balance!");
        } finally {
            setLoading(false);
        }
    };

    const switchToSepolia = async () => {
        if (!window.ethereum) return;
        
        try {
            await window.ethereum.request({
                method: 'wallet_switchEthereumChain',
                params: [{ chainId: '0xaa36a7' }], // Sepolia chainId
            });
            alert("✅ Berhasil berpindah ke network Sepolia");
        } catch (error) {
            if (error.code === 4902) {
                // Chain belum ditambahkan
                try {
                    await window.ethereum.request({
                        method: 'wallet_addEthereumChain',
                        params: [{
                            chainId: '0xaa36a7',
                            chainName: 'Sepolia',
                            nativeCurrency: {
                                name: 'Sepolia ETH',
                                symbol: 'ETH',
                                decimals: 18
                            },
                            rpcUrls: ['https://sepolia.infura.io/v3/'],
                            blockExplorerUrls: ['https://sepolia.etherscan.io']
                        }]
                    });
                } catch (addError) {
                    console.error("Error adding Sepolia network:", addError);
                    alert("❌ Gagal menambahkan network Sepolia");
                }
            } else {
                console.error("Error switching network:", error);
                alert("❌ Gagal berpindah network");
            }
        }
    };

    return (
        <div className="wallet-connect">
            <h3><i className="fas fa-wallet"></i> Connect Your Wallet</h3>
            
            {error && (
                <div className="error-message">
                    <i className="fas fa-exclamation-triangle"></i> {error}
                </div>
            )}
            
            {!account ? (
                <div className="wallet-disconnected">
                    <p>Siapkan dompet Anda untuk menggunakan web3</p>
                    <button 
                        onClick={connectWallet}
                        className="connect-button"
                        disabled={loading}
                    >
                        {loading ? <i className="fas fa-spinner fa-spin"></i> : <i className="fab fa-ethereum"></i>}
                        {loading ? 'Connecting...' : 'Connect Your Wallet'}
                    </button>
                </div>
            ) : (
                <div className="wallet-info">
                    <div className="wallet-status">
                        <i className="fas fa-check-circle"></i>
                        <strong>Wallet Terhubung!</strong>
                    </div>
                    
                    <div className="wallet-details">
                        <div className="detail-item">
                            <span className="label">Alamat:</span>
                            <span className="value address">{account.slice(0, 6)}...{account.slice(-4)}</span>
                        </div>
                        <div className="detail-item">
                            <span className="label">Balance:</span>
                            <span className="value balance">{balance} ETH</span>
                            {balance === "0.000" && network === "Ethereum Mainnet" && (
                                <button 
                                    onClick={switchToSepolia}
                                    className="switch-network-btn"
                                    style={{
                                        marginLeft: '10px',
                                        padding: '2px 8px',
                                        fontSize: '12px',
                                        background: '#f0ad4e',
                                        border: 'none',
                                        borderRadius: '3px',
                                        cursor: 'pointer'
                                    }}
                                >
                                    Switch to Sepolia
                                </button>
                            )}
                        </div>
                        {network && (
                            <div className="detail-item">
                                <span className="label">Network:</span>
                                <span className="value network">{network}</span>
                            </div>
                        )}
                    </div>
                    
                    <div className="wallet-actions">
                        <button 
                            onClick={refreshBalance}
                            className="action-button refresh-button"
                            disabled={loading}
                        >
                            {loading ? (
                                <i className="fas fa-spinner fa-spin"></i>
                            ) : (
                                <i className="fas fa-sync-alt"></i>
                            )}
                            {loading ? 'Updating...' : 'Refresh Balance'}
                        </button>
                        <button 
                            onClick={disconnectWallet}
                            className="action-button disconnect-button"
                        >
                            <i className="fas fa-sign-out-alt"></i>
                            Disconnect Wallet
                        </button>
                    </div>
                    
                    {balance === "0.000" && (
                        <div className="warning-box">
                            <i className="fas fa-info-circle"></i>
                            <p>
                            </p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

export default WalletConnect;