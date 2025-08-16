import { useContext, useRef } from "react";
import { ethers } from "ethers";
import { toast } from "react-hot-toast";
import Button from "../Button";
import Web3Context from "../../context/Web3Context";

const TokenApproval = () => {
  const { stakeTokenContract, stakingContract } = useContext(Web3Context);
  const approvedTokenRef = useRef();

  const approveToken = async (e) => {
    e.preventDefault();
    const amount = approvedTokenRef.current.value.trim();
    if (isNaN(amount) || amount <= 0) {
      toast.error("Please enter a valid positive number");
      return;
    }
    const amountToSend = ethers.parseUnits(amount, 18).toString();
    try {
      const transaction = await stakeTokenContract.approve(
        stakingContract.target,
        amountToSend
      );
      await toast.promise(transaction.wait(), {
        loading: "Approval pending...",
        success: "Tokens approved 👌",
        error: "Approval failed 🤯",
      });
      approvedTokenRef.current.value = "";
    } catch (error) {
      toast.error("Token Approval Failed");
      console.error(error.message);
    }
  };

  return (
    <form
      onSubmit={approveToken}
      className="w-full max-w-md bg-gray-900/50 backdrop-blur-md border border-purple-500/30 rounded-2xl p-6 space-y-4 shadow-lg"
    >
      <label className="text-gray-300 text-sm font-medium">
        Token Approval
      </label>
      <input
        type="text"
        ref={approvedTokenRef}
        placeholder="Enter token amount"
        className="w-full px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 text-gray-200 placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/40 transition"
      />
      <Button type="submit" label="Approve Tokens" variant="primary" />
    </form>
  );
};

export default TokenApproval;
