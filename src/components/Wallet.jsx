import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import { connectWallet } from "../utils/connectWallet";
import Button from "./Button";
import Web3Context from "../context/Web3Context";
import { handleAccountChange } from "../utils/handleAccountChange";
import { handleChainChange } from "../utils/handleChainChange";

const Wallet = ({ children }) => {
  const [state, setState] = useState({
    provider: null,
    account: null,
    stakingContract: null,
    stakeTokenContract: null,
    chainId: null,
  });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!window.ethereum) return;
    window.ethereum.on("accountsChanged", () => handleAccountChange(setState));
    window.ethereum.on("chainChanged", () => handleChainChange(setState));
    return () => {
      window.ethereum?.removeListener("accountsChanged", () =>
        handleAccountChange(setState)
      );
      window.ethereum?.removeListener("chainChanged", () =>
        handleChainChange(setState)
      );
    };
  }, []);

  const handleWallet = async () => {
    try {
      setIsLoading(true);
      const {
        provider,
        selectedAccount,
        stakingContract,
        stakeTokenContract,
        chainId,
      } = await connectWallet();
      setState({
        provider,
        selectedAccount,
        stakingContract,
        stakeTokenContract,
        chainId,
      });
      toast.success("Wallet connected 🚀");
    } catch (error) {
      toast.error("Error connecting wallet");
      console.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative w-full flex flex-col items-center">
      <Web3Context.Provider value={state}>{children}</Web3Context.Provider>

      <div className="absolute top-5 left-[45%] z-50">
        <Button
          onClick={handleWallet}
          type="button"
          label={
            isLoading
              ? "Connecting..."
              : state.chainId == null
              ? "Connect Wallet"
              : "Connected"
          }
          disabled={isLoading}
          variant="outline"
        />
      </div>
    </div>
  );
};

export default Wallet;
