/** @type {import('tailwindcss').Config} */
module.exports = {
	content: [
		"./index.html",
		"./src/**/*.{js,jsx,ts,tsx}",
		"./components/**/*.{js,jsx,ts,tsx}",
		"./pages/**/*.{js,jsx,ts,tsx}",
		"./Layout.jsx",
	],
	theme: {
		extend: {
			colors: {
				orcality: { gold: "#C9A86A", goldDark: "#B8860B", dark: "#1A1A1A" },
			},
		},
	},
	plugins: [],
};
