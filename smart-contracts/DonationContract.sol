// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

/**
 * @title DonationContract
 * @dev Smart contract untuk sistem donasi ETH di Ethereum Sepolia testnet
 * @notice Contract ini memungkinkan pengguna mendonasikan ETH dan mencatat riwayat donasi
 */

contract DonationContract {
    
    // ============ Data Structures ============
    
    /**
     * @dev Struct untuk menyimpan informasi donor
     */
    struct Donor {
        address addr;           // Alamat wallet donor
        uint256 amount;         // Jumlah donasi dalam Wei
        uint256 timestamp;      // Waktu donasi
        string message;         // Pesan dari donor
    }
    
    // ============ State Variables ============
    
    Donor[] public donors;              // Array untuk menyimpan semua donor
    uint256 public totalDonations;      // Total donasi yang diterima
    address public owner;               // Pemilik contract
    
    // Mapping untuk tracking donasi per alamat
    mapping(address => uint256) public donationCount;
    mapping(address => uint256) public totalDonatedByAddress;
    
    // ============ Events ============
    
    /**
     * @dev Event yang dipanggil saat ada donasi baru
     */
    event DonationReceived(
        address indexed donor,
        uint256 amount,
        string message,
        uint256 timestamp
    );
    
    /**
     * @dev Event yang dipanggil saat owner menarik dana
     */
    event FundsWithdrawn(
        address indexed recipient,
        uint256 amount,
        uint256 timestamp
    );
    
    /**
     * @dev Event untuk tracking perubahan owner
     */
    event OwnershipTransferred(
        address indexed previousOwner,
        address indexed newOwner
    );
    
    // ============ Modifiers ============
    
    /**
     * @dev Modifier untuk memastikan hanya owner yang bisa memanggil function
     */
    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can call this function");
        _;
    }
    
    /**
     * @dev Modifier untuk memastikan donasi lebih dari 0
     */
    modifier validDonation() {
        require(msg.value > 0, "Donation must be greater than 0");
        _;
    }
    
    // ============ Constructor ============
    
    /**
     * @dev Menginisialisasi contract dan set msg.sender sebagai owner
     */
    constructor() {
        owner = msg.sender;
    }
    
    // ============ Core Functions ============
    
    /**
     * @dev Fungsi untuk melakukan donasi
     * @param _message Pesan dari donor (optional)
     */
    function donate(string memory _message) public payable validDonation {
        // Catat donasi
        donors.push(Donor({
            addr: msg.sender,
            amount: msg.value,
            timestamp: block.timestamp,
            message: _message
        }));
        
        // Update total donasi
        totalDonations += msg.value;
        donationCount[msg.sender]++;
        totalDonatedByAddress[msg.sender] += msg.value;
        
        // Emit event
        emit DonationReceived(msg.sender, msg.value, _message, block.timestamp);
    }
    
    /**
     * @dev Fallback function untuk menerima donasi langsung tanpa pesan
     */
    receive() external payable {
        donate("");
    }
    
    // ============ Withdrawal Functions ============
    
    /**
     * @dev Menarik sejumlah dana tertentu (hanya owner)
     * @param _amount Jumlah yang ingin ditarik dalam Wei
     */
    function withdraw(uint256 _amount) public onlyOwner {
        require(_amount > 0, "Withdrawal amount must be greater than 0");
        require(_amount <= address(this).balance, "Insufficient contract balance");
        
        // Transfer dana
        (bool success, ) = payable(owner).call{value: _amount}("");
        require(success, "Transfer failed");
        
        emit FundsWithdrawn(owner, _amount, block.timestamp);
    }
    
    /**
     * @dev Menarik semua dana dari contract (hanya owner)
     */
    function withdrawAll() public onlyOwner {
        uint256 balance = address(this).balance;
        require(balance > 0, "No balance to withdraw");
        
        (bool success, ) = payable(owner).call{value: balance}("");
        require(success, "Transfer failed");
        
        emit FundsWithdrawn(owner, balance, block.timestamp);
    }
    
    // ============ View/Query Functions ============
    
    /**
     * @dev Mendapatkan jumlah total donor
     * @return Jumlah donor yang pernah donasi
     */
    function getDonorCount() public view returns (uint256) {
        return donors.length;
    }
    
    /**
     * @dev Mendapatkan saldo contract saat ini
     * @return Saldo contract dalam Wei
     */
    function getContractBalance() public view returns (uint256) {
        return address(this).balance;
    }
    
    /**
     * @dev Mendapatkan total donasi dalam ETH (bukan Wei)
     * @return Total donasi dalam ETH
     */
    function getTotalDonationsInETH() public view returns (uint256) {
        return totalDonations / 1 ether;
    }
    
    /**
     * @dev Mendapatkan informasi donor berdasarkan index
     * @param _index Index donor dalam array
     * @return Tuple (address, amount, timestamp, message)
     */
    function getDonorInfo(uint256 _index) 
        public 
        view 
        returns (
            address donorAddress,
            uint256 amount,
            uint256 timestamp,
            string memory message
        ) 
    {
        require(_index < donors.length, "Invalid donor index");
        
        Donor memory donor = donors[_index];
        return (donor.addr, donor.amount, donor.timestamp, donor.message);
    }
    
    /**
     * @dev Mendapatkan jumlah donasi dari alamat tertentu
     * @param _address Alamat yang ingin dicek
     * @return Jumlah donasi dari alamat tersebut
     */
    function getDonationCountByAddress(address _address) 
        public 
        view 
        returns (uint256) 
    {
        return donationCount[_address];
    }
    
    /**
     * @dev Mendapatkan total donasi dari alamat tertentu
     * @param _address Alamat yang ingin dicek
     * @return Total donasi dari alamat tersebut dalam Wei
     */
    function getTotalDonatedByAddress(address _address) 
        public 
        view 
        returns (uint256) 
    {
        return totalDonatedByAddress[_address];
    }
    
    /**
     * @dev Mendapatkan rata-rata donasi per donor
     * @return Rata-rata donasi dalam Wei
     */
    function getAverageDonation() public view returns (uint256) {
        if (donors.length == 0) return 0;
        return totalDonations / donors.length;
    }
    
    /**
     * @dev Mendapatkan donasi terbesar
     * @return Jumlah donasi terbesar dalam Wei
     */
    function getLargestDonation() public view returns (uint256) {
        if (donors.length == 0) return 0;
        
        uint256 largest = 0;
        for (uint256 i = 0; i < donors.length; i++) {
            if (donors[i].amount > largest) {
                largest = donors[i].amount;
            }
        }
        return largest;
    }
    
    // ============ Utility Functions ============
    
    /**
     * @dev Transfer ownership ke alamat baru (hanya owner)
     * @param _newOwner Alamat owner baru
     */
    function transferOwnership(address _newOwner) public onlyOwner {
        require(_newOwner != address(0), "Invalid new owner address");
        require(_newOwner != owner, "New owner is same as current owner");
        
        address previousOwner = owner;
        owner = _newOwner;
        
        emit OwnershipTransferred(previousOwner, _newOwner);
    }
    
    /**
     * @dev Mendapatkan semua informasi donor dalam satu kali panggil
     * @return Array dari semua donor
     */
    function getAllDonors() public view returns (Donor[] memory) {
        return donors;
    }
}
