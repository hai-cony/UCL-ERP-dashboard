import ThemeToggle from "./components/ucl/ThemeToggle";
import ProgressBar from "./components/ucl/ProgressBar";
import WaitingList from "./components/ucl/WaitingList";
import StockComponent from "./components/ucl/StockComponent";
import ProgressComponent from "./components/ucl/ProgressComponent";

function App() {
  return (
    <div className="bg-gray-300 dark:bg-gradient-to-b from-[#001D3D] via-[#000814] to-[#003566] px-2 md:px-10 py-5">
      {/* <div className="w-[100vh]"></div> */}
      <div className="flex justify-between w-full mb-3">
        <div className="font-bold text-2xl text-primary mb-10">
          UCL Dashboard
        </div>
        <div className="font-bold text-primary mb-10">
          <ThemeToggle />
        </div>
      </div>

      <StockComponent />

      <ProgressComponent />

      <div className="mt-5">
        <WaitingList
          customer={[
            { name: "John", qty: 5 },
            { name: "Jane", qty: 10 },
          ]}
        />
      </div>
    </div>
  );
}

export default App;
