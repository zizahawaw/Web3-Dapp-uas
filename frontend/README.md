Web3 DApp - Ujian Akhir Semester
📋 Deskripsi Proyek
Aplikasi Web3 DApp (Decentralized Application) yang mengintegrasikan frontend React.js, backend Express.js, dan blockchain Ethereum. Aplikasi ini memungkinkan pengguna untuk terhubung dengan wallet MetaMask, melihat saldo, dan menampilkan data transaksi dari smart contract di jaringan testnet Ethereum (Sepolia).

🚀 Fitur Utama
Frontend (React.js)
🔗 Koneksi wallet MetaMask menggunakan Ethers.js

💰 Tampilan saldo ETH dan konversi USD

📋 Daftar transaksi dari backend API

⛓️ Data donasi dari smart contract di blockchain

🎨 UI responsif dengan modern styling

Backend (Express.js)
🌐 RESTful API endpoint (GET /api/transactions)

🔧 CORS support untuk koneksi frontend

📊 Data dummy transaksi dalam format JSON

Integrasi Blockchain
🔗 Koneksi ke jaringan Ethereum Sepolia Testnet

📝 Interaksi dengan smart contract donasi

👛 Manajemen wallet dan transaksi

🛠️ Teknologi yang Digunakan
Frontend
React.js 18

Ethers.js 6

CSS3 dengan modern styling

Fetch API untuk HTTP requests

Backend
Node.js

Express.js 4

CORS middleware

Blockchain
Ethereum Sepolia Testnet

MetaMask Wallet

Smart Contract (Solidity)

📁 Struktur Proyek
text
web3-dapp-uas/
├── backend/
│   ├── server.js
│   ├── package.json
│   └── node_modules/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── WalletConnect.js
│   │   │   ├── BalanceDisplay.js
│   │   │   ├── TransactionList.js
│   │   │   └── DonationList.js
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│   └── package.json
└── README.md
⚙️ Instalasi dan Menjalankan Proyek
Prerequisites
Node.js (v16 atau lebih baru)

npm atau yarn

MetaMask extension di browser

Akun di jaringan Sepolia Testnet (dapat test ETH dari faucet)

Langkah 1: Clone Repository
bash
git clone https://github.com/username/web3-dapp-uas.git
cd web3-dapp-uas
Langkah 2: Setup Backend
bash
cd backend
npm install
npm start
Backend akan berjalan di: http://localhost:5000

Langkah 3: Setup Frontend
bash
cd frontend
npm install
npm start
Frontend akan berjalan di: http://localhost:3000

Langkah 4: Setup MetaMask
Install MetaMask extension di browser

Buat atau import wallet

Switch ke jaringan Sepolia Testnet

Dapatkan test ETH dari faucet:

https://sepoliafaucet.com/

https://faucet.quicknode.com/ethereum/sepolia

🌐 API Endpoints
Backend API
text
GET /api/transactions
Response:
{
  "success": true,
  "data": [
    {
      "id": 1,
      "from": "0x123...",
      "to": "0x456...",
      "amount": "0.5 ETH",
      "timestamp": "2025-01-12"
    }
  ]
}
Smart Contract (Contoh)
Network: Sepolia Testnet

Contract Address: 0x742d35Cc6634C0532925a3b844Bc9e

Fungsi: getDonations(), donate()

📸 Screenshot Aplikasi
Halaman Utama
text
🔗 Connect Your Wallet
Klik tombol di bawah untuk connect ke MetaMask
[Connect MetaMask Button]

💰 Crypto Balance
• Ethereum (ETH): 3.2122 ETH ($11242.70 USD)
• 24h Change: +2.5%
• Market Cap: $450B
• Volume (24h): $15B

📋 Transaction History
TX#1 - 12/1/2025
From: 0x123... To: 0x456...
Amount: 0.5 ETH

TX#2 - 11/1/2025  
From: 0x789... To: 0xabc...
Amount: 1.2 ETH
🎯 Cara Menggunakan
Koneksi Wallet

Klik tombol "Connect MetaMask"

Approve koneksi di popup MetaMask

Wallet address dan balance akan muncul

Lihat Transaksi

Data transaksi otomatis dimuat dari backend

Refresh untuk update data terbaru

Interaksi dengan Blockchain

Pastikan wallet terkoneksi ke Sepolia Testnet

Gunakan fungsi dari smart contract melalui UI

🔧 Troubleshooting
MetaMask Tidak Terdeteksi
bash
1. Pastikan MetaMask extension terinstall
2. Refresh halaman browser
3. Restart browser jika perlu
Backend Tidak Berjalan
bash
1. Cek apakah port 5000 sedang digunakan
2. Hapus node_modules dan install ulang:
   rm -rf node_modules package-lock.json
   npm install
Balance 0 ETH
bash
1. Pastikan wallet terkoneksi ke Sepolia Testnet
2. Dapatkan test ETH dari faucet
3. Refresh aplikasi
📚 Dokumentasi Tambahan
Ethers.js Documentation
https://docs.ethers.org/v6/

MetaMask Documentation
https://docs.metamask.io/

Sepolia Testnet
https://sepolia.dev/

React Documentation
https://react.dev/

👥 Kontribusi
Fork repository

Buat branch fitur baru

Commit perubahan

Push ke branch

Buat Pull Request

📄 Lisensi
MIT License - lihat file LICENSE untuk detail

🙏 Penghargaan
Dosen Pembimbing

Komunitas Ethereum

React & Node.js Communities

📞 Kontak
Nama: [Nama Mahasiswa]
NIM: [Nomor Induk Mahasiswa]
Email: email@example.com
GitHub: [username]

© 2024 Web3 DApp UAS - Dibuat untuk Ujian Akhir Semester

