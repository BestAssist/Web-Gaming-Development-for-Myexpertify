import { Box } from "@mui/material";
import { makeStyles } from "@mui/styles";
import { useEffect, useState } from "react";
import { ethers } from "ethers";

const useStyles = makeStyles(() => ({
    AccountContainer: {
        marginTop: '20px',
        color: '#FFF'
    },
    AccountTitle: {
        fontSize: '28px',
        fontWeight: '700',
        marginBottom: '15px',
        textTransform: 'uppercase'
    },
    AccountCard: {
        background: '#424253',
        borderRadius: '8px',
        padding: '15px',
        marginBottom: '10px',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px'
    },
    AccountAddress: {
        fontSize: '14px',
        fontWeight: '600',
        color: '#BA6AFF',
        wordBreak: 'break-all'
    },
    BalanceRow: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        fontSize: '14px'
    },
    BalanceLabel: {
        color: '#AAA',
        fontWeight: '500'
    },
    BalanceValue: {
        fontWeight: '700',
        color: '#FFF'
    },
    USDValue: {
        fontSize: '16px',
        fontWeight: '700',
        color: '#5A45D1'
    },
    LoadingText: {
        color: '#AAA',
        fontSize: '14px',
        textAlign: 'center',
        padding: '20px'
    },
    ErrorText: {
        color: '#EC4F5B',
        fontSize: '14px',
        textAlign: 'center',
        padding: '20px'
    }
}));

const MetaMaskAccounts = () => {
    const classes = useStyles();
    const [accounts, setAccounts] = useState([]);
    const [accountsData, setAccountsData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [ethPrice, setEthPrice] = useState(0);

    useEffect(() => {
        loadMetaMaskAccounts();
        fetchEthPrice();
    }, []);

    const fetchEthPrice = async () => {
        try {
            const response = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=ethereum&vs_currencies=usd');
            const data = await response.json();
            setEthPrice(data.ethereum.usd);
        } catch (error) {
            console.error('Error fetching ETH price:', error);
            setEthPrice(0);
        }
    };

    const loadMetaMaskAccounts = async () => {
        if (!window.ethereum) {
            setError('MetaMask is not installed');
            setLoading(false);
            return;
        }

        try {
            // First, request account access to ensure MetaMask is unlocked
            const accountsList = await window.ethereum.request({ method: "eth_requestAccounts" });

            if (accountsList.length === 0) {
                setError('No accounts found. Please create an account in MetaMask.');
                setLoading(false);
                return;
            }

            setAccounts(accountsList);

            const provider = new ethers.providers.Web3Provider(window.ethereum);

            // Fetch balance for each account
            const accountsWithBalances = await Promise.all(
                accountsList.map(async (account) => {
                    try {
                        const balance = await provider.getBalance(account);
                        const ethBalance = ethers.utils.formatEther(balance);
                        return {
                            address: account,
                            balance: ethBalance
                        };
                    } catch (err) {
                        console.error(`Error fetching balance for ${account}:`, err);
                        return {
                            address: account,
                            balance: '0'
                        };
                    }
                })
            );

            setAccountsData(accountsWithBalances);
            setLoading(false);
        } catch (error) {
            console.error('Error loading MetaMask accounts:', error);
            if (error.code === 4001) {
                setError('Please connect your MetaMask wallet');
            } else {
                setError('Failed to load accounts. Please unlock MetaMask.');
            }
            setLoading(false);
        }
    };

    const formatAddress = (address) => {
        return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
    };

    const calculateUSD = (ethBalance) => {
        const usdValue = parseFloat(ethBalance) * ethPrice;
        return usdValue.toFixed(2);
    };

    if (loading) {
        return (
            <Box className={classes.AccountContainer}>
                <Box className={classes.LoadingText}>Loading MetaMask accounts...</Box>
            </Box>
        );
    }

    if (error) {
        return (
            <Box className={classes.AccountContainer}>
                <Box className={classes.ErrorText}>{error}</Box>
            </Box>
        );
    }

    return (
        <Box className={classes.AccountContainer}>
            {accountsData.map((account, index) => (
                <Box key={index} className={classes.AccountCard}>
                    <Box className={classes.AccountAddress}>
                        Account {index + 1}: {formatAddress(account.address)}
                    </Box>
                    <Box className={classes.BalanceRow}>
                        <span className={classes.BalanceLabel}>ETH Balance:</span>
                        <span className={classes.BalanceValue}>
                            {parseFloat(account.balance).toFixed(6)} ETH
                        </span>
                    </Box>
                    <Box className={classes.BalanceRow}>
                        <span className={classes.BalanceLabel}>USD Value:</span>
                        <span className={classes.USDValue}>
                            ${calculateUSD(account.balance)}
                        </span>
                    </Box>
                </Box>
            ))}
        </Box>
    );
};

export default MetaMaskAccounts;
