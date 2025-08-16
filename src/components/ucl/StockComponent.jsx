import { CalendarIcon } from "lucide-react";
import {
  Button,
  DatePicker,
  Dialog,
  Group,
  Popover,
} from "react-aria-components";
import { Calendar } from "@/components/ui/calendar-rac";
import { DateInput } from "@/components/ui/datefield-rac";
import { useState } from "react";
import { supabase } from "../../lib/supabaseClient";
import { useEffect } from "react";
import Card from "./Card";
import { Mirage } from "ldrs/react";
import "ldrs/react/Mirage.css";

export default function StockComponent(params) {
  const [stocks, setStocks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStock() {
      const { data, error } = await supabase
        .from("stock")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(1);

      if (error) {
        console.error("Error fetching stock:", error.message);
      } else {
        setStocks(data);
      }

      setLoading(false);
    }

    fetchStock();
  }, []);

  return (
    <div>
      <div className="flex w-full flex-wrap justify-between items-center">
        <div className="text-primary w-full md:w-1/2 mb-3">
          Last update : 21 Nov 2025{" "}
          <span className="text-gray-400 font-semibold">- 8.00 PM</span>
        </div>

        <div className="w-full md:w-1/4 mb-2">
          <DatePicker className="*:not-first:mt-2">
            <div className="flex space-x-1">
              <Group className="w-full">
                <DateInput className="pe-9 bg-transparent" />
              </Group>
              <Button className="text-primary focus:outline-none bg-transparent">
                <CalendarIcon
                  size={16}
                  className="text-primary bg-transparent"
                />
              </Button>
            </div>
            <Popover
              className="bg-background text-popover-foreground data-entering:animate-in data-exiting:animate-out data-[entering]:fade-in-0 data-[exiting]:fade-out-0 data-[entering]:zoom-in-95 data-[exiting]:zoom-out-95 data-[placement=bottom]:slide-in-from-top-2 data-[placement=left]:slide-in-from-right-2 data-[placement=right]:slide-in-from-left-2 data-[placement=top]:slide-in-from-bottom-2 z-50 rounded-lg border shadow-lg outline-hidden"
              offset={4}
            >
              <Dialog className="max-h-[inherit] overflow-auto p-2">
                <Calendar />
              </Dialog>
            </Popover>
          </DatePicker>
        </div>
      </div>

      <div className="flex w-full flex-wrap justify-between items-center mb-1 mt-2 bg-slate-800/50 rounded-sm px-2 py-1">
        <div className="text-primary w-full md:w-1/2 font-bold">Stocks</div>
      </div>
      {loading ? (
        <div className="flex w-full justify-center py-20">
          <div>
            <Mirage size="60" speed="2.5" color="white" />
            <div className="text-xs">Loading...</div>
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap -mx-2">
          <div className="w-full md:w-1/4 px-2 mb-4">
            <Card type="Mainboard" qty={stocks[0].mainboard} />
          </div>
          <div className="w-full md:w-1/4 px-2 mb-4">
            <Card type="LCD" qty={stocks[0].lcd} />
          </div>
          <div className="w-full md:w-1/4 px-2 mb-4">
            <Card type="Electroda" qty={stocks[0].electroda} />
          </div>
          <div className="w-full md:w-1/4 px-2 mb-4">
            <Card type="Heater" qty={stocks[0].heater} />
          </div>
          <div className="w-full md:w-1/4 px-2 mb-4">
            <Card type="Cleaver" qty={stocks[0].heater} />
          </div>
          <div className="w-full md:w-1/4 px-2 mb-4">
            <Card type="ATS" qty={stocks[0].ats} />
          </div>
          <div className="w-full md:w-1/4 px-2 mb-4">
            <Card type="Battery" qty={stocks[0].battery} />
          </div>
          <div className="w-full md:w-1/4 px-2 mb-4">
            <Card type="SOC Holder" qty={stocks[0].soc_holder} />
          </div>
        </div>
      )}
    </div>
  );
}
