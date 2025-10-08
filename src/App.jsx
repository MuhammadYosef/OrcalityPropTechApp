import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "../Pages/Home.jsx";
import About from "../Pages/About.jsx";
import Contact from "../Pages/Contact.jsx";
import Properties from "../Pages/Properties.jsx";
import Layout from "../Layout.jsx";

export default function App() {
	return (
		<Layout>
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/about" element={<About />} />
				<Route path="/contact" element={<Contact />} />
				<Route path="/properties" element={<Properties />} />
			</Routes>
		</Layout>
	);
}
