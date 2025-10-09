import React from "react";

/**
 * Simple modal dialog replacement for shadcn/ui
 */
export function Dialog({ open, onClose, children }) {
	if (!open) return null;
	return (
		<div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
			<div className="bg-white rounded-2xl shadow-lg w-[90%] max-w-2xl relative">
				<button
					onClick={onClose}
					className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-xl"
				>
					✕
				</button>
				{children}
			</div>
		</div>
	);
}

export function DialogContent({ children }) {
	return <div className="p-6">{children}</div>;
}

export function DialogHeader({ children }) {
	return <div className="border-b border-gray-200 pb-3 mb-4">{children}</div>;
}

export function DialogTitle({ children }) {
	return <h2 className="text-2xl font-bold">{children}</h2>;
}
