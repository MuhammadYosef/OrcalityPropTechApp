import React from "react";

export function Input({ className = "", ...props }) {
	return (
		<input
			className={`w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-100 focus:outline-none focus:ring-2 focus:ring-[#C9A86A] focus:border-[#C9A86A] ${className}`}
			{...props}
		/>
	);
}
