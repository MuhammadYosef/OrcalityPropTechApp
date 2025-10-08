import React from "react";

export function Textarea({ className = "", ...props }) {
	return (
		<textarea
			className={`w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-800 resize-none focus:outline-none focus:ring-2 focus:ring-[#C9A86A] focus:border-[#C9A86A] ${className}`}
			rows={4}
			{...props}
		/>
	);
}
