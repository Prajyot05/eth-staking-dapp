import { useContext, useRef } from "react";
import { ethers } from "ethers";
import { toast } from "react-hot-toast";
import Web3Context from "../../context/Web3Context";
import StakingContext from "../../context/StakingContext";
import Button from "../Button";

const StakeAmount = () => {
  const { stakingContract } = useContext(Web3Context);
  const { isReload, setIsReload } = useContext(StakingContext);
  const stakeAmountRef = useRef();

  const stakeToken = async (e) => {
    e.preventDefault();
    const amount = stakeAmountRef.current.value.trim();
    if (isNaN(amount) || amount <= 0) {
      toast.error("Please enter a valid positive number.");
      return;
    }
    const amountToStake = ethers.parseUnits(amount, 18).toString();
    try {
      const transaction = await stakingContract.stake(amountToStake);
      await toast.promise(transaction.wait(), {
        loading: "Staking in progress...",
        success: "Staked successfully 🎉",
        error: "Staking failed 🤯",
      });
      stakeAmountRef.current.value = "";
      setIsReload(!isReload);
    } catch (error) {
      toast.error("Staking Failed");
      console.error(error.message);
    }
  };

  return (
    <form
      onSubmit={stakeToken}
      className="w-full max-w-md bg-gray-900/50 backdrop-blur-md border border-purple-500/30 rounded-2xl p-6 space-y-4 shadow-lg"
    >
      <label className="text-gray-300 text-sm font-medium">
        Enter Stake Amount
      </label>
      <input
        type="text"
        ref={stakeAmountRef}
        placeholder="Enter amount to stake"
        className="w-full px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-gray-200 placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/40 transition"
      />
      <Button type="submit" label="Stake Tokens" variant="primary" />
    </form>
  );
};

export default StakeAmount;
