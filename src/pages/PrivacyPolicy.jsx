import React from "react";

export default function PrivacyPolicy() {
	return (
		<div className="max-w-4xl mx-auto px-6 py-16 text-gray-700 leading-relaxed">
			<h1
				className="text-4xl font-bold mb-6"
				style={{ fontFamily: "Playfair Display" }}
			>
				Privacy Policy
			</h1>
			<p>Last updated: October 2025</p>

			<h2 className="text-2xl font-semibold mt-8 mb-3">1. Introduction</h2>
			<p>
				At <strong>Orcality</strong>, your privacy is important to us. This
				Privacy Policy explains how we collect, use, and protect your personal
				information when you interact with our website and services.
			</p>

			<h2 className="text-2xl font-semibold mt-8 mb-3">
				2. Information We Collect
			</h2>
			<p>
				We may collect your name, email, phone number, and inquiry details when
				you submit a form on our website. We do not sell or share this data with
				third parties.
			</p>

			<h2 className="text-2xl font-semibold mt-8 mb-3">
				3. How We Use Your Information
			</h2>
			<ul className="list-disc list-inside">
				<li>To respond to your inquiries and provide requested information</li>
				<li>To improve our website and user experience</li>
				<li>To send updates or offers if you’ve opted in</li>
			</ul>

			<h2 className="text-2xl font-semibold mt-8 mb-3">4. Data Security</h2>
			<p>
				We take appropriate security measures to protect your information from
				unauthorized access, alteration, or disclosure.
			</p>

			<h2 className="text-2xl font-semibold mt-8 mb-3">5. Contact Us</h2>
			<p>
				If you have any questions about this Privacy Policy, contact us at{" "}
				<a href="mailto:info@orcality.com" className="text-[#C9A86A]">
					info@orcality.com
				</a>
				.
			</p>
		</div>
	);
}
