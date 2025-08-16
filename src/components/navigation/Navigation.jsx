import ConnectedAccount from "./ConnectedAccount";
import ConnectedNetwork from "./ConnectedNetwork";
import ClaimReward from "../ClaimReward";

const Navigation = () => {
  return (
    <header className="sticky top-0 z-50 w-full h-[72px] px-8 flex items-center justify-between backdrop-blur-md bg-gray-950/70 border-b border-purple-500/20 shadow-lg">
      {/* Left side - Claim Reward */}
      <div className="flex items-center gap-3">
        <ClaimReward />
      </div>

      {/* Right side - Account + Network */}
      <div className="flex items-center gap-3">
        <ConnectedNetwork />
        <ConnectedAccount />
      </div>
    </header>
  );
};

export default Navigation;
