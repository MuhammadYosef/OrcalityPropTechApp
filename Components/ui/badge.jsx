import React from "react";

export function Badge({ className = "", color = "gold", children }) {
	const colorMap = {
		gold: "bg-[#C9A86A] text-white",
		gray: "bg-gray-200 text-gray-800",
		green: "bg-green-500 text-white",
		red: "bg-red-500 text-white",
	};

	const base =
		"inline-block text-sm font-medium px-2.5 py-0.5 rounded-full " +
		(colorMap[color] || colorMap.gold);

	return <span className={`${base} ${className}`}>{children}</span>;
}
