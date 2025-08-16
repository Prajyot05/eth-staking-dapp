import { useState, useContext, useEffect } from "react";
import { ethers } from "ethers";
import Web3Context from "../../context/Web3Context";
import { toast } from "react-hot-toast";

const EarnedReward = () => {
  const { stakingContract, selectedAccount } = useContext(Web3Context);
  const [rewardVal, setRewardVal] = useState("0");

  useEffect(() => {
    const fetchStakeRewardInfo = async () => {
      try {
        const rewardValueWei = await stakingContract.earned(selectedAccount);
        const rewardValueEth = ethers
          .formatUnits(rewardValueWei, 18)
          .toString();
        const roundedReward = parseFloat(rewardValueEth).toFixed(2);
        setRewardVal(roundedReward);
      } catch (error) {
        toast.error("Error fetching the reward");
        console.error(error.message);
      }
    };

    const interval = setInterval(() => {
      stakingContract && fetchStakeRewardInfo();
    }, 20000);

    return () => clearInterval(interval);
  }, [stakingContract, selectedAccount]);

  return (
    <div className="w-full max-w-md bg-gray-900/50 backdrop-blur-md border border-purple-500/30 rounded-b-2xl p-6 flex justify-between items-center shadow-lg">
      <p className="text-gray-300 text-sm font-medium">Earned Reward</p>
      <span className="text-green-400 font-semibold text-lg">{rewardVal}</span>
    </div>
  );
};

export default EarnedReward;
