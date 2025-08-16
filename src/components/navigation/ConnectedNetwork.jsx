import { useContext } from "react";
import Web3Context from "../../context/Web3Context";

const ConnectedNetwork = () => {
  const { chainId } = useContext(Web3Context);

  let label = "Not Connected";
  let color = "bg-gray-700 text-gray-300 border-gray-600";

  if (chainId === 11155111) {
    label = "Sepolia Testnet";
    color = "bg-green-900/50 text-green-400 border-green-600";
  } else if (chainId !== null) {
    label = "Unsupported Network";
    color = "bg-red-900/50 text-red-400 border-red-600";
  }

  return (
    <div
      className={`px-4 py-2 rounded-xl border text-sm font-medium shadow-sm ${color}`}
    >
      {label}
    </div>
  );
};

export default ConnectedNetwork;
