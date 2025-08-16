import { useState, useEffect, useContext } from "react";
import Web3Context from "../../context/Web3Context";
import { ethers } from "ethers";
import { toast } from "react-hot-toast";
import StakingContext from "../../context/StakingContext";

const StakedAmount = () => {
  const { stakingContract, selectedAccount } = useContext(Web3Context);
  const { isReload } = useContext(StakingContext);
  const [stakedAmount, setStakedAmount] = useState("0");

  useEffect(() => {
    const fetchStakedBalance = async () => {
      try {
        const amountStakedWei = await stakingContract.stakedBalance(
          selectedAccount
        );
        const amountStakedEth = ethers.formatUnits(
          amountStakedWei.toString(),
          18
        );
        setStakedAmount(amountStakedEth);
      } catch (error) {
        toast.error("Error fetching staked amount");
        console.error(error.message);
      }
    };
    stakingContract && fetchStakedBalance();
  }, [stakingContract, selectedAccount, isReload]);

  return (
    <div className="w-full max-w-md bg-gray-900/50 backdrop-blur-md border border-purple-500/30 rounded-t-2xl p-6 flex justify-between items-center shadow-lg">
      <p className="text-gray-300 text-sm font-medium">Staked Amount</p>
      <span className="text-purple-400 font-semibold text-lg">
        {stakedAmount}
      </span>
    </div>
  );
};

export default StakedAmount;
