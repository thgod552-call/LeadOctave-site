import { jsxs, jsx } from 'react/jsx-runtime';
import { useState, useEffect } from 'react';
import { Globe, ChevronDown, Sparkles, X, Menu } from 'lucide-react';

function ServiceNav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activePath, setActivePath] = useState("");
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    if (typeof window !== "undefined") {
      setActivePath(window.location.pathname);
    }
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Service", href: "/service" },
    { label: "Model", href: "/model" },
    { label: "Founder", href: "/founder" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" }
  ];
  const isActive = (href) => {
    if (href === "/") {
      return activePath === "/";
    }
    return activePath.startsWith(href);
  };
  return /* @__PURE__ */ jsxs("nav", { className: `fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? "bg-white shadow-2xl shadow-black/10" : "bg-[#132C4A]"}`, children: [
    /* @__PURE__ */ jsx("div", { className: "max-w-7xl mx-auto px-6", children: /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-center py-4", children: [
      /* @__PURE__ */ jsx("a", { href: "/", className: "flex items-center group", children: /* @__PURE__ */ jsx(
        "img",
        {
          src: "/image/leadoctave-logo.png",
          alt: "LeadOctave",
          className: `h-10 md:h-12 transition-all duration-500 group-hover:scale-105 ${isScrolled ? "" : "brightness-0 invert"}`
        }
      ) }),
      /* @__PURE__ */ jsx("div", { className: `hidden lg:flex items-center gap-1 rounded-full px-2 py-1 ${isScrolled ? "bg-gray-100" : "bg-black/20"}`, children: navLinks.map((link, index) => /* @__PURE__ */ jsx(
        "a",
        {
          href: link.href,
          className: `px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${isActive(link.href) ? isScrolled ? "bg-[#132C4A] text-white shadow-lg" : "bg-white text-[#132C4A] shadow-lg" : isScrolled ? "text-[#132C4A] hover:bg-gray-200" : "text-white/90 hover:text-white hover:bg-white/10"}`,
          children: link.label
        },
        index
      )) }),
      /* @__PURE__ */ jsxs("div", { className: "hidden lg:flex items-center gap-4", children: [
        /* @__PURE__ */ jsxs("button", { className: `flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all duration-300 ${isScrolled ? "text-[#132C4A] hover:bg-gray-100" : "text-white/90 hover:text-white hover:bg-white/10"}`, children: [
          /* @__PURE__ */ jsx(Globe, { className: "w-4 h-4" }),
          /* @__PURE__ */ jsx("span", { className: "text-sm font-medium", children: "EN" }),
          /* @__PURE__ */ jsx(ChevronDown, { className: "w-3 h-3" })
        ] }),
        /* @__PURE__ */ jsxs(
          "a",
          {
            href: "/contact",
            className: "group relative px-7 py-3 bg-gradient-to-r from-[#D4AF37] to-[#c9a430] text-white rounded-xl text-sm font-bold transition-all duration-300 shadow-lg shadow-[#D4AF37]/30 hover:shadow-xl hover:shadow-[#D4AF37]/50 hover:scale-105 overflow-hidden",
            children: [
              /* @__PURE__ */ jsxs("span", { className: "relative z-10 flex items-center gap-2", children: [
                /* @__PURE__ */ jsx(Sparkles, { className: "w-4 h-4" }),
                "Get Your Octave Score"
              ] }),
              /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-[#c9a430] to-[#D4AF37] opacity-0 group-hover:opacity-100 transition-opacity duration-300" })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsx(
        "button",
        {
          className: "lg:hidden p-2 focus:outline-none",
          onClick: () => setIsMenuOpen(!isMenuOpen),
          "aria-label": "Toggle menu",
          children: isMenuOpen ? /* @__PURE__ */ jsx(X, { className: isScrolled ? "text-[#132C4A]" : "text-white", size: 28 }) : /* @__PURE__ */ jsx(Menu, { className: isScrolled ? "text-[#132C4A]" : "text-white", size: 28 })
        }
      )
    ] }) }),
    isMenuOpen && /* @__PURE__ */ jsx("div", { className: "absolute top-full left-0 w-full bg-white shadow-2xl lg:hidden animate-slideDown", children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col p-6 gap-2", children: [
      navLinks.map((link, index) => /* @__PURE__ */ jsx(
        "a",
        {
          href: link.href,
          className: `px-5 py-4 rounded-xl text-lg font-semibold transition-all duration-300 ${isActive(link.href) ? "bg-[#132C4A] text-white" : "text-[#132C4A] hover:bg-gray-100"}`,
          onClick: () => setIsMenuOpen(false),
          children: link.label
        },
        index
      )),
      /* @__PURE__ */ jsx(
        "a",
        {
          href: "/contact",
          className: "mt-4 text-center bg-gradient-to-r from-[#D4AF37] to-[#c9a430] text-white py-4 rounded-xl font-bold shadow-lg",
          onClick: () => setIsMenuOpen(false),
          children: "Get Your Octave Score"
        }
      )
    ] }) })
  ] });
}

export { ServiceNav as S };
