import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "@/pages/Home.jsx";
import About from "@/pages/About.jsx";
import Contact from "@/pages/Contact.jsx";
import Properties from "@/pages/Properties.jsx";
import Layout from "@/layout.jsx";
import PrivacyPolicy from "@/pages/PrivacyPolicy.jsx";
import Terms from "@/pages/Terms.jsx";
import NotFound from "@/pages/NotFound.jsx";

export default function App() {
	return (
		<Layout>
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/about" element={<About />} />
				<Route path="/contact" element={<Contact />} />
				<Route path="/properties" element={<Properties />} />
				<Route path="/privacy" element={<PrivacyPolicy />} />
				<Route path="/terms" element={<Terms />} />
				<Route path="*" element={<NotFound />} />
			</Routes>
		</Layout>
	);
}
