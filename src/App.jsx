import Wallet from "./components/Wallet";
import Navigation from "./components/navigation/Navigation";
import { StakingProvider } from "./context/StakingContext";
import DisplayPanel from "./components/display-panel/DisplayPanel";
import TokenApproval from "./components/stake-token/TokenApproval";
import StakeAmount from "./components/stake-token/StakeAmount";
import WithdrawStakeAmount from "./components/Withdraw";
import { useState } from "react";

function App() {
  const [displaySection, setDisplaySection] = useState("stake");

  const handleButtonClick = (section) => {
    setDisplaySection(section);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-800 text-white">
      <Wallet>
        <Navigation />
        <StakingProvider>
          <main className="flex gap-10 px-6 py-10">
            <DisplayPanel />

            {/* Display Sections */}
            <div className="w-full backdrop-blur-md bg-gray-900/50 rounded-2xl p-8 shadow-xl border border-gray-700">
              {/* Section Switcher */}
              <div className="flex justify-center gap-6 mb-8">
                <button
                  onClick={() => handleButtonClick("stake")}
                  className={`px-6 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                    displaySection === "stake"
                      ? "bg-purple-600 shadow-lg shadow-purple-500/30"
                      : "bg-gray-800 hover:bg-gray-700"
                  }`}
                >
                  Stake
                </button>
                <button
                  onClick={() => handleButtonClick("withdraw")}
                  className={`px-6 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                    displaySection === "withdraw"
                      ? "bg-blue-600 shadow-lg shadow-blue-500/30"
                      : "bg-gray-800 hover:bg-gray-700"
                  }`}
                >
                  Withdraw
                </button>
              </div>

              {displaySection === "stake" && (
                <div className="space-y-6">
                  <TokenApproval />
                  <StakeAmount />
                </div>
              )}
              {displaySection === "withdraw" && (
                <div className="space-y-6">
                  <WithdrawStakeAmount />
                </div>
              )}
            </div>
          </main>
        </StakingProvider>
      </Wallet>
    </div>
  );
}

export default App;
