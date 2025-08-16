import RewardRate from "./RewardRate";
import StakedAmount from "./StakedAmount";
import EarnedReward from "./EarnedReward";

const DisplayPannel = () => {
  return (
    <div className="flex w-full flex-col items-center justify-center rounded-3xl">
      <StakedAmount />
      <RewardRate />
      <EarnedReward />
    </div>
  );
};

export default DisplayPannel;
