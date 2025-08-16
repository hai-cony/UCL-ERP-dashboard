import React, { useEffect, useState } from "react";

const CircularProgressBar = ({
  size = 200,
  strokeWidth = 15,
  total,
  onProgress,
}) => {
  const [progress, setProgress] = useState(
    Math.round((onProgress / total) * 100)
  );

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  // Hitung offset sesuai progress
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div
      className="flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size}>
        {/* Background Circle */}
        <circle
          className="text-gray-500"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        {/* Progress Circle */}
        <circle
          className="text-[#F5A201] transition-all duration-300"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          style={{ transition: "stroke-dashoffset 0.5s ease" }}
        />
      </svg>
      {/* Text Persen di tengah */}
      <div className="absolute text-2xl font-semibold text-[#F5A201]">
        <div>{progress}%</div>
        <div className="text-sm">
          {onProgress} / {total}
        </div>
      </div>
    </div>
  );
};

export default function ProgressBar({ size, strokeWidth, total, onProgress }) {
  return (
    <div className="flex items-center justify-center">
      <CircularProgressBar
        size={size}
        strokeWidth={strokeWidth}
        total={total}
        onProgress={onProgress}
      />
    </div>
  );
}
