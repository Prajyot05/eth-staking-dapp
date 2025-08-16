import { useContext } from "react";
import Web3Context from "../../context/Web3Context";

const ConnectedAccount = () => {
  const { selectedAccount } = useContext(Web3Context);

  const shortenAddress = (addr) =>
    addr ? `${addr.slice(0, 6)}...${addr.slice(-4)}` : null;

  return (
    <div
      className="px-4 py-2 rounded-xl bg-gray-800/60 border border-gray-700 text-gray-200 text-sm font-medium shadow-sm"
      title={selectedAccount || "Not connected"}
    >
      {selectedAccount ? shortenAddress(selectedAccount) : "Not Connected"}
    </div>
  );
};

export default ConnectedAccount;
