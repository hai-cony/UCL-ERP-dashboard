import { useState, useEffect } from "react";
import ProgressBar from "./ProgressBar";
import { supabase } from "../../lib/supabaseClient";

export default function ProgressComponent(params) {
  const MAX_PRODUCTION_RATE_PER_DAY = 3;
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const [estimate, setEstimate] = useState(0);
  const [elapsedDay, setElapsedDay] = useState(0);

  useEffect(() => {
    async function fetchData() {
      const { data, error } = await supabase
        .from("production")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(1);

      if (error) {
        console.error("Error fetching stock:", error.message);
      } else {
        setData(data);

        const createdAt = new Date(data[0].created_at.split("T")[0]);
        const today = new Date();

        // Hitung selisih waktu dalam milidetik
        const diffInMs = today - createdAt;

        // Ubah ke hari
        const daysSince = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
        const estimateDay = Math.round(
          data[0].qty / MAX_PRODUCTION_RATE_PER_DAY
        );

        setElapsedDay(daysSince);
        setEstimate(estimateDay);
      }

      setLoading(false);
    }

    fetchData();
  }, []);

  if (!loading) console.log(data);

  return !loading ? (
    <>
      <div className="flex w-full flex-wrap justify-between items-center mb-1 mt-2 bg-slate-800/50 rounded-sm px-2 py-1">
        <div className="text-primary w-full md:w-1/2 font-bold">
          {data[0].customer}
        </div>
      </div>

      <div className="flex flex-wrap w-full justify-between gap-3">
        <div className="w-full md:w-[49%] px-5 flex justify-between bg-slate-800/20 hover:bg-slate-800/50 transition duration-150 rounded-lg py-5">
          {/* Left Column */}
          <div className="w-full md:w-1/2 flex flex-col justify-around gap-1">
            <div className="text-primary font-bold">
              <div>On Progress</div>
            </div>
            <div className="text-primary font-semibold text-sm py-2 px-5 bg-slate-800/50 w-2/3 lg:w-1/2 rounded-lg">
              <div>Quantity</div>
              <div>{data[0].qty}</div>
            </div>
            <div className="text-primary font-semibold text-sm py-2 px-5 bg-slate-800/50 w-2/3 lg:w-1/2 rounded-lg">
              <div>Model</div>
              <div>{data[0].model}</div>
            </div>
          </div>
          {/* Right Column */}
          <div className="w-1/2 flex justify-center items-center">
            <ProgressBar
              size={120}
              strokeWidth={10}
              total={data[0].qty}
              onProgress={data[0].progress}
            />
          </div>
        </div>

        <div className="w-full md:w-[49%] px-5 flex justify-between bg-slate-800/20 hover:bg-slate-800/50 transition duration-150 rounded-lg py-5">
          <div className="w-full md:w-1/2 flex flex-col justify-around gap-1">
            <div className="text-primary font-bold">
              <div>Estimate</div>
            </div>
            <div className="text-primary font-semibold text-sm py-2 px-5 bg-slate-800/50 w-2/3 lg:w-1/2 rounded-lg">
              <div>Days</div>
              <div>28</div>
            </div>
            <div className="text-primary font-semibold text-sm py-2 px-5 bg-slate-800/50 w-2/3 lg:w-1/2 rounded-lg">
              <div>Overdue</div>
              <div>{elapsedDay < estimate ? 0 : elapsedDay - estimate}</div>
            </div>
          </div>
          <div className="w-1/2 flex justify-center items-center">
            <ProgressBar
              size={120}
              strokeWidth={10}
              total={estimate}
              onProgress={elapsedDay}
            />
          </div>
        </div>
      </div>
    </>
  ) : null;
}
