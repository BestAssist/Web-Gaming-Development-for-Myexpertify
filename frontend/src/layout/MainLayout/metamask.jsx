
import "react-toastify/dist/ReactToastify.css";

import { useEffect, useState } from "react";
import { ethers } from "ethers";

function MetaMask({ onLockStatusChange }) {
  const [signer, setSigner] = useState(null);
  const [account, setAccount] = useState(null);
  const [provider, setProvider] = useState(null);
  const [isUnlocked, setIsUnlocked] = useState(false);

useEffect(() => {
    async function checkMetaMaskStatus() {
      if (window.ethereum) {
        try {
          const ethersProvider = new ethers.providers.Web3Provider(window.ethereum);
          setProvider(ethersProvider);

          // Check if MetaMask is unlocked by requesting accounts
          const accounts = await window.ethereum.request({ method: "eth_accounts" });
          
          if (accounts.length > 0) {
            // MetaMask is unlocked
            setAccount(accounts[0]);
            const ethersSigner = ethersProvider.getSigner();
            setSigner(ethersSigner);
            setIsUnlocked(true);
            if (onLockStatusChange) onLockStatusChange(true);
            console.log("MetaMask is unlocked, connected account:", accounts[0]);
          } else {
            // MetaMask is locked
            setIsUnlocked(false);
            if (onLockStatusChange) onLockStatusChange(false);
            console.log("MetaMask is locked");
          }
        } catch (error) {
          console.error("Error checking MetaMask status", error);
          setIsUnlocked(false);
          if (onLockStatusChange) onLockStatusChange(false);
        }
      } else {
        console.log("MetaMask not detected");
        setIsUnlocked(false);
        if (onLockStatusChange) onLockStatusChange(false);
      }
    }

    checkMetaMaskStatus();

    // Listen for account changes (lock/unlock events)
    if (window.ethereum) {
      window.ethereum.on('accountsChanged', (accounts) => {
        if (accounts.length > 0) {
          setAccount(accounts[0]);
          setIsUnlocked(true);
          if (onLockStatusChange) onLockStatusChange(true);
          console.log("MetaMask unlocked, account changed:", accounts[0]);
        } else {
          setAccount(null);
          setIsUnlocked(false);
          if (onLockStatusChange) onLockStatusChange(false);
          console.log("MetaMask locked");
        }
      });
    }

    return () => {
      if (window.ethereum && window.ethereum.removeListener) {
        window.ethereum.removeListener('accountsChanged', () => {});
      }
    };
  }, [onLockStatusChange]);

  return (
    <div className="font-bodyFont">
      {/* <RouterProvider router={router} /> */}
    </div>
  );
}

export default MetaMask;
