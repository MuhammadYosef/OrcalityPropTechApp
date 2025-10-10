import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Home, Building2, Users, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import Logo from "@/assets/Logo.png";

export default function Layout({ children, currentPageName }) {
	const location = useLocation();
	const [isScrolled, setIsScrolled] = React.useState(false);
	const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

	React.useEffect(() => {
		const handleScroll = () => setIsScrolled(window.scrollY > 20);
		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	const navItems = [
		{ name: "Home", path: "Home", icon: Home },
		{ name: "Properties", path: "Properties", icon: Building2 },
		{ name: "About", path: "About", icon: Users },
		{ name: "Contact", path: "Contact", icon: Mail },
	];

	const isActive = (path) => location.pathname === createPageUrl(path);

	// Always scroll to top on route change
	React.useEffect(() => {
		window.scrollTo({ top: 0, behavior: "smooth" });
	}, [location.pathname]);

	return (
		<div className="min-h-screen bg-white">
			<style>{`
        :root {
          --orcality-gold: #C9A86A;
          --orcality-gold-dark: #B8860B;
          --orcality-dark: #1A1A1A;
          --orcality-gray: #666666;
          --orcality-light-gray: #F5F5F5;
        }

        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap');

        body {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          color: var(--orcality-dark);
        }

        h1, h2, h3, h4, h5, h6 {
          font-family: 'Playfair Display', serif;
        }

        .luxury-text-gradient {
          background: linear-gradient(135deg, var(--orcality-gold) 0%, var(--orcality-gold-dark) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .luxury-text-gradient-bright {
          background: linear-gradient(135deg, #FFD700 0%, #FDB931 50%, #FF8C00 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .gold-accent { color: var(--orcality-gold); }
        .luxury-border { border-color: var(--orcality-gold); }

        .smooth-transition {
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
      `}</style>

			{/* Navigation */}
			<nav
				className={`fixed top-0 left-0 right-0 z-50 smooth-transition ${
					isScrolled
						? "bg-white/95 backdrop-blur-md shadow-md"
						: "bg-white/80 backdrop-blur-sm"
				}`}
			>
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="flex justify-between items-center h-20">
						{/* Logo */}
						<Link
							to={createPageUrl("Home")}
							className="flex items-center gap-4 group"
						>
							<img
								src={Logo}
								alt="Orcality Logo"
								className="h-14 md:h-16 lg:h-20 w-auto object-contain group-hover:scale-105 smooth-transition"
							/>
							<span
								className="text-3xl font-bold"
								style={{ fontFamily: "Playfair Display" }}
							>
								Orcality
							</span>
						</Link>

						{/* Desktop Navigation */}
						<div className="hidden md:flex items-center gap-8">
							{navItems.map((item) => (
								<Link
									key={item.path}
									to={createPageUrl(item.path)}
									className={`flex items-center gap-2 text-sm font-medium smooth-transition hover:text-[#C9A86A] ${
										isActive(item.path) ? "text-[#C9A86A]" : "text-[#1A1A1A]"
									}`}
								>
									<item.icon className="w-4 h-4" />
									{item.name}
								</Link>
							))}
							<Link to={createPageUrl("Contact")}>
								<Button className="bg-gradient-to-r from-[#C9A86A] to-[#B8860B] hover:from-[#B8860B] hover:to-[#A67C52] text-white smooth-transition shadow-lg hover:shadow-xl">
									Get in Touch
								</Button>
							</Link>
						</div>

						{/* Mobile Menu Button */}
						<button
							onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
							className="md:hidden p-2 text-[#1A1A1A]"
						>
							<div className="w-6 h-5 flex flex-col justify-between">
								<span
									className={`w-full h-0.5 bg-current smooth-transition ${
										mobileMenuOpen ? "rotate-45 translate-y-2" : ""
									}`}
								/>
								<span
									className={`w-full h-0.5 bg-current smooth-transition ${
										mobileMenuOpen ? "opacity-0" : ""
									}`}
								/>
								<span
									className={`w-full h-0.5 bg-current smooth-transition ${
										mobileMenuOpen ? "-rotate-45 -translate-y-2" : ""
									}`}
								/>
							</div>
						</button>
					</div>
				</div>

				{/* Mobile Menu */}
				{mobileMenuOpen && (
					<div className="md:hidden bg-white border-t border-gray-100">
						<div className="px-4 py-4 space-y-3">
							{navItems.map((item) => (
								<Link
									key={item.path}
									to={createPageUrl(item.path)}
									onClick={() => setMobileMenuOpen(false)}
									className={`flex items-center gap-3 px-4 py-3 rounded-lg smooth-transition ${
										isActive(item.path)
											? "bg-[#F5F5F5] text-[#C9A86A]"
											: "text-[#1A1A1A] hover:bg-[#F5F5F5]"
									}`}
								>
									<item.icon className="w-5 h-5" />
									<span className="font-medium">{item.name}</span>
								</Link>
							))}
						</div>
					</div>
				)}
			</nav>

			{/* Main Content */}
			<main className="pt-20">{children}</main>

			{/* Floating Contact Button */}
			<a
				href="https://wa.me/+972506799906"
				target="_blank"
				rel="noopener noreferrer"
				className="fixed bottom-8 right-8 z-50 group"
			>
				<div className="w-16 h-16 bg-gradient-to-br from-[#C9A86A] to-[#B8860B] rounded-full shadow-2xl flex items-center justify-center smooth-transition hover:scale-110 hover:shadow-3xl">
					<Phone className="w-7 h-7 text-white" />
				</div>
				<div className="absolute bottom-20 right-0 bg-[#1A1A1A] text-white px-4 py-2 rounded-lg opacity-0 group-hover:opacity-100 smooth-transition whitespace-nowrap text-sm">
					Contact Us
				</div>
			</a>

			{/* Footer */}
			<footer className="bg-[#1A1A1A] text-white mt-20">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
					<div className="grid grid-cols-1 md:grid-cols-4 gap-12">
						{/* Brand */}
						<div className="md:col-span-2">
							<div className="flex items-center gap-3 mb-6">
								<div className="w-12 h-12 bg-gradient-to-br from-[#C9A86A] to-[#B8860B] rounded-lg flex items-center justify-center relative">
									<img
										src={Logo}
										alt="Orcality Logo"
										className="h-32 md:h-40 lg:h-48 w-auto object-contain group-hover:scale-105 smooth-transition absolute"
									/>
								</div>
								<span
									className="text-3xl font-bold"
									style={{ fontFamily: "Playfair Display" }}
								>
									Orcality
								</span>
							</div>
							<p className="text-gray-400 leading-relaxed mb-6">
								Your trusted partner in luxury real estate. We specialize in
								helping clients make the optimal property selection through
								expert consultative advice.
							</p>
							<div className="flex gap-4">
								<a
									href="#"
									className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#C9A86A] smooth-transition"
									aria-label="Facebook"
								>
									<span className="text-sm">f</span>
								</a>
								<a
									href="#"
									className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#C9A86A] smooth-transition"
									aria-label="LinkedIn"
								>
									<span className="text-sm">in</span>
								</a>
								<a
									href="#"
									className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#C9A86A] smooth-transition"
									aria-label="Instagram"
								>
									<span className="text-sm">ig</span>
								</a>
							</div>
						</div>

						{/* Quick Links */}
						<div>
							<h3
								className="text-lg font-semibold mb-4"
								style={{ fontFamily: "Playfair Display" }}
							>
								Quick Links
							</h3>
							<ul className="space-y-3">
								{navItems.map((item) => (
									<li key={item.path}>
										<Link
											to={createPageUrl(item.path)}
											className="text-gray-400 hover:text-[#C9A86A] smooth-transition"
										>
											{item.name}
										</Link>
									</li>
								))}
							</ul>
						</div>

						{/* Legal */}
						<div>
							<h3
								className="text-lg font-semibold mb-4"
								style={{ fontFamily: "Playfair Display" }}
							>
								Legal
							</h3>
							<ul className="space-y-3">
								<li>
									<Link
										to="/privacy"
										className="text-gray-400 hover:text-[#C9A86A] smooth-transition"
									>
										Privacy Policy
									</Link>
								</li>
								<li>
									<Link
										to="/terms"
										className="text-gray-400 hover:text-[#C9A86A] smooth-transition"
									>
										Terms of Service
									</Link>
								</li>
							</ul>
						</div>

						{/* Contact */}
						<div className="md:hidden" />
						<div>
							<h3
								className="text-lg font-semibold mb-4"
								style={{ fontFamily: "Playfair Display" }}
							>
								Contact
							</h3>
							<ul className="space-y-3 text-gray-400">
								<li>123 Luxury Avenue</li>
								<li>Premium District</li>
								<li className="pt-2">
									<a
										href="tel:+972506799906"
										className="hover:text-[#C9A86A] smooth-transition"
									>
										+972-50-679-9906
									</a>
								</li>
								<li>
									<a
										href="mailto:info@orcality.com"
										className="hover:text-[#C9A86A] smooth-transition"
									>
										info@orcality.com
									</a>
								</li>
							</ul>
						</div>
					</div>

					{/* Bottom bar */}
					<div className="border-t border-white/10 mt-12 pt-8 text-center text-gray-400 text-sm">
						<p>
							&copy; 2025 Orcality. All rights reserved. Luxury Real Estate
							Solutions.
							<span className="mx-2">•</span>
							<Link to="/privacy" className="hover:text-[#C9A86A]">
								Privacy
							</Link>
							<span className="mx-2">•</span>
							<Link to="/terms" className="hover:text-[#C9A86A]">
								Terms
							</Link>
						</p>
					</div>
				</div>
			</footer>
		</div>
	);
}
