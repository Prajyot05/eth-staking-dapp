import { useContext } from "react";
import { toast } from "react-hot-toast";
import Button from "./Button";
import Web3Context from "../context/Web3Context";

const ClaimReward = () => {
  const { stakingContract } = useContext(Web3Context);

  const claimReward = async () => {
    try {
      const transaction = await stakingContract.getReward();
      await toast.promise(transaction.wait(), {
        loading: "Transaction is pending...",
        success: "Reward claimed 🎉",
        error: "Transaction failed 🤯",
      });
    } catch (error) {
      console.error("Claim Reward Failed", error.message);
      toast.error("Failed to claim reward");
    }
  };

  return (
    <Button
      type="button"
      label="Claim Reward"
      onClick={claimReward}
      variant="primary"
    />
  );
};

export default ClaimReward;
