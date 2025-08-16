import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableHead,
  TableRow,
} from "@/components/ui/table";
import { useEffect } from "react";
import { useState } from "react";
import { supabase } from "../../lib/supabaseClient";

const items = [
  {
    id: "1",
    name: "KF4A",
    email: "UCL Swift Canada",
    location: "155",
    status: "Waiting..",
  },
  {
    id: "2",
    name: "KF4A",
    email: "UCL Swift Taiwan",
    location: "102",
    status: "Waiting..",
  },
  {
    id: "3",
    name: "KF4A",
    email: "UCL Swift Swiss",
    location: "80",
    status: "Waiting..",
  },
  {
    id: "4",
    name: "KF4A",
    email: "UCL Swift Germany",
    location: "205",
    status: "Waiting..",
  },
  {
    id: "5",
    name: "KF4A",
    email: "UCL Swift New York",
    location: "38",
    status: "Waiting..",
  },
];

export default function WaitingList({ customer }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      const { data, error } = await supabase
        .from("receipt")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(1);

      if (error) {
        console.error("Error fetching stock:", error.message);
      } else {
        setData(data);
      }

      setLoading(false);
    }

    fetchData();
  }, []);

  return (
    <div className="mb-32">
      <div className="flex w-full flex-wrap justify-between items-center mb-1 mt-2 bg-slate-800/50 rounded-sm px-2 py-1">
        <div className="text-white w-full md:w-1/2 font-bold">Queue</div>
      </div>

      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead>Model</TableHead>
            <TableHead>Customer</TableHead>
            <TableHead>Qty</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((item) => (
            <TableRow key={item.id}>
              <TableCell className="font-medium">{item.name}</TableCell>
              <TableCell>{item.email}</TableCell>
              <TableCell>{item.location}</TableCell>
              <TableCell>{item.status}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
