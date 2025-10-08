import React from "react";

export function Button({ className = "", children, ...props }) {
	return (
		<button
			className={`px-4 py-2 rounded bg-[#C9A86A] hover:bg-[#B8860B] text-white ${className}`}
			{...props}
		>
			{children}
		</button>
	);
}
