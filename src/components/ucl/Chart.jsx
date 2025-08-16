import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

// Register components for Line chart
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

function getDaysInMonth(year, month) {
  const totalDays = new Date(year, month, 0).getDate();
  return Array.from({ length: totalDays }, (_, i) => i + 1);
}

export default function Chart({ ...props }) {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth() + 1; // getMonth() starts from 0

  const daysThisMonth = getDaysInMonth(year, month);
  console.log(daysThisMonth);

  const data = {
    labels: daysThisMonth,
    datasets: [
      {
        label: "Sales",
        data: [1, 2, 3, 4, 5], // Ideally, this should match the length of daysThisMonth
        fill: false,
        borderColor: "rgba(99, 102, 241, 1)", // Tailwind indigo-500
        tension: 0.3,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: {
        display: true,
        text: "Monthly Sales Overview",
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  return (
    <div className="bg-transparent p-4 rounded shadow w-full">
      <Line data={data} options={options} />
    </div>
  );
}
