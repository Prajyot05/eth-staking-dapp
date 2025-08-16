import { useState, useEffect, useContext } from "react";
import Web3Context from "../../context/Web3Context";
import { ethers } from "ethers";
import { toast } from "react-hot-toast";

const RewardRate = () => {
  const { stakingContract, selectedAccount } = useContext(Web3Context);
  const [rewardRate, setRewardRate] = useState("0");

  useEffect(() => {
    const fetchRewardRate = async () => {
      try {
        const rewardRateWei = await stakingContract.REWARD_RATE();
        const rewardRateEth = ethers.formatUnits(rewardRateWei.toString(), 18);
        setRewardRate(rewardRateEth);
      } catch (error) {
        toast.error("Error fetching reward rate");
        console.error(error.message);
      }
    };
    stakingContract && fetchRewardRate();
  }, [stakingContract, selectedAccount]);

  return (
    <div className="w-full max-w-md bg-gray-900/50 backdrop-blur-md border-x border-purple-500/30 p-6 flex justify-between items-center shadow-md">
      <p className="text-gray-300 text-sm font-medium">Reward Rate</p>
      <span className="text-blue-400 font-semibold text-lg">
        {rewardRate} / sec
      </span>
    </div>
  );
};

export default RewardRate;
