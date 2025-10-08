import React from "react";

/**
 * Simple dropdown replacement for shadcn/ui Select
 */
export function Select({ value, onChange, children, className = "" }) {
	return (
		<select
			value={value}
			onChange={(e) => onChange?.(e.target.value)}
			className={`w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#C9A86A] focus:border-[#C9A86A] ${className}`}
		>
			{children}
		</select>
	);
}

export function SelectTrigger({ children }) {
	return <>{children}</>;
}

export function SelectValue({ children }) {
	return <>{children}</>;
}

export function SelectContent({ children }) {
	return <>{children}</>;
}

export function SelectItem({ value, children }) {
	return <option value={value}>{children}</option>;
}
