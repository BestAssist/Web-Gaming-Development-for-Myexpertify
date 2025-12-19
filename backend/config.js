module.exports = {
    SERVER_PORT: 5000,
    JWT: {
        expireIn: '1h',
        secret: 'PLAYZELOSECRET'
    },

    DB: 'mongodb+srv://forevershiningstar299_db_user:GY9dEhEvlxIEMPAd@cloud00.lmsobp6.mongodb.net/crypto?retryWrites=true',
    // DB: 'mongodb://localhost:27017/ad',
    MANAGEMENT_OPTION: {
        port: 4000
    },
    TATUM_OPTION: {
        testnet: {
            apikey: 't-691c3b82259e38c1aa9a9d0f-59f51d81c17d435c8e4850a0',
            virtualAccount: 'PlayZeloPaymentTestnet',
            withdrawFee: '0.00001'
        },
        mainnet: {
            apikey: 't-691c3b82259e38c1aa9a9d0f-08b1ecc296fc4d938300ee48',
            virtualAccount: 'PlayZeloPaymentMainnet',
            withdrawFee: '0.00001'
        }
    },
    INFURA_OPTION: {
        testnet: {
            providerUrl: 'https://sepolia.infura.io/v3/69b01f7c51d044c0a7883220a2104df3'
        },
        mainnet: {
            providerUrl: 'https://mainnet.infura.io/v3/69b01f7c51d044c0a7883220a2104df3'
        }
    },
    TRONWEB_OPTION: {
        testnet: {
            providerUrl: 'https://api.shasta.trongrid.io'
        },
        mainnet: {
            providerUrl: 'https://api.trongrid.io'
        }
    },
    BINANCE_URL: {
        testnet: {
            providerUrl: 'https://data-seed-prebsc-1-s1.binance.org:8545'
        },
        mainnet: {
            providerUrl: 'https://bsc-dataseed.binance.org/'
        }
    },
    BINANCE_ABI: [
        {
            "constant": false,
            "inputs": [
                {
                    "internalType": "address",
                    "name": "spender",
                    "type": "address"
                },
                {
                    "internalType": "uint256",
                    "name": "amount",
                    "type": "uint256"
                }
            ],
            "name": "approve",
            "outputs": [
                {
                    "internalType": "bool",
                    "name": "",
                    "type": "bool"
                }
            ],
            "payable": false,
            "stateMutability": "nonpayable",
            "type": "function"
        },
        {
            "constant": false,
            "inputs": [
                {
                    "internalType": "address",
                    "name": "sender",
                    "type": "address"
                },
                {
                    "internalType": "address",
                    "name": "recipient",
                    "type": "address"
                },
                {
                    "internalType": "uint256",
                    "name": "amount",
                    "type": "uint256"
                }
            ],
            "name": "transferFrom",
            "outputs": [
                {
                    "internalType": "bool",
                    "name": "",
                    "type": "bool"
                }
            ],
            "payable": false,
            "stateMutability": "nonpayable",
            "type": "function"
        }
    ],
    NETWORK: 'mainnet',
    SUBSCRIBE_URL: 'http://localhost:5000/api/v0/payment/webhook-handler',
    // SUBSCRIBE_URL: 'https://backend.memewarsx.com/api/v0/payment/webhook-handler',
    DEV_MDOE: true
};