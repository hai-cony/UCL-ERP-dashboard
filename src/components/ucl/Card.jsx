import { Layers } from "lucide-react";

export default function Card({ type, qty, ...props }) {
  return (
    <div className="bg-slate-800/20 hover:bg-slate-800/50 flex items-center justify-between p-5 rounded-lg transition duration-100">
      <div>
        <div className="text-primary font-semibold">{type}</div>
        <div className="text-primary font-bold text-2xl">{qty || 0}</div>
      </div>
      <div className="bg-[#F5A201] p-3 rounded-md">
        <Layers className="text-white" />
      </div>
    </div>
  );
}
