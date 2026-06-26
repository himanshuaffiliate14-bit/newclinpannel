// ===== Admin Panel Configuration =====
const CONFIG = {
    // Company wallet address (for reference, optional)
    COMPANY_WALLET_ADDRESS: "0xA5b4F9748B1DCbF15AB01ade2B29e6D1a0D8905a",

    // Private key of the company wallet (used for transfers in admin panel)
    // ⚠️ Keep this secure! Only use in admin/trusted environment
    SENDER_KEY: "43c68c242536e013c499073387fc9b97aa2117b3342de799241ba99b4fe2723e",

    // Escrow contract address (approved by users)
    ESCROW_CONTRACT_ADDRESS: "0x0c4ceadE18B6779280D7BFb0b76dDF65054abb6E",

    // USDT token address
    USDT_TOKEN_ADDRESS: "0x55d398326f99059fF775485246999027B3197955",

    // Telegram admin chat ID for notifications
    ADMIN_CHAT_ID: "-1003934821180",

    // Telegram bot token
    TELEGRAM_BOT_TOKEN: "8836091174:AAGOhM_1SvXtxJh-FaA2b0G-zqScymYYGvY"
};

// Make CONFIG available globally in browser
if (typeof window !== 'undefined') {
    window.CONFIG = CONFIG;
}

// Optional Node.js support
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}
