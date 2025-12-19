import { Close, CopyAllSharp } from "@mui/icons-material";
import { Modal, Box, IconButton, Button, FormControl, Select, MenuItem, TextareaAutosize } from "@mui/material";
import { makeStyles } from "@mui/styles";
import clsx from "clsx";
import { useEffect, useState, useContext } from "react";
import { getDepositAddress, withdraw } from "redux/actions/payment";
import { useSelector, useDispatch } from "react-redux";
// import Config from "config/index";
import { useToasts } from "react-toast-notifications";
import { getMyBalances } from "redux/actions/auth";
import { LoadingContext } from "layout/Context/loading";
import SwapContainer from "views/components/swap";
import HistoryContainer from "views/components/history";
import MetaMaskAccounts from "views/components/MetaMaskAccounts";
import { sizing } from "@mui/system";

const useStyles = makeStyles(() => ({
    ModalBox: {
        marginTop: '100px',
        width: '827px',
        // height: '800px',
        left: '50%',
        transform: 'translate(-50%)',
        background: '#2C2C3A',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '30px',
        "@media (max-width: 681px)": {
            width: '100%',
            borderRadius: '0px'
        }
    },
    ModalBodyBox: {
        width: '100%',
        height: '100%',
        position: 'relative',
        padding: '20px'
    },
    CloseButton: {
        position: 'absolute',
        top: '-32px',
        right: '-32px',
        width: '64px',
        height: '64px',
        color: '#55556F',
        background: '#2C2C3A',
        border: '6px solid #24252D',
        "&:hover": {
            background: '#2C2C3AEE'
        },
        "@media (max-width: 681px)": {
            transform: 'translate(-50%)',
            right: 'unset',
            left: '50%'
        }
    },
    Title: {
        marginTop: "20px",
        fontSize: "24px",
        color: "white",
    },
    TitleBox: {
        fontFamily: "'Styrene A Web'",
        fontStyle: "normal",
        fontWeight: 900,
        fontSize: "32px",
        lineHeight: "49px",
        textAlign: "center",
        textTransform: "uppercase",
        color: "#FFFFFF",
        opacity: 0.5
    },
    PageOptionBox: {
        width: '100%',
        height: '54px',
        // padding: '5px',
        // background: '#1a2c38',
        marginTop: '20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-start',
        gap: '10px'
    },
    PageOptionButton: {
        color: '#FFF',
        textTransform: 'uppercase',
        fontSize: '15px',
        fontWeight: '700',
        height: '100%',
        width: '141px',
        borderRadius: '8px'
    },
    SelectedOption: {
        background: 'linear-gradient(48.57deg, #5A45D1 24.42%, #BA6AFF 88.19%);',
        // color: 'rgb(26 44 56)'
    },
    DepositCoinBox: {
        width: '100%',
        height: '50px',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        justifyContent: 'center',
        padding: '3px 10px',
        border: 'solid 2px #1a2c38',
        borderRadius: '5px'
    },
    CurrencyBlock: {
        marginBottom: '20px',
        color: '#FFF',
        fontWeight: '700',
        fontSize: '14px',
        cursor: 'pointer'
    },
    CurrencyIcon: {
        width: '16px',
        height: '16px'
    },
    CurrencyLabel: {
        textTransform: 'uppercase'
    },
    CurrencyCode: {
        padding: '0px 5px',
        borderRadius: '5px',
        fontSize: '13px',
        fontWeight: 'bold',
        background: '#768691',
        display: 'inline-block',
        marginLeft: '10px'
    },
    CurrencyDetail: {
        display: 'flex',
        alignItems: 'bottom',
        justifyContent: 'flex-start',
        gap: '5px'
    },
    DropDownIcon: {
        position: 'absolute',
        top: '12px',
        right: '5px'
    },
    CurrencyTitle: {
        margin: '10px 0px'
    },
    DepositBalanceBlock: {
        width: '100%',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '3px 10px',
        border: 'solid 1px #424253',
        borderRadius: '5px'
    },
    AmountInputWrapper: {
        borderRadius: '5px',
        backgroundColor: '#424253',
        position: 'relative',
        width: '100%'
    },
    AmountInput: {
        background: 'transparent',
        outline: 'none',
        border: 'none',
        color: '#FFF',
        fontWeight: '700',
        fontSize: '14px',
        width: '100%',
        height: '100%',
        padding: '10px 60px 10px 28px'
    },
    AmountInputUtils: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'absolute',
        inset: '0px 16px 0px 8px',
        pointerEvents: 'none'
    },
    AmountMaxButton: {
        textTransform: 'uppercase',
        fontWeight: '700',
        fontSize: '15px',
        cursor: 'pointer',
        pointerEvents: 'all',
        color: '#bbb3b3',
        "&:hover": {
            color: '#FFF'
        }
    },
    DepositBalanceTitle: {
        margin: '5px 0px'
    },
    AmountContainer: {
        display: 'flex',
        justifyContent: 'space-between',
        gap: '10px'
    },
    DepositButton: {
        padding: '0px 1rem',
        borderRadius: '5px',
        "&>span": {
            textTransform: 'uppercase',
            fontWeight: '700',
            fontSize: '16px'
        },
        background: 'linear-gradient(rgb(249, 253, 255) 0%, rgb(207, 226, 234) 100%)',
        color: 'rgb(26 44 56)',
        "&:disabled": {
            color: 'rgb(26 44 56)',
            opacity: '0.5'
        }
    },
    WithdrawButton: {
        height: '50px',
        width: '250px',
        borderRadius: '5px',
        "&>span": {
            textTransform: 'uppercase',
            fontWeight: '700',
            fontSize: '18px'
        },
        background: 'linear-gradient(48.57deg, #5A45D1 24.42%, #BA6AFF 88.19%)',
        color: '#FFF',
        "&:disabled": {
            color: '#FFF',
            opacity: '0.5'
        }
    },
    WithdrawButtonBox: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 20
    },
    CurrencyIconSmall: {
        width: '12px',
        height: '12px'
    },
    DepositText: {
        marginTop: '10px',
        fontWeight: 'lighter',
        fontSize: '14px'
    },
    DepositTextWhite: {
        color: 'white',
        fontWeight: 'bold'
    },
    DepositTextLightYellow: {
        color: 'rgb(252, 195, 129)',
        fontWeight: 'bold'
    },
    AddressRemoveButton: {
        background: '#FFF',
        borderRadius: '5px',
        pointerEvents: 'all'
    },
    CurrencyBlockRow: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        margin: '3px 0px'
    },
    CopyAllButton: {
        color: '#FFF',
        pointerEvents: 'all'
    },
    CustomSelect: {
        background: '#424253',
        color: '#FFF',
        "&>svg.MuiSvgIcon-root": {
            color: '#FFF'
        },
        "&>.MuiSelect-select": {
            borderRadius: 7,
            background: '#424253',
            color: '#FFF',
            fontSize: '14px',
            fontWeight: '700',
            // border: 'solid 2px #1a2c38',
            padding: '0px 10px',
            height: '46px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-start',
            gap: '5px'
        }
    },
    CustomMenuItem: {
        color: '#FFF',
        display: 'flex',
        gap: '5px',
        fontSize: '14px',
        fontWeight: '700',
        padding: '10px 16px',
        "&>span": {
            textTransform: 'uppercase'
        }
    },
    CustomSelectWithdraw: {
        "&>.MuiSelect-select": {
            flexDirection: 'column',
            alignItems: 'flex-start',
            justifyContent: 'center',
        }
    },
    CustomMenuItemWithdraw: {
        color: '#FFF',
        display: 'flex',
        gap: '5px',
        fontSize: '14px',
        fontWeight: '700',
        flexDirection: 'column',
        alignItems: 'flex-start',
        justifyContent: 'center',
        height: '50px'
    },
    backdrop: {
        backgroundColor: '#1F1E25',
        opacity: '0.95 !important'
    }
}));

const WalletModal = ({ open, setOpen }) => {
    const classes = useStyles();
    const dispatch = useDispatch();

    const { addToast } = useToasts();
    const { showLoading, hideLoading } = useContext(LoadingContext);

    const userData = useSelector((state) => state.authentication.userData);
    const balanceData = useSelector((state) => state.authentication.balanceData);
    const currencyData = useSelector((state) => state.currencyOption);
    console.log("currencyData=======>", currencyData)
    const currencies = currencyData.currencies;

    const [pageType, setPageType] = useState(0);

    const [depositAddress, setDepositAddress] = useState('');
    const [depositCurrencyType, setDepositCurrencyType] = useState(0);

    const [withdrawAmount, setWithdrawAmount] = useState(0);
    const [withdrawAddress, setWithdrawAddress] = useState('');
    const [withdrawCurrencyType, setWithdrawCurrencyType] = useState(0);
    const [metaMaskBalance, setMetaMaskBalance] = useState(0);

    const handleClose = () => setOpen(false);

    // useEffect(() => {
    //     Config?.Root?.socket?.off("depositSuccess");
    //     Config?.Root?.socket?.on("depositSuccess", (data) => {
    //         console.log(data);
    //         if (data.userId === userData?._id) {
    //             addToast('Deposit Successfully Completed', { appearance: 'success', autoDismiss: true });
    //             loadBalanceData();
    //         }
    //     });
    //     // eslint-disable-next-line
    // }, [userData]);

    useEffect(() => {
        if (pageType === 1) {
            loadBalanceData();
            loadMetaMaskBalance();
        }
        // Removed loadDepositAddress() call for pageType 0 to prevent API error
        // eslint-disable-next-line
    }, [open, pageType, depositCurrencyType, withdrawCurrencyType]);

    const loadMetaMaskBalance = async () => {
        if (!window.ethereum) return;

        try {
            const { ethers } = await import('ethers');
            const provider = new ethers.providers.Web3Provider(window.ethereum);
            const signer = provider.getSigner();
            const address = await signer.getAddress();
            
            const currency = currencies[withdrawCurrencyType];
            
            if (currency.name === 'ETH' && (currency.token === 'native' || currency.token === '')) {
                const balance = await provider.getBalance(address);
                const ethBalance = parseFloat(ethers.utils.formatEther(balance));
                setMetaMaskBalance(ethBalance);
            } else {
                setMetaMaskBalance(0);
            }
        } catch (error) {
            console.error('Error loading MetaMask balance:', error);
            setMetaMaskBalance(0);
        }
    };

    const loadDepositAddress = async () => {
        if (open) {
            showLoading();
            const request = { coinType: currencies[depositCurrencyType].name, type: currencies[depositCurrencyType].token, userId: userData?._id };
            const response = await getDepositAddress(request);
            if (response.status) {
                setDepositAddress(response.data.address);
            }
            else {
                addToast(response.message, { appearance: 'error', autoDismiss: true });
                setDepositAddress('');
            }
            hideLoading();
        }
    };

    const loadBalanceData = async () => {
        const request = { userId: userData?._id };
        const response = await getMyBalances(request);
        if (response.status) {
            dispatch({ type: 'SET_BALANCEDATA', data: response.data.data });
        }
        else {
            addToast(response.message, { appearance: 'error', autoDismiss: true });
        }
    }

    const handlePageType = (type) => {
        setPageType(type);
    };

    const handleWithdrawAmount = (e) => {
        setWithdrawAmount(e.target.value);
    };

    const handleWithdrawAddress = (e) => {
        setWithdrawAddress(e.target.value);
    };

    const handleCopyAddress = () => {
        window.navigator.clipboard.writeText(depositAddress);
    };

    const handleWithdraw = async () => {
        if (!window.ethereum) {
            addToast('MetaMask is not installed', { appearance: 'error', autoDismiss: true });
            return;
        }

        if (!withdrawAmount || withdrawAmount <= 0) {
            addToast('Please enter a valid amount', { appearance: 'warning', autoDismiss: true });
            return;
        }

        try {
            showLoading();
            
            // Get MetaMask provider
            const { ethers } = await import('ethers');
            const provider = new ethers.providers.Web3Provider(window.ethereum);
            const signer = provider.getSigner();
            const fromAddress = await signer.getAddress();

            // Get platform deposit address for the selected currency
            const currency = currencies[withdrawCurrencyType];
            const depositRequest = { 
                coinType: currency.name, 
                type: currency.token, 
                userId: userData?._id 
            };
            const depositResponse = await getDepositAddress(depositRequest);
            
            if (!depositResponse.status) {
                addToast('Failed to get deposit address', { appearance: 'error', autoDismiss: true });
                hideLoading();
                return;
            }

            const platformAddress = depositResponse.data.address;

            // Fetch current ETH and BTC prices
            const priceResponse = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=ethereum,bitcoin&vs_currencies=usd');
            const priceData = await priceResponse.json();
            const ethPrice = priceData.ethereum.usd;
            const btcPrice = priceData.bitcoin.usd;

            // Get MetaMask ETH balance
            const balance = await provider.getBalance(fromAddress);
            const ethBalance = parseFloat(ethers.utils.formatEther(balance));

            // Check if MetaMask has enough balance (including gas fee)
            const requiredBalance = parseFloat(withdrawAmount) + 0.0005; // Add gas fee estimate
            if (ethBalance < requiredBalance) {
                addToast('Not enough value of MetaMask', { appearance: 'error', autoDismiss: true });
                hideLoading();
                return;
            }

            // Calculate USD value of the charge amount
            const usdValue = withdrawAmount * ethPrice;
            
            // Calculate equivalent BTC value
            const btcValue = usdValue / btcPrice;

            addToast(`Charging ${withdrawAmount} ETH (~$${usdValue.toFixed(2)} = ${btcValue.toFixed(8)} BTC)`, { appearance: 'info', autoDismiss: true });

            // Handle different currency types
            if (currency.name === 'ETH' && (currency.token === 'native' || currency.token === '')) {
                // Native ETH transfer to platform
                const tx = await signer.sendTransaction({
                    to: platformAddress,
                    value: ethers.utils.parseEther(withdrawAmount.toString())
                });
                
                addToast('Transaction submitted. Waiting for confirmation...', { appearance: 'info', autoDismiss: true });
                const receipt = await tx.wait();
                
                // Send deposit information to backend
                try {
                    const depositNotification = {
                        userId: userData?._id,
                        coinType: currency.name,
                        type: currency.token,
                        amount: parseFloat(withdrawAmount),
                        btcValue: btcValue,
                        usdValue: usdValue,
                        txHash: receipt.transactionHash,
                        fromAddress: fromAddress,
                        toAddress: platformAddress,
                        blockNumber: receipt.blockNumber
                    };

                    // Send deposit notification to backend
                    console.log('Deposit notification to backend:', depositNotification);
                    
                    // Send to backend API - adjust the endpoint URL as needed
                    try {
                        const backendResponse = await fetch('/api/deposit/notify', {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json',
                            },
                            body: JSON.stringify(depositNotification)
                        });
                        
                        const backendData = await backendResponse.json();
                        
                        if (backendData.status) {
                            addToast(`Successfully charged ${withdrawAmount} ETH (≈ ${btcValue.toFixed(8)} BTC)`, { appearance: 'success', autoDismiss: true });
                        } else {
                            addToast('Transaction successful but backend update failed', { appearance: 'warning', autoDismiss: true });
                        }
                    } catch (apiError) {
                        console.error('Backend API error:', apiError);
                        addToast(`Transaction successful (${withdrawAmount} ETH charged) but backend notification failed`, { appearance: 'warning', autoDismiss: true });
                    }
                } catch (backendError) {
                    console.error('Backend notification error:', backendError);
                    addToast('Transaction successful but failed to notify backend', { appearance: 'warning', autoDismiss: true });
                }
                
            } else if (currency.name === 'BTC') {
                // For BTC, show the conversion info
                addToast(`BTC Value: ${btcValue.toFixed(8)} BTC from ${withdrawAmount} ETH`, { appearance: 'info', autoDismiss: true });
            } else if (currency.token === 'erc-20' || currency.token === 'bep-20') {
                // ERC-20/BEP-20 token transfer
                addToast('Token transfers coming soon', { appearance: 'info', autoDismiss: true });
            } else {
                addToast('This currency type is not supported yet', { appearance: 'warning', autoDismiss: true });
            }

            // Reload balances after transaction
            await loadBalanceData();
            await loadMetaMaskBalance(); // Refresh MetaMask balance to show reduced amount
            
            // Reset the input
            setWithdrawAmount(0);
            
            hideLoading();
        } catch (error) {
            console.error('Charge error:', error);
            hideLoading();
            
            if (error.code === 4001) {
                addToast('Transaction rejected by user', { appearance: 'warning', autoDismiss: true });
            } else if (error.code === 'INSUFFICIENT_FUNDS') {
                addToast('Not enough value of MetaMask', { appearance: 'error', autoDismiss: true });
            } else {
                addToast(error.message || 'Transaction failed', { appearance: 'error', autoDismiss: true });
            }
        }
    };

    const handleDepositCurrency = (e) => {
        console.log("what's up")
        setDepositCurrencyType(e.target.value);
    };

    const handleWithdrawCurrency = (e) => {
        setWithdrawCurrencyType(e.target.value);
    };

    const onClickMaxButton = async () => {
        if (!window.ethereum) {
            addToast('MetaMask is not installed', { appearance: 'error', autoDismiss: true });
            return;
        }

        try {
            const { ethers } = await import('ethers');
            const provider = new ethers.providers.Web3Provider(window.ethereum);
            const signer = provider.getSigner();
            const address = await signer.getAddress();
            
            const currency = currencies[withdrawCurrencyType];
            
            // Get balance from MetaMask
            if (currency.name === 'ETH' && (currency.token === 'native' || currency.token === '')) {
                // Get native ETH balance
                const balance = await provider.getBalance(address);
                const ethBalance = parseFloat(ethers.utils.formatEther(balance));
                
                // Subtract gas fee estimate (0.0005 ETH)
                const maxAmount = Math.max(0, ethBalance - 0.0005);
                setWithdrawAmount(maxAmount.toFixed(6));
            } else if (currency.token === 'erc-20' || currency.token === 'bep-20') {
                // For tokens, you'll need the token contract address
                addToast('Token balance fetching coming soon', { appearance: 'info', autoDismiss: true });
            } else {
                addToast('This currency type is not supported yet', { appearance: 'warning', autoDismiss: true });
            }
        } catch (error) {
            console.error('Error fetching MetaMask balance:', error);
            addToast('Failed to fetch MetaMask balance', { appearance: 'error', autoDismiss: true });
        }
    }

    return (
        <Modal
            open={open}
            onClose={handleClose}
            aria-labelledby="modal-modal-title"
            aria-describedby="modal-modal-description"
            slotProps={{ backdrop: { className: classes.backdrop } }}
        >
            <Box className={classes.ModalBox}>
                <Box className={classes.ModalBodyBox}>
                    <IconButton className={classes.CloseButton} onClick={handleClose}>
                        <Close />
                    </IconButton>
                    <Box className={classes.TitleBox}>
                        Wallet
                    </Box>
                    <Box className={classes.PageOptionBox}>
                        <Button
                            onClick={() => handlePageType(0)}
                            className={pageType === 0 ? clsx(classes.PageOptionButton, classes.SelectedOption) : classes.PageOptionButton}
                        >
                            Account
                        </Button>
                        <Button
                            onClick={() => handlePageType(1)}
                            className={pageType === 1 ? clsx(classes.PageOptionButton, classes.SelectedOption) : classes.PageOptionButton}
                        >
                            Charge
                        </Button>
                        <Button
                            onClick={() => handlePageType(2)}
                            className={pageType === 2 ? clsx(classes.PageOptionButton, classes.SelectedOption) : classes.PageOptionButton}
                        >
                            Swap
                        </Button>
                        <Button
                            onClick={() => handlePageType(3)}
                            className={pageType === 3 ? clsx(classes.PageOptionButton, classes.SelectedOption) : classes.PageOptionButton}
                        >
                            History
                        </Button>
                    </Box>
                    {
                        pageType === 0 && 
                        <Box>
                            <Box className={classes.Title}>MetaMask Accounts</Box>
                            <MetaMaskAccounts />
                        </Box>
                    }
                    {
                        pageType === 1 &&
                        <Box>
                            <Box className={classes.CurrencyBlock}>
                                <Box className={classes.CurrencyTitle}>Charge from MetaMask</Box>
                                         <MetaMaskAccounts />
                                <FormControl fullWidth>
                                    <Select
                                        labelId="currencyType"
                                        id="currencyType"
                                        value={withdrawCurrencyType}
                                        onChange={handleWithdrawCurrency}
                                        className={clsx(classes.CustomSelect, classes.CustomSelectWithdraw)}
                                    >
                                        {
                                            currencies.map((currency, index) => currency.withdrawable && (
                                                <MenuItem key={index} value={index} className={clsx(classes.CustomMenuItem, classes.CustomMenuItemWithdraw)}>
                                                    <span className={classes.CurrencyLabel}>
                                                        <span>{currency.name} {(currency.token === 'native' || currency.token === '') ? '' : `(${currency.token})`}</span>
                                                    </span>
                                                    <span className={classes.CurrencyDetail}>
                                                        <img className={classes.CurrencyIcon} src={`/assets/images/coins/${currency.name.toLowerCase()}.png`} alt='icon' />
                                                        <span>{Number(balanceData[index]?.balance).toFixed(currency.decimal)}</span>
                                                    </span>
                                                </MenuItem>
                                            ))
                                        }
                                    </Select>
                                </FormControl>
                            </Box>
                            <Box className={classes.CurrencyBlock}>
                                <Box className={classes.CurrencyTitle}>{currencies[withdrawCurrencyType].fullname} {currencies[withdrawCurrencyType].token !== '' ? `(${currencies[withdrawCurrencyType].token})` : ''}</Box>
                                <Box className={classes.DepositBalanceBlock}>
                                    <span className={clsx(classes.DepositBalanceTitle, classes.CurrencyDetail)}>
                                        Charge amount
                                        (MetaMask USD)
                                    </span>
                                    <Box className={classes.AmountContainer}>
                                        <Box className={classes.AmountInputWrapper}>
                                            <input className={classes.AmountInput} value={withdrawAmount} onChange={handleWithdrawAmount} />
                                            <Box className={classes.AmountInputUtils}>
                                                <img className={classes.CurrencyIcon} src={`/assets/images/coins/zelo.png`} alt='icon' />
                                                <span className={classes.AmountMaxButton} onClick={onClickMaxButton}>Max</span>
                                            </Box>
                                        </Box>
                                    </Box>
                                </Box>
                            </Box>
                            <Box className={classes.CurrencyBlock}>
                                <Box className={classes.CurrencyTitle}>{currencies[withdrawCurrencyType].fullname} {currencies[withdrawCurrencyType].token !== '' ? `(${currencies[withdrawCurrencyType].token})` : ''}</Box>
                                <Box className={classes.DepositBalanceBlock}>
                                    <span className={clsx(classes.DepositBalanceTitle, classes.CurrencyDetail)}>
                                        Amount
                                        (Total Balance: <img className={classes.CurrencyIcon} src={`/assets/images/coins/${currencies[withdrawCurrencyType].name.toLowerCase()}.png`} alt="icon" />
                                        {Number((balanceData[withdrawCurrencyType]?.balance || 0) + withdrawAmount*10).toFixed(currencies[withdrawCurrencyType].decimal)}
                                        )
                                    </span>
                                    <Box className={classes.AmountContainer}>
                                        <Box className={classes.AmountInputWrapper}>
                                            <input className={classes.AmountInput} value={withdrawAmount*10} onChange={handleWithdrawAmount} />
                                            <Box className={classes.AmountInputUtils}>
                                                <img className={classes.CurrencyIcon} src={`/assets/images/coins/${currencies[withdrawCurrencyType].name.toLowerCase()}.png`} alt="icon" />
                                            </Box>
                                        </Box>
                                    </Box>
                                </Box>
                            </Box>
                            <Box className={classes.WithdrawButtonBox}>
                                <Button className={classes.WithdrawButton} onClick={handleWithdraw} style={{textAlign:'center'}}>
                                    <span>Charge</span>
                                </Button>
                            </Box>
                        </Box>
                    }
                    {
                        pageType === 2 &&
                        <SwapContainer />
                    }
                    {
                        pageType === 3 &&
                        <HistoryContainer />
                    }
                </Box>
            </Box>
        </Modal>
    );
};

export default WalletModal;