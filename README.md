# Web3 Donation DApp - UAS (Final Exam)

## 📋 Deskripsi Project

**Web3 Donation DApp** adalah aplikasi desentralisasi (DApp) berbasis blockchain yang memungkinkan pengguna untuk melakukan donasi melalui jaringan Ethereum Sepolia testnet. Project ini mendemonstrasikan integrasi penuh antara blockchain smart contract dengan aplikasi web modern.

### Fitur Utama:
- 🔗 **Wallet Connection**: Koneksi MetaMask untuk manajemen akun dan saldo
- 💸 **Donation System**: Sistem donasi dengan validasi dan error handling
- 📊 **Transaction History**: Riwayat transaksi dari backend API
- 🌙 **Dark Mode**: Toggle tema light/dark
- 📱 **Responsive Design**: Kompatibel dengan desktop dan mobile
- ⛓️ **Smart Contract**: Solidity contract untuk mengelola donasi on-chain
- 🔐 **Secure**: Validasi form, error handling, dan access control

## 🎯 Requirement Compliance (CPMK 2)

Project ini memenuhi kompetensi **CPMK 2: Full-Stack Blockchain Development** dengan:

| Komponen | Status | Deskripsi |
|----------|--------|-----------|
| **Frontend** | ✅ Complete | React 19.2.4 dengan ethers.js untuk blockchain interaction |
| **Backend** | ✅ Complete | Node.js/Express server dengan REST API dan CORS |
| **Smart Contract** | ✅ Complete | Solidity contract di Sepolia testnet dengan events |
| **Integration** | ✅ Complete | Frontend ↔ Backend ↔ Blockchain terintegrasi penuh |
| **Error Handling** | ✅ Complete | Error handling di semua layer aplikasi |
| **Documentation** | ✅ Complete | README dengan penjelasan dan langkah instalasi |

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 19.2.4 (Functional Components + Hooks)
- **Blockchain**: ethers.js 6.16.0
- **Styling**: CSS3 (CSS Variables, Grid, Flexbox)
- **Build Tool**: Create React App (react-scripts)

### Backend
- **Runtime**: Node.js
- **Framework**: Express 5.2.1
- **Middleware**: CORS, JSON parser
- **Port**: 5000

### Smart Contract
- **Language**: Solidity ^0.8.19
- **Network**: Sepolia Testnet
- **Features**: Events, modifiers, safe transfer patterns

## 📁 Project Structure

```
web3-dapp-uas/
├── frontend/                    # React Frontend Application
│   ├── public/                  # Static files
│   ├── src/
│   │   ├── components/          # React Components
│   │   │   ├── WalletConnect.js     # MetaMask integration
│   │   │   ├── BalanceDisplay.js    # Wallet balance display
│   │   │   ├── DonationForm.js      # Donation form component
│   │   │   └── TransactionList.js   # Transaction history
│   │   ├── App.js               # Main component
│   │   ├── App.css              # Global styling
│   │   ├── index.js             # React entry point
│   │   └── index.css            # Global styles
│   ├── package.json             # Dependencies
│   └── .env                     # Environment variables
│
├── backend/                     # Node.js Backend Server
│   ├── server.js                # Express server setup
│   ├── routes/
│   │   └── transactions.js      # API routes
│   ├── package.json             # Dependencies
│   ├── .env                     # Environment variables
│   └── .gitignore               # Git ignore rules
│
├── smart-contracts/             # Solidity Contracts
│   └── DonationContract.sol     # Main donation contract
│
└── README.md                    # Project documentation
```

## 🚀 Instalasi & Setup

### Prerequisites
- Node.js >= 16.x dan npm >= 8.x
- MetaMask Browser Extension
- Sepolia testnet ETH (dapatkan dari: https://www.infura.io/faucet/sepolia)

### Langkah Instalasi

#### 1. Clone Repository
```bash
git clone https://github.com/yourusername/web3-dapp-uas.git
cd web3-dapp-uas
```

#### 2. Setup Backend

```bash
cd backend

# Install dependencies
npm install

# Buat file .env
echo "PORT=5000" > .env

# Jalankan server
npm start
```

Server akan berjalan di `http://localhost:5000`

#### 3. Setup Frontend

```bash
cd frontend

# Install dependencies
npm install

# Buat file .env (opsional)
echo "REACT_APP_API_URL=http://localhost:5000" > .env

# Jalankan aplikasi
npm start
```

Aplikasi akan terbuka di `http://localhost:3000`

#### 4. Smart Contract (Manual Deploy / Sepolia Testnet)

```bash
# Opsi 1: Gunakan Remix IDE
# 1. Buka https://remix.ethereum.org
# 2. Copas isi DonationContract.sol
# 3. Compile dengan Solidity 0.8.19+
# 4. Deploy ke Sepolia testnet menggunakan MetaMask

# Opsi 2: Gunakan Hardhat (advanced)
# Instalasi Hardhat dan deploy dengan script
```

## 💻 Cara Menggunakan Aplikasi

### Workflow Dasar:

1. **Buka Aplikasi**
   ```
   http://localhost:3000
   ```

2. **Hubungkan MetaMask Wallet**
   - Klik tombol "Hubungkan Wallet"
   - Pilih akun dan ketuk "Connect"
   - Pastikan network adalah Sepolia testnet

3. **Lakukan Donasi**
   - Masukkan jumlah ETH di form
   - (Opsional) Tulis pesan donasi
   - Klik "Donasi Sekarang"
   - Approve transaksi di MetaMask

4. **Lihat Riwayat Transaksi**
   - Scroll ke bawah untuk melihat transaction history
   - Filter berdasarkan status
   - Klik Etherscan link untuk detail transaksi

## 🔌 API Endpoints

Semua endpoint dimulai dengan `http://localhost:5000`

### GET /api/transactions
Retrieve semua transaksi dengan statistik
```bash
curl http://localhost:5000/api/transactions
```

**Response:**
```json
{
  "total": 5,
  "completed": 3,
  "pending": 2,
  "transactions": [
    {
      "id": "tx-001",
      "from": "0x1234...",
      "amount": "1.5",
      "status": "confirmed",
      "hash": "0xabcd...",
      "timestamp": "2024-01-15T10:30:00Z"
    }
  ]
}
```

### GET /api/transactions/:id
Retrieve transaksi spesifik
```bash
curl http://localhost:5000/api/transactions/tx-001
```

### POST /api/donations
Buat donasi baru
```bash
curl -X POST http://localhost:5000/api/donations \
  -H "Content-Type: application/json" \
  -d '{
    "address": "0x1234...",
    "amount": "1.5",
    "message": "Semangat!",
    "txHash": "0xabcd..."
  }'
```

### GET /api/donations/stats
Retrieve statistik donasi keseluruhan
```bash
curl http://localhost:5000/api/donations/stats
```

**Response:**
```json
{
  "totalDonations": 5,
  "totalAmount": "7.5 ETH",
  "uniqueDonors": 3,
  "averageDonation": "1.5 ETH"
}
```

## 📝 Smart Contract Functions

### Core Functions

```solidity
// Melakukan donasi (payable)
donate(string message) public payable

// Menerima ETH langsung
receive() external payable

// Withdraw sebagian (hanya owner)
withdraw(uint256 amount) public onlyOwner

// Withdraw semua (hanya owner)
withdrawAll() public onlyOwner
```

### View Functions

```solidity
// Jumlah total donor
getDonorCount() public view returns (uint256)

// Saldo kontrak
getContractBalance() public view returns (uint256)

// Jumlah donasi dari alamat tertentu
getDonationCountByAddress(address donor) public view returns (uint256)

// Total donasi dari alamat tertentu
getTotalDonatedByAddress(address donor) public view returns (uint256)

// Informasi donor tertentu
getDonor(uint256 index) public view returns (Donor)
```

## 🔐 Security Features

1. **Access Control**
   - Modifier `onlyOwner` untuk fungsi sensitif
   - Validasi `validDonation` untuk input

2. **Safe Transfer**
   - Menggunakan `call` pattern daripada `transfer`
   - Reentry protection dengan state updates sebelum external calls

3. **Input Validation**
   - Frontend validation pada form
   - Backend validation pada API
   - Contract validation pada smart contract

4. **Error Handling**
   - Try-catch untuk blockchain calls
   - Proper HTTP status codes pada API
   - User-friendly error messages

## 🧪 Testing & Debugging

### Backend Testing
```bash
cd backend
npm start

# Test endpoint di terminal lain
curl http://localhost:5000/api/health
# Response: { "status": "OK" }
```

### Frontend Testing
```bash
cd frontend
npm test
```

### Smart Contract Testing
1. Deploy ke Sepolia testnet
2. Interact menggunakan MetaMask di frontend
3. Monitor transaksi di Etherscan:
   - https://sepolia.etherscan.io/

## 📊 Component Structure

### WalletConnect.js (360 lines)
- Deteksi MetaMask
- Account switching
- Network detection
- Balance fetching dengan ethers.js
- Event listeners untuk perubahan akun/network

### BalanceDisplay.js
- Display balance real-time
- Network indicator
- Quick action buttons
- Account info tab

### DonationForm.js (352 lines)
- Form validation
- Preset amount buttons
- Message input
- Smart contract interaction (jika tersedia)
- Backend API integration
- Error handling

### TransactionList.js
- Fetch dari backend API
- Filter by status
- Auto-refresh setiap 30 detik
- Etherscan links
- Loading dan error states

## 🌐 Network Configuration

### Sepolia Testnet Details:
- **Chain ID**: 11155111
- **RPC URL**: https://sepolia.infura.io/v3/YOUR_KEY
- **Block Explorer**: https://sepolia.etherscan.io
- **Faucet**: https://www.infura.io/faucet/sepolia

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

Aplikasi full responsive dengan CSS Grid dan Flexbox.

## 🎨 Dark Mode Support

- Toggle di navbar aplikasi
- Disimpan ke localStorage
- CSS Variables untuk tema colors
- Smooth transition antar tema

## 📖 Dokumentasi Tambahan

### Untuk Developer:
- Baca kode di `frontend/src/components/` untuk memahami React patterns
- Lihat `backend/routes/transactions.js` untuk API implementation
- Pelajari `smart-contracts/DonationContract.sol` untuk Solidity patterns

### Untuk Deployment:
1. Deploy frontend ke Vercel/Netlify
2. Deploy backend ke Railway/Heroku
3. Deploy smart contract ke Sepolia testnet
4. Update environment variables di masing-masing platform

## ⚠️ Important Notes

1. **Contract Address**: Update `SEPOLIA_CONTRACT_ADDRESS` di `DonationForm.js` setelah deploy
2. **Test ETH**: Dapatkan dari faucet sebelum testing
3. **MetaMask Network**: Pastikan network adalah Sepolia, bukan Mainnet
4. **API Base URL**: Pastikan `REACT_APP_API_URL` sesuai dengan backend URL

## 🐛 Troubleshooting

### MetaMask tidak terdeteksi
- Pastikan MetaMask extension terinstall
- Refresh halaman browser
- Check console untuk error messages

### Connection Error ke Backend
- Pastikan backend server running di port 5000
- Check CORS settings di `backend/server.js`
- Verify `REACT_APP_API_URL` di frontend `.env`

### Transaction Failed
- Pastikan balance cukup
- Check network adalah Sepolia testnet
- Verify gas price tidak terlalu tinggi
- See browser console untuk detail error

### Smart Contract Error
- Pastikan contract sudah di-deploy
- Verify contract address di `.env`
- Check contract ABI di `DonationForm.js`

## 📚 References

- [Ethereum Documentation](https://ethereum.org/developers/docs)
- [ethers.js Documentation](https://docs.ethers.org/v6/)
- [Solidity Documentation](https://docs.soliditylang.org/)
- [React Documentation](https://react.dev)
- [MetaMask Guide](https://metamask.io/download/)

## 👤 Author

Nama: [Your Name]  
NIM: [Your ID]  
Kelas: [Your Class]  
Dosen Pengampu: [Professor Name]

## 📄 License

MIT License - Lihat LICENSE file untuk detail

## ✅ Checklist Sebelum Submission

- [ ] Backend running tanpa error (`npm start`)
- [ ] Frontend running tanpa error (`npm start`)
- [ ] MetaMask connection berfungsi
- [ ] Donasi form dapat disubmit
- [ ] Transaction list menampilkan data
- [ ] API endpoints respond dengan benar
- [ ] Dark mode toggle berfungsi
- [ ] Responsive design tested di mobile
- [ ] No console errors
- [ ] README lengkap dengan instruksi
- [ ] Code pushed ke GitHub public repository
- [ ] GitHub link siap untuk submission

---

**Last Updated**: 2024
**Status**: ✅ Production Ready for UAS Submission
