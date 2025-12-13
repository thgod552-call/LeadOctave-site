import { c as createComponent, r as renderHead, a as renderComponent, b as renderTemplate } from '../chunks/astro/server_CYVpLkyF.mjs';
import 'piccolore';
import 'html-escaper';
import { jsxs, jsx } from 'react/jsx-runtime';
import { useState, useEffect, useRef } from 'react';
import { Sparkles, ArrowRight, X, Globe, Menu, Handshake, Settings, Sprout, CheckCircle, Target, Shield, Clock, Users, TrendingUp, Zap, Layers, BookOpen, Mic, Award, Play, VolumeX, Volume2, Maximize, ChevronLeft, ChevronRight, Quote, Star, HelpCircle, ChevronDown } from 'lucide-react';
import { F as FloatingElements, a as Footer } from '../chunks/FloatingElements_CXgEmU92.mjs';
/* empty css                                 */
/* empty css                                 */
export { renderers } from '../renderers.mjs';

function AnnouncementBar() {
  const [isVisible, setIsVisible] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const announcements = [
    { text: "🎯 New: Take the Free Octave Diagnostic", link: "/contact", highlight: "Free Assessment" },
    { text: "📚 Joshua's new framework guide is now available", link: "/contact", highlight: "Download Now" },
    { text: "🎤 Limited spots for Q1 2025 keynote bookings", link: "/contact", highlight: "Book Now" }
  ];
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % announcements.length);
    }, 5e3);
    return () => clearInterval(timer);
  }, [announcements.length]);
  if (!isVisible) return null;
  return /* @__PURE__ */ jsxs("div", { className: "bg-gradient-to-r from-[#D4AF37] via-[#c9a430] to-[#D4AF37] py-2.5 px-4 relative overflow-hidden", children: [
    /* @__PURE__ */ jsx("div", { className: "absolute inset-0 overflow-hidden", children: /* @__PURE__ */ jsx("div", { className: "absolute inset-0 opacity-20", style: {
      background: "linear-gradient(90deg, transparent, white, transparent)",
      animation: "shine 3s ease-in-out infinite",
      transform: "skewX(-20deg)"
    } }) }),
    /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto flex items-center justify-center gap-4 relative z-10", children: [
      /* @__PURE__ */ jsx(Sparkles, { className: "w-4 h-4 text-white animate-pulse" }),
      /* @__PURE__ */ jsxs(
        "a",
        {
          href: announcements[currentIndex].link,
          className: "flex items-center gap-3 text-white text-sm font-medium hover:underline transition-all",
          children: [
            /* @__PURE__ */ jsx("span", { children: announcements[currentIndex].text }),
            /* @__PURE__ */ jsx("span", { className: "px-2 py-0.5 bg-white/20 rounded-full text-xs font-bold", children: announcements[currentIndex].highlight }),
            /* @__PURE__ */ jsx(ArrowRight, { className: "w-4 h-4" })
          ]
        }
      ),
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: () => setIsVisible(false),
          className: "absolute right-4 p-1 hover:bg-white/20 rounded-full transition-colors",
          "aria-label": "Close announcement",
          children: /* @__PURE__ */ jsx(X, { className: "w-4 h-4 text-white" })
        }
      )
    ] }),
    /* @__PURE__ */ jsx("div", { className: "absolute bottom-0.5 left-1/2 -translate-x-1/2 flex gap-1", children: announcements.map((_, index) => /* @__PURE__ */ jsx(
      "div",
      {
        className: `w-1.5 h-1.5 rounded-full transition-all ${currentIndex === index ? "bg-white" : "bg-white/30"}`
      },
      index
    )) }),
    /* @__PURE__ */ jsx("style", { jsx: true, children: `
        @keyframes shine {
          0% { transform: translateX(-100%) skewX(-20deg); }
          100% { transform: translateX(200%) skewX(-20deg); }
        }
      ` })
  ] });
}

function HeroNavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activePath, setActivePath] = useState("/");
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    if (typeof window !== "undefined") {
      setActivePath(window.location.pathname);
    }
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const isActive = (href) => {
    if (href === "/") {
      return activePath === "/";
    }
    return activePath.startsWith(href);
  };
  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Service", href: "/service" },
    { label: "Model", href: "/model" },
    { label: "Founder", href: "/founder" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" }
  ];
  return /* @__PURE__ */ jsxs("div", { className: "relative w-full min-h-screen overflow-hidden bg-[#0a1628]", children: [
    /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-br from-[#0a1628] via-[#132C4A] to-[#1a3a5c] animate-gradient" }),
    /* @__PURE__ */ jsx(
      "div",
      {
        className: "absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30",
        style: {
          backgroundImage: `url('https://images.unsplash.com/photo-1552664730-d307ca884978?w=1600&h=900&fit=crop&q=80')`,
          backgroundAttachment: "fixed"
        }
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "absolute inset-0 overflow-hidden pointer-events-none", children: [
      /* @__PURE__ */ jsx("div", { className: "absolute w-[200%] h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent top-[20%] -left-1/2 transform -rotate-6 animate-pulse" }),
      /* @__PURE__ */ jsx("div", { className: "absolute w-[200%] h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent top-[35%] -left-1/2 transform -rotate-3 animate-pulse", style: { animationDelay: "0.5s" } }),
      /* @__PURE__ */ jsx("div", { className: "absolute w-[200%] h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent top-[50%] -left-1/2 transform -rotate-1 animate-pulse", style: { animationDelay: "1s" } }),
      /* @__PURE__ */ jsx("div", { className: "absolute w-[200%] h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent top-[65%] -left-1/2 transform rotate-2 animate-pulse", style: { animationDelay: "1.5s" } }),
      /* @__PURE__ */ jsx("div", { className: "absolute w-[200%] h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent top-[80%] -left-1/2 transform rotate-4 animate-pulse", style: { animationDelay: "2s" } })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "absolute top-20 right-20 w-72 h-72 bg-[#D4AF37]/10 rounded-full blur-3xl animate-float" }),
    /* @__PURE__ */ jsx("div", { className: "absolute bottom-40 left-20 w-96 h-96 bg-[#132C4A]/50 rounded-full blur-3xl animate-float", style: { animationDelay: "2s" } }),
    /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60" }),
    /* @__PURE__ */ jsxs("nav", { className: "fixed top-0 left-0 right-0 z-50", children: [
      /* @__PURE__ */ jsx("div", { className: "max-w-7xl mx-auto px-6 py-4", children: /* @__PURE__ */ jsxs("div", { className: `flex justify-between items-center rounded-2xl px-8 py-4 transition-all duration-500 ${isScrolled ? "bg-white/90 backdrop-blur-xl shadow-2xl shadow-black/10" : "bg-white/5 backdrop-blur-xl border border-white/10"}`, children: [
        /* @__PURE__ */ jsx("a", { href: "/", className: "flex items-center group", children: /* @__PURE__ */ jsx(
          "img",
          {
            src: "/image/leadoctave-logo.png",
            alt: "LeadOctave",
            className: `h-10 md:h-12 transition-all duration-500 group-hover:scale-105 ${isScrolled ? "" : "brightness-0 invert"}`
          }
        ) }),
        /* @__PURE__ */ jsx("div", { className: "hidden lg:flex items-center gap-2", children: navLinks.map((link, index) => /* @__PURE__ */ jsxs(
          "a",
          {
            href: link.href,
            className: `relative px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 overflow-hidden group ${isActive(link.href) ? isScrolled ? "bg-gradient-to-r from-[#132C4A] to-[#1a3a5c] text-white shadow-lg" : "bg-white/20 text-white backdrop-blur-sm" : isScrolled ? "text-[#132C4A] hover:bg-gray-100" : "text-white/80 hover:text-white hover:bg-white/10"}`,
            children: [
              /* @__PURE__ */ jsx("span", { className: "relative z-10", children: link.label }),
              isActive(link.href) && /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-[#D4AF37]/20 to-transparent opacity-50" })
            ]
          },
          index
        )) }),
        /* @__PURE__ */ jsxs("div", { className: "hidden lg:flex items-center gap-4", children: [
          /* @__PURE__ */ jsxs("button", { className: `flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all duration-300 ${isScrolled ? "text-[#132C4A] hover:bg-gray-100" : "text-white/80 hover:text-white hover:bg-white/10"}`, children: [
            /* @__PURE__ */ jsx(Globe, { className: "w-4 h-4" }),
            /* @__PURE__ */ jsx("span", { className: "text-sm font-medium", children: "EN" })
          ] }),
          /* @__PURE__ */ jsxs(
            "a",
            {
              href: "/contact",
              className: "group relative px-7 py-3 bg-gradient-to-r from-[#D4AF37] to-[#c9a430] text-white rounded-xl text-sm font-bold transition-all duration-300 shadow-lg shadow-[#D4AF37]/25 hover:shadow-xl hover:shadow-[#D4AF37]/40 hover:scale-105 overflow-hidden",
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
      isMenuOpen && /* @__PURE__ */ jsx("div", { className: "absolute top-full left-0 w-full bg-white/95 backdrop-blur-xl shadow-2xl lg:hidden animate-slideDown", children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col p-6 gap-2", children: [
        navLinks.map((link, index) => /* @__PURE__ */ jsx(
          "a",
          {
            href: link.href,
            className: `px-5 py-4 rounded-xl text-lg font-medium transition-all duration-300 ${isActive(link.href) ? "bg-gradient-to-r from-[#132C4A] to-[#1a3a5c] text-white" : "text-[#132C4A] hover:bg-gray-100"}`,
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
    ] }),
    /* @__PURE__ */ jsx("div", { className: "relative z-10 h-screen flex flex-col justify-center items-start max-w-7xl mx-auto px-6", children: /* @__PURE__ */ jsxs("div", { className: "max-w-4xl", children: [
      /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-8 animate-fadeIn", children: [
        /* @__PURE__ */ jsx(Sparkles, { className: "w-4 h-4 text-[#D4AF37]" }),
        /* @__PURE__ */ jsx("span", { className: "text-sm text-white/90 font-medium", children: "Transform Your Leadership Today" })
      ] }),
      /* @__PURE__ */ jsxs("h1", { className: "text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white leading-[1.05] mb-8 animate-fadeIn", style: { animationDelay: "0.2s" }, children: [
        "Build Leadership That ",
        /* @__PURE__ */ jsx("br", {}),
        /* @__PURE__ */ jsx("span", { className: "relative", children: /* @__PURE__ */ jsx("span", { className: "text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#e8c547] to-[#D4AF37] animate-shimmer bg-[length:200%_100%]", children: "Lasts Beyond You" }) })
      ] }),
      /* @__PURE__ */ jsx("p", { className: "text-lg md:text-xl text-gray-300 mb-12 max-w-2xl leading-relaxed animate-fadeIn", style: { animationDelay: "0.4s" }, children: "LeadOctave helps leaders, teams, and organizations move from chaos to cadence through trust, clear systems, and sustainable leadership practices." }),
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row gap-5 animate-fadeIn", style: { animationDelay: "0.6s" }, children: [
        /* @__PURE__ */ jsxs(
          "a",
          {
            href: "#score",
            className: "group relative px-10 py-5 bg-gradient-to-r from-[#D4AF37] to-[#c9a430] text-white font-bold rounded-2xl transition-all duration-300 shadow-2xl shadow-[#D4AF37]/30 hover:shadow-[#D4AF37]/50 hover:scale-105 flex items-center justify-center gap-3 overflow-hidden",
            children: [
              /* @__PURE__ */ jsx("span", { className: "relative z-10", children: "Get Your Octave Score" }),
              /* @__PURE__ */ jsx(ArrowRight, { className: "w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" }),
              /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" })
            ]
          }
        ),
        /* @__PURE__ */ jsxs(
          "a",
          {
            href: "#framework",
            className: "group px-10 py-5 bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white font-bold rounded-2xl hover:bg-white hover:text-[#132C4A] transition-all duration-300 flex items-center justify-center gap-3",
            children: [
              "Explore the LeadOctave Framework",
              /* @__PURE__ */ jsx(ArrowRight, { className: "w-5 h-5 group-hover:translate-x-1 transition-transform" })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "mt-16 flex items-center gap-8 animate-fadeIn", style: { animationDelay: "0.8s" }, children: [
        /* @__PURE__ */ jsx("div", { className: "flex -space-x-3", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsx("div", { className: "w-12 h-12 rounded-full bg-gradient-to-br from-gray-200 to-gray-400 border-3 border-white/20 shadow-lg" }, i)) }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("p", { className: "text-white font-bold text-lg", children: "500+ Leaders" }),
          /* @__PURE__ */ jsx("p", { className: "text-gray-400 text-sm", children: "Transformed their organizations" })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("div", { className: "absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce", children: /* @__PURE__ */ jsx("div", { className: "w-8 h-14 rounded-full border-2 border-white/30 flex justify-center pt-2", children: /* @__PURE__ */ jsx("div", { className: "w-1.5 h-3 bg-white/60 rounded-full animate-pulse" }) }) })
  ] });
}

function MarqueeBanner() {
  const items = [
    "Leadership System Design",
    "Team Alignment",
    "Octave Model™",
    "Trust Building",
    "Sustainable Culture",
    "Executive Coaching",
    "Strategic Planning",
    "High Performance Teams"
  ];
  return /* @__PURE__ */ jsxs("div", { className: "bg-gradient-to-r from-[#132C4A] via-[#1a3a5c] to-[#132C4A] py-4 overflow-hidden relative", children: [
    /* @__PURE__ */ jsx("div", { className: "absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#132C4A] to-transparent z-10" }),
    /* @__PURE__ */ jsx("div", { className: "absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#132C4A] to-transparent z-10" }),
    /* @__PURE__ */ jsx("div", { className: "flex animate-marquee whitespace-nowrap", children: [...items, ...items, ...items].map((item, index) => /* @__PURE__ */ jsxs("div", { className: "flex items-center mx-8", children: [
      /* @__PURE__ */ jsx(Sparkles, { className: "w-4 h-4 text-[#D4AF37] mr-3" }),
      /* @__PURE__ */ jsx("span", { className: "text-white font-medium tracking-wide", children: item })
    ] }, index)) }),
    /* @__PURE__ */ jsx("style", { jsx: true, children: `
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.33%);
          }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      ` })
  ] });
}

function ClientLogos() {
  const clients = [
    { name: "TechVision", color: "from-blue-500 to-indigo-600" },
    { name: "GlobalScale", color: "from-emerald-500 to-teal-600" },
    { name: "Innovate Inc", color: "from-purple-500 to-pink-500" },
    { name: "Summit Group", color: "from-[#D4AF37] to-amber-500" },
    { name: "Apex Partners", color: "from-rose-500 to-orange-500" },
    { name: "Horizon Co", color: "from-cyan-500 to-blue-500" }
  ];
  return /* @__PURE__ */ jsxs("section", { className: "py-16 px-6 bg-gray-50 relative overflow-hidden", children: [
    /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto", children: [
      /* @__PURE__ */ jsxs("div", { className: "text-center mb-12", children: [
        /* @__PURE__ */ jsx("p", { className: "text-sm font-bold text-gray-400 uppercase tracking-widest mb-2", children: "Trusted By" }),
        /* @__PURE__ */ jsx("h3", { className: "text-2xl font-serif font-bold text-[#132C4A]", children: "Industry-Leading Organizations" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsx("div", { className: "absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-gray-50 to-transparent z-10" }),
        /* @__PURE__ */ jsx("div", { className: "absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-gray-50 to-transparent z-10" }),
        /* @__PURE__ */ jsx("div", { className: "flex items-center gap-12 overflow-hidden", children: /* @__PURE__ */ jsx("div", { className: "flex items-center gap-12 animate-scroll", children: [...clients, ...clients].map((client, index) => /* @__PURE__ */ jsx(
          "div",
          {
            className: "flex-shrink-0 group",
            children: /* @__PURE__ */ jsxs("div", { className: `px-10 py-6 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg hover:border-transparent transition-all duration-300 relative overflow-hidden`, children: [
              /* @__PURE__ */ jsx("div", { className: `absolute inset-0 bg-gradient-to-r ${client.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300` }),
              /* @__PURE__ */ jsxs("div", { className: "relative z-10 flex items-center gap-3", children: [
                /* @__PURE__ */ jsx("div", { className: `w-10 h-10 bg-gradient-to-br ${client.color} rounded-lg flex items-center justify-center text-white font-bold text-lg`, children: client.name.charAt(0) }),
                /* @__PURE__ */ jsx("span", { className: "font-bold text-gray-700 whitespace-nowrap", children: client.name })
              ] })
            ] })
          },
          index
        )) }) })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "mt-16 grid grid-cols-2 md:grid-cols-4 gap-8", children: [
        { number: "100+", label: "Organizations Served" },
        { number: "500+", label: "Leaders Trained" },
        { number: "15+", label: "Years Experience" },
        { number: "98%", label: "Client Satisfaction" }
      ].map((stat, index) => /* @__PURE__ */ jsxs("div", { className: "text-center", children: [
        /* @__PURE__ */ jsx("p", { className: "text-4xl md:text-5xl font-bold text-[#D4AF37] mb-2", children: stat.number }),
        /* @__PURE__ */ jsx("p", { className: "text-gray-600 text-sm", children: stat.label })
      ] }, index)) })
    ] }),
    /* @__PURE__ */ jsx("style", { jsx: true, children: `
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      ` })
  ] });
}

function PillarsSection() {
  const pillars = [
    {
      title: "Trust",
      description: "People follow clarity, not charisma. We create environments where credibility and integrity guide action.",
      icon: /* @__PURE__ */ jsx(Handshake, { className: "w-8 h-8" }),
      gradient: "from-blue-500 to-indigo-600"
    },
    {
      title: "Systems",
      description: "Chaos is avoidable. We turn leadership into repeatable frameworks that empower teams.",
      icon: /* @__PURE__ */ jsx(Settings, { className: "w-8 h-8" }),
      gradient: "from-[#D4AF37] to-amber-500"
    },
    {
      title: "Sustainability",
      description: "Growth only matters if it endures. We help organizations build leadership cultures that last.",
      icon: /* @__PURE__ */ jsx(Sprout, { className: "w-8 h-8" }),
      gradient: "from-emerald-500 to-teal-600"
    }
  ];
  return /* @__PURE__ */ jsxs("div", { className: "w-full bg-gradient-to-b from-white via-gray-50 to-white py-32 px-6 md:px-16 relative overflow-hidden", id: "framework", children: [
    /* @__PURE__ */ jsx("div", { className: "absolute top-0 right-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl" }),
    /* @__PURE__ */ jsx("div", { className: "absolute bottom-0 left-0 w-96 h-96 bg-[#132C4A]/5 rounded-full blur-3xl" }),
    /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto relative z-10", children: [
      /* @__PURE__ */ jsxs("div", { className: "text-center mb-20", children: [
        /* @__PURE__ */ jsx("div", { className: "inline-flex items-center gap-2 px-4 py-2 bg-[#132C4A]/5 rounded-full mb-6", children: /* @__PURE__ */ jsx("span", { className: "text-sm font-bold text-[#132C4A] uppercase tracking-wider", children: "Our Foundation" }) }),
        /* @__PURE__ */ jsxs("h2", { className: "text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#132C4A] mb-6 leading-tight", children: [
          "Leadership Built on ",
          /* @__PURE__ */ jsx("span", { className: "text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-amber-500", children: "Three Pillars" })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "text-gray-600 text-lg max-w-2xl mx-auto", children: "The LeadOctave framework is anchored in three timeless principles that drive sustainable leadership excellence." })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10", children: pillars.map((pillar, index) => /* @__PURE__ */ jsxs(
        "div",
        {
          className: "group relative bg-white p-10 rounded-3xl shadow-xl shadow-gray-200/50 hover:shadow-2xl hover:shadow-gray-300/50 transition-all duration-500 border border-gray-100 hover:border-transparent transform hover:-translate-y-3 overflow-hidden",
          children: [
            /* @__PURE__ */ jsx("div", { className: `absolute inset-0 bg-gradient-to-br ${pillar.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl` }),
            /* @__PURE__ */ jsx("div", { className: "absolute inset-[2px] bg-white rounded-3xl" }),
            /* @__PURE__ */ jsxs("div", { className: "relative z-10", children: [
              /* @__PURE__ */ jsx("div", { className: `w-20 h-20 bg-gradient-to-br ${pillar.gradient} rounded-2xl flex items-center justify-center text-white mb-8 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`, children: pillar.icon }),
              /* @__PURE__ */ jsx("h3", { className: "text-2xl font-bold text-[#132C4A] mb-4 font-serif group-hover:text-[#D4AF37] transition-colors duration-300", children: pillar.title }),
              /* @__PURE__ */ jsx("p", { className: "text-gray-600 leading-relaxed text-lg mb-6", children: pillar.description }),
              /* @__PURE__ */ jsxs("a", { href: "#", className: "inline-flex items-center gap-2 text-[#132C4A] font-bold group-hover:text-[#D4AF37] transition-colors", children: [
                "Learn more",
                /* @__PURE__ */ jsx(ArrowRight, { className: "w-4 h-4 group-hover:translate-x-1 transition-transform" })
              ] })
            ] })
          ]
        },
        index
      )) })
    ] })
  ] });
}

function FeaturesSection() {
  const features = [
    {
      icon: /* @__PURE__ */ jsx(Target, { className: "w-6 h-6" }),
      title: "Clarity First",
      description: "Every team member knows their role, responsibilities, and expected outcomes.",
      color: "from-blue-500 to-indigo-600"
    },
    {
      icon: /* @__PURE__ */ jsx(Shield, { className: "w-6 h-6" }),
      title: "Built on Trust",
      description: "Leadership frameworks that foster engagement, collaboration, and credibility.",
      color: "from-emerald-500 to-teal-600"
    },
    {
      icon: /* @__PURE__ */ jsx(Clock, { className: "w-6 h-6" }),
      title: "Predictable Rhythm",
      description: "Consistent processes and cadences for meetings, feedback, and execution.",
      color: "from-[#D4AF37] to-amber-500"
    },
    {
      icon: /* @__PURE__ */ jsx(Users, { className: "w-6 h-6" }),
      title: "Team Alignment",
      description: "Synchronized goals, priorities, and contributions across all team members.",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: /* @__PURE__ */ jsx(TrendingUp, { className: "w-6 h-6" }),
      title: "Scalable Systems",
      description: "Frameworks that grow with your organization from startup to enterprise.",
      color: "from-rose-500 to-orange-500"
    },
    {
      icon: /* @__PURE__ */ jsx(Zap, { className: "w-6 h-6" }),
      title: "Sustainable Results",
      description: "Leadership that endures beyond personalities or crises.",
      color: "from-cyan-500 to-blue-500"
    }
  ];
  return /* @__PURE__ */ jsxs("section", { className: "py-24 px-6 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden", children: [
    /* @__PURE__ */ jsx("div", { className: "absolute inset-0 pointer-events-none", children: /* @__PURE__ */ jsx("div", { className: "absolute top-0 left-1/2 w-[800px] h-[800px] -translate-x-1/2 -translate-y-1/2 bg-gradient-to-br from-[#D4AF37]/5 to-transparent rounded-full blur-3xl" }) }),
    /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto relative z-10", children: [
      /* @__PURE__ */ jsxs("div", { className: "text-center mb-20", children: [
        /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2 px-4 py-2 bg-[#D4AF37]/10 rounded-full mb-6", children: [
          /* @__PURE__ */ jsx(Sparkles, { className: "w-4 h-4 text-[#D4AF37]" }),
          /* @__PURE__ */ jsx("span", { className: "text-sm font-bold text-[#D4AF37] uppercase tracking-wider", children: "Why LeadOctave" })
        ] }),
        /* @__PURE__ */ jsxs("h2", { className: "text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#132C4A] mb-6", children: [
          "The Leadership System ",
          /* @__PURE__ */ jsx("br", {}),
          /* @__PURE__ */ jsx("span", { className: "text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-amber-500", children: "Advantage" })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "text-gray-600 text-lg max-w-2xl mx-auto", children: "Transform your organization with frameworks designed for lasting impact and measurable results." })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-3 gap-8", children: features.map((feature, index) => /* @__PURE__ */ jsxs(
        "div",
        {
          className: "group relative bg-white p-8 rounded-3xl shadow-lg border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 overflow-hidden",
          children: [
            /* @__PURE__ */ jsx("div", { className: `absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500` }),
            /* @__PURE__ */ jsx("div", { className: `w-14 h-14 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`, children: feature.icon }),
            /* @__PURE__ */ jsx("h3", { className: "text-xl font-bold text-[#132C4A] mb-3 group-hover:text-[#D4AF37] transition-colors", children: feature.title }),
            /* @__PURE__ */ jsx("p", { className: "text-gray-600 leading-relaxed mb-4", children: feature.description }),
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-sm text-emerald-500", children: [
              /* @__PURE__ */ jsx(CheckCircle, { className: "w-4 h-4" }),
              /* @__PURE__ */ jsx("span", { children: "Proven methodology" })
            ] })
          ]
        },
        index
      )) }),
      /* @__PURE__ */ jsx("div", { className: "text-center mt-16", children: /* @__PURE__ */ jsxs(
        "a",
        {
          href: "/model",
          className: "group inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-[#132C4A] to-[#1a3a5c] text-white font-bold text-lg rounded-2xl transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105",
          children: [
            "Explore the Octave Model™",
            /* @__PURE__ */ jsx(ArrowRight, { className: "w-5 h-5 group-hover:translate-x-1 transition-transform" })
          ]
        }
      ) })
    ] })
  ] });
}

function PromiseSection() {
  return /* @__PURE__ */ jsxs("div", { className: "w-full bg-[#0a1628] py-32 md:py-40 px-6 relative overflow-hidden", children: [
    /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-br from-[#0a1628] via-[#132C4A] to-[#0a1628]" }),
    /* @__PURE__ */ jsx("div", { className: "absolute inset-0 opacity-[0.03]", style: {
      backgroundImage: `linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)`,
      backgroundSize: "60px 60px"
    } }),
    /* @__PURE__ */ jsx("div", { className: "absolute top-20 left-20 w-72 h-72 bg-[#D4AF37]/10 rounded-full blur-3xl animate-float" }),
    /* @__PURE__ */ jsx("div", { className: "absolute bottom-20 right-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-float", style: { animationDelay: "3s" } }),
    /* @__PURE__ */ jsx("div", { className: "absolute inset-0 overflow-hidden pointer-events-none", children: [1, 2, 3, 4, 5].map((i) => /* @__PURE__ */ jsx(
      "div",
      {
        className: "absolute w-[150%] h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent",
        style: {
          top: `${15 + i * 15}%`,
          left: "-25%",
          transform: `rotate(${ -5 + i * 2}deg)`
        }
      },
      i
    )) }),
    /* @__PURE__ */ jsxs("div", { className: "max-w-5xl mx-auto text-center relative z-10", children: [
      /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-10", children: [
        /* @__PURE__ */ jsx(Zap, { className: "w-4 h-4 text-[#D4AF37]" }),
        /* @__PURE__ */ jsx("span", { className: "text-sm text-white/90 font-bold uppercase tracking-wider", children: "The LeadOctave Promise" })
      ] }),
      /* @__PURE__ */ jsxs("h2", { className: "text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-10 leading-[1.1]", children: [
        "Leadership Isn't Talent. ",
        /* @__PURE__ */ jsx("br", {}),
        /* @__PURE__ */ jsx("span", { className: "text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#e8c547] to-[#D4AF37]", children: "It's Architecture." })
      ] }),
      /* @__PURE__ */ jsx("p", { className: "text-lg md:text-xl text-gray-300 mb-14 leading-relaxed max-w-3xl mx-auto", children: "Most teams underperform not because of people—they fail because leadership systems are unclear. LeadOctave engineers leadership ecosystems that align people, streamline execution, and create lasting impact." }),
      /* @__PURE__ */ jsxs(
        "a",
        {
          href: "#diagnostic",
          className: "group inline-flex items-center gap-3 bg-gradient-to-r from-[#D4AF37] to-[#c9a430] text-white px-12 py-6 rounded-2xl font-bold text-lg transition-all duration-300 shadow-2xl shadow-[#D4AF37]/25 hover:shadow-[#D4AF37]/50 hover:scale-105 relative overflow-hidden",
          children: [
            /* @__PURE__ */ jsx("span", { className: "relative z-10", children: "Start the Octave Diagnostic" }),
            /* @__PURE__ */ jsx(ArrowRight, { className: "w-6 h-6 relative z-10 group-hover:translate-x-1 transition-transform" }),
            /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" })
          ]
        }
      ),
      /* @__PURE__ */ jsxs("div", { className: "mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 pt-16 border-t border-white/10", children: [
        /* @__PURE__ */ jsxs("div", { className: "text-center", children: [
          /* @__PURE__ */ jsx("p", { className: "text-4xl md:text-5xl font-bold text-[#D4AF37] mb-2", children: "93%" }),
          /* @__PURE__ */ jsx("p", { className: "text-gray-400", children: "Leadership Clarity Improvement" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "text-center", children: [
          /* @__PURE__ */ jsx("p", { className: "text-4xl md:text-5xl font-bold text-[#D4AF37] mb-2", children: "2.5x" }),
          /* @__PURE__ */ jsx("p", { className: "text-gray-400", children: "Team Performance Increase" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "text-center", children: [
          /* @__PURE__ */ jsx("p", { className: "text-4xl md:text-5xl font-bold text-[#D4AF37] mb-2", children: "85%" }),
          /* @__PURE__ */ jsx("p", { className: "text-gray-400", children: "Sustainable Growth Rate" })
        ] })
      ] })
    ] })
  ] });
}

function ServicesGrid() {
  const services = [
    {
      title: "Leadership System Design",
      description: "Build frameworks for predictable performance. We architect the systems that allow your leadership to scale without chaos.",
      icon: /* @__PURE__ */ jsx(Layers, { className: "w-7 h-7" }),
      link: "/services/system-design",
      accent: "from-blue-500 to-indigo-600"
    },
    {
      title: "Team Alignment & Culture",
      description: "Turn fragmented teams into synchronized units. We align your people around a shared vision and operational rhythm.",
      icon: /* @__PURE__ */ jsx(Users, { className: "w-7 h-7" }),
      link: "/services/team-alignment",
      accent: "from-emerald-500 to-teal-600"
    },
    {
      title: "Training & Workshops",
      description: "Shift how leaders think and act. Immersive learning experiences that drive behavioral change and skill acquisition.",
      icon: /* @__PURE__ */ jsx(BookOpen, { className: "w-7 h-7" }),
      link: "/services/training",
      accent: "from-[#D4AF37] to-amber-500"
    },
    {
      title: "Speaking & Strategy",
      description: "Keynotes and workshops that spark clarity and momentum. Strategic conversations that unblock growth.",
      icon: /* @__PURE__ */ jsx(Mic, { className: "w-7 h-7" }),
      link: "/services/speaking",
      accent: "from-purple-500 to-pink-500"
    }
  ];
  return /* @__PURE__ */ jsxs("div", { className: "w-full bg-gradient-to-b from-gray-50 to-white py-32 px-6 md:px-16 relative overflow-hidden", id: "services", children: [
    /* @__PURE__ */ jsx("div", { className: "absolute top-20 right-0 w-[500px] h-[500px] bg-gradient-to-br from-[#D4AF37]/10 to-transparent rounded-full blur-3xl" }),
    /* @__PURE__ */ jsx("div", { className: "absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-[#132C4A]/10 to-transparent rounded-full blur-3xl" }),
    /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto relative z-10", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col lg:flex-row justify-between items-start lg:items-end mb-20 gap-8", children: [
        /* @__PURE__ */ jsxs("div", { className: "max-w-2xl", children: [
          /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2 px-4 py-2 bg-[#132C4A]/5 rounded-full mb-6", children: [
            /* @__PURE__ */ jsx(Sparkles, { className: "w-4 h-4 text-[#D4AF37]" }),
            /* @__PURE__ */ jsx("span", { className: "text-sm font-bold text-[#132C4A] uppercase tracking-wider", children: "Our Services" })
          ] }),
          /* @__PURE__ */ jsxs("h2", { className: "text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#132C4A] mb-6", children: [
            "How We Transform ",
            /* @__PURE__ */ jsx("span", { className: "text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-amber-500", children: "Leadership" })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "text-gray-600 text-lg leading-relaxed", children: "Comprehensive solutions designed to move your organization from friction to flow, building leaders who create lasting impact." })
        ] }),
        /* @__PURE__ */ jsxs("a", { href: "/service", className: "hidden lg:flex items-center gap-3 px-6 py-3 bg-[#132C4A] text-white rounded-xl font-bold hover:bg-[#D4AF37] transition-all duration-300 group shadow-lg", children: [
          "View All Services",
          /* @__PURE__ */ jsx(ArrowRight, { className: "w-5 h-5 group-hover:translate-x-1 transition-transform" })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-8", children: services.map((service, index) => /* @__PURE__ */ jsxs(
        "div",
        {
          className: "group relative bg-white p-10 rounded-3xl shadow-xl shadow-gray-200/50 hover:shadow-2xl transition-all duration-500 border border-gray-100 overflow-hidden",
          children: [
            /* @__PURE__ */ jsx("div", { className: `absolute inset-0 bg-gradient-to-br ${service.accent} opacity-0 group-hover:opacity-100 transition-all duration-500` }),
            /* @__PURE__ */ jsx("div", { className: "absolute inset-[2px] bg-white rounded-3xl group-hover:bg-white/95 transition-all duration-300" }),
            /* @__PURE__ */ jsxs("div", { className: "relative z-10", children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-start justify-between mb-8", children: [
                /* @__PURE__ */ jsx("div", { className: `w-16 h-16 bg-gradient-to-br ${service.accent} rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`, children: service.icon }),
                /* @__PURE__ */ jsxs("span", { className: "text-6xl font-bold text-gray-100 group-hover:text-gray-200/50 transition-colors", children: [
                  "0",
                  index + 1
                ] })
              ] }),
              /* @__PURE__ */ jsx("h3", { className: "text-2xl font-bold text-[#132C4A] mb-4 font-serif group-hover:text-[#132C4A] transition-colors duration-300", children: service.title }),
              /* @__PURE__ */ jsx("p", { className: "text-gray-600 leading-relaxed text-lg mb-8", children: service.description }),
              /* @__PURE__ */ jsxs("div", { className: "flex gap-4", children: [
                /* @__PURE__ */ jsxs(
                  "a",
                  {
                    href: service.link,
                    className: "inline-flex items-center gap-2 text-[#132C4A] font-bold group-hover:text-[#D4AF37] transition-colors",
                    children: [
                      "Learn More",
                      /* @__PURE__ */ jsx(ArrowRight, { className: "w-4 h-4 group-hover:translate-x-1 transition-transform" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsx(
                  "a",
                  {
                    href: "/contact",
                    className: "inline-flex items-center gap-2 px-4 py-2 bg-[#132C4A]/10 rounded-lg text-[#132C4A] font-bold hover:bg-[#D4AF37] hover:text-white transition-all duration-300",
                    children: "Book Now"
                  }
                )
              ] })
            ] })
          ]
        },
        index
      )) }),
      /* @__PURE__ */ jsx("div", { className: "mt-12 text-center lg:hidden", children: /* @__PURE__ */ jsxs("a", { href: "/service", className: "inline-flex items-center gap-2 px-8 py-4 bg-[#132C4A] text-white rounded-xl font-bold hover:bg-[#D4AF37] transition-colors shadow-lg", children: [
        "View All Services",
        /* @__PURE__ */ jsx(ArrowRight, { className: "w-5 h-5" })
      ] }) })
    ] })
  ] });
}

function StatsCounter() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);
  const stats = [
    {
      icon: /* @__PURE__ */ jsx(Users, { className: "w-8 h-8" }),
      value: 500,
      suffix: "+",
      label: "Leaders Transformed",
      color: "from-blue-500 to-indigo-600"
    },
    {
      icon: /* @__PURE__ */ jsx(Award, { className: "w-8 h-8" }),
      value: 93,
      suffix: "%",
      label: "Success Rate",
      color: "from-[#D4AF37] to-amber-500"
    },
    {
      icon: /* @__PURE__ */ jsx(Globe, { className: "w-8 h-8" }),
      value: 50,
      suffix: "+",
      label: "Organizations Served",
      color: "from-emerald-500 to-teal-600"
    },
    {
      icon: /* @__PURE__ */ jsx(TrendingUp, { className: "w-8 h-8" }),
      value: 15,
      suffix: "+",
      label: "Years of Impact",
      color: "from-purple-500 to-pink-500"
    }
  ];
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    return () => observer.disconnect();
  }, []);
  return /* @__PURE__ */ jsxs(
    "section",
    {
      ref: sectionRef,
      className: "py-24 px-6 bg-[#132C4A] relative overflow-hidden",
      children: [
        /* @__PURE__ */ jsxs("div", { className: "absolute inset-0", children: [
          /* @__PURE__ */ jsx("div", { className: "absolute top-20 right-20 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl" }),
          /* @__PURE__ */ jsx("div", { className: "absolute bottom-20 left-20 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl" }),
          /* @__PURE__ */ jsx("div", { className: "absolute inset-0 opacity-[0.02]", style: {
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 1px)`,
            backgroundSize: "40px 40px"
          } })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "max-w-7xl mx-auto relative z-10", children: /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-8", children: stats.map((stat, index) => /* @__PURE__ */ jsxs(
          "div",
          {
            className: "text-center group",
            style: { animationDelay: `${index * 100}ms` },
            children: [
              /* @__PURE__ */ jsx("div", { className: `w-20 h-20 mx-auto mb-6 bg-gradient-to-br ${stat.color} rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`, children: stat.icon }),
              /* @__PURE__ */ jsx("div", { className: "mb-2", children: /* @__PURE__ */ jsx(
                AnimatedNumber,
                {
                  value: stat.value,
                  suffix: stat.suffix,
                  isVisible,
                  delay: index * 200
                }
              ) }),
              /* @__PURE__ */ jsx("p", { className: "text-gray-400 font-medium", children: stat.label })
            ]
          },
          index
        )) }) })
      ]
    }
  );
}
function AnimatedNumber({ value, suffix, isVisible, delay }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!isVisible) return;
    const timeout = setTimeout(() => {
      let start = 0;
      const end = value;
      const duration = 2e3;
      const increment = end / (duration / 16);
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }, delay);
    return () => clearTimeout(timeout);
  }, [isVisible, value, delay]);
  return /* @__PURE__ */ jsxs("span", { className: "text-5xl md:text-6xl font-bold text-white", children: [
    count,
    suffix
  ] });
}

function VideoShowcase() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [currentVideo, setCurrentVideo] = useState(0);
  useRef(null);
  const videos = [
    {
      title: "The Octave Model™ Explained",
      description: "Discover how our 8-pillar framework transforms chaotic organizations into high-performing teams.",
      thumbnail: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=450&fit=crop&q=80",
      duration: "4:32"
    },
    {
      title: "Client Success Story: TechVision",
      description: "How TechVision achieved 93% leadership clarity improvement in just 6 weeks.",
      thumbnail: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=450&fit=crop&q=80",
      duration: "6:15"
    },
    {
      title: "Building Sustainable Leadership",
      description: "Learn the key principles behind creating leadership systems that endure.",
      thumbnail: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&h=450&fit=crop&q=80",
      duration: "8:47"
    }
  ];
  const nextVideo = () => {
    setCurrentVideo((prev) => (prev + 1) % videos.length);
    setIsPlaying(false);
  };
  const prevVideo = () => {
    setCurrentVideo((prev) => (prev - 1 + videos.length) % videos.length);
    setIsPlaying(false);
  };
  return /* @__PURE__ */ jsxs("section", { className: "py-24 px-6 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden", children: [
    /* @__PURE__ */ jsxs("div", { className: "absolute inset-0 pointer-events-none", children: [
      /* @__PURE__ */ jsx("div", { className: "absolute top-20 left-20 w-72 h-72 bg-[#D4AF37]/5 rounded-full blur-3xl" }),
      /* @__PURE__ */ jsx("div", { className: "absolute bottom-20 right-20 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto relative z-10", children: [
      /* @__PURE__ */ jsxs("div", { className: "text-center mb-16", children: [
        /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2 px-4 py-2 bg-[#132C4A]/5 rounded-full mb-6", children: [
          /* @__PURE__ */ jsx(Play, { className: "w-4 h-4 text-[#132C4A]" }),
          /* @__PURE__ */ jsx("span", { className: "text-sm font-bold text-[#132C4A] uppercase tracking-wider", children: "Video Showcase" })
        ] }),
        /* @__PURE__ */ jsxs("h2", { className: "text-4xl md:text-5xl font-serif font-bold text-[#132C4A] mb-6", children: [
          "See the ",
          /* @__PURE__ */ jsx("span", { className: "text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-amber-500", children: "Transformation" })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "text-gray-600 text-lg max-w-2xl mx-auto", children: "Watch how organizations are revolutionizing their leadership with the LeadOctave approach." })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col lg:flex-row gap-8", children: [
        /* @__PURE__ */ jsx("div", { className: "lg:w-2/3", children: /* @__PURE__ */ jsxs("div", { className: "relative aspect-video rounded-3xl overflow-hidden shadow-2xl group", children: [
          /* @__PURE__ */ jsx(
            "img",
            {
              src: videos[currentVideo].thumbnail,
              alt: videos[currentVideo].title,
              className: "w-full h-full object-cover"
            }
          ),
          /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" }),
          /* @__PURE__ */ jsx(
            "button",
            {
              onClick: () => setIsPlaying(!isPlaying),
              className: "absolute inset-0 flex items-center justify-center group",
              children: /* @__PURE__ */ jsx("div", { className: `w-20 h-20 bg-white/90 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 group-hover:scale-110 group-hover:bg-[#D4AF37] ${isPlaying ? "opacity-0" : "opacity-100"}`, children: /* @__PURE__ */ jsx(Play, { className: "w-8 h-8 text-[#132C4A] ml-1 group-hover:text-white transition-colors", fill: "currentColor" }) })
            }
          ),
          /* @__PURE__ */ jsxs("div", { className: "absolute bottom-0 left-0 right-0 p-8", children: [
            /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-2 px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm mb-4", children: [
              /* @__PURE__ */ jsx(Play, { className: "w-3 h-3", fill: "white" }),
              videos[currentVideo].duration
            ] }),
            /* @__PURE__ */ jsx("h3", { className: "text-2xl font-bold text-white mb-2", children: videos[currentVideo].title }),
            /* @__PURE__ */ jsx("p", { className: "text-gray-300", children: videos[currentVideo].description })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "absolute bottom-8 right-8 flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity", children: [
            /* @__PURE__ */ jsx(
              "button",
              {
                onClick: () => setIsMuted(!isMuted),
                className: "w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors",
                children: isMuted ? /* @__PURE__ */ jsx(VolumeX, { className: "w-5 h-5" }) : /* @__PURE__ */ jsx(Volume2, { className: "w-5 h-5" })
              }
            ),
            /* @__PURE__ */ jsx("button", { className: "w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors", children: /* @__PURE__ */ jsx(Maximize, { className: "w-5 h-5" }) })
          ] }),
          /* @__PURE__ */ jsx(
            "button",
            {
              onClick: prevVideo,
              className: "absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all opacity-0 group-hover:opacity-100",
              children: /* @__PURE__ */ jsx(ChevronLeft, { className: "w-6 h-6" })
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              onClick: nextVideo,
              className: "absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all opacity-0 group-hover:opacity-100",
              children: /* @__PURE__ */ jsx(ChevronRight, { className: "w-6 h-6" })
            }
          )
        ] }) }),
        /* @__PURE__ */ jsxs("div", { className: "lg:w-1/3 space-y-4", children: [
          videos.map((video, index) => /* @__PURE__ */ jsxs(
            "button",
            {
              onClick: () => {
                setCurrentVideo(index);
                setIsPlaying(false);
              },
              className: `w-full flex gap-4 p-4 rounded-2xl transition-all duration-300 text-left ${currentVideo === index ? "bg-gradient-to-r from-[#132C4A] to-[#1a3a5c] shadow-xl" : "bg-white hover:bg-gray-50 border border-gray-100"}`,
              children: [
                /* @__PURE__ */ jsxs("div", { className: "relative w-24 h-16 flex-shrink-0 rounded-lg overflow-hidden", children: [
                  /* @__PURE__ */ jsx(
                    "img",
                    {
                      src: video.thumbnail,
                      alt: video.title,
                      className: "w-full h-full object-cover"
                    }
                  ),
                  /* @__PURE__ */ jsx("div", { className: `absolute inset-0 flex items-center justify-center ${currentVideo === index ? "bg-[#D4AF37]/80" : "bg-black/40"}`, children: /* @__PURE__ */ jsx(Play, { className: "w-4 h-4 text-white", fill: "white" }) })
                ] }),
                /* @__PURE__ */ jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsx("h4", { className: `font-bold text-sm mb-1 truncate ${currentVideo === index ? "text-white" : "text-[#132C4A]"}`, children: video.title }),
                  /* @__PURE__ */ jsx("p", { className: `text-xs ${currentVideo === index ? "text-gray-300" : "text-gray-500"}`, children: video.duration })
                ] })
              ]
            },
            index
          )),
          /* @__PURE__ */ jsx(
            "a",
            {
              href: "#videos",
              className: "block text-center py-4 text-[#D4AF37] font-bold hover:underline",
              children: "View All Videos →"
            }
          )
        ] })
      ] })
    ] })
  ] });
}

function FounderTeaser() {
  return /* @__PURE__ */ jsxs("div", { className: "w-full bg-gradient-to-b from-white to-gray-50 py-32 px-6 md:px-16 overflow-hidden relative", children: [
    /* @__PURE__ */ jsx("div", { className: "absolute top-0 left-1/2 w-[800px] h-[800px] bg-[#D4AF37]/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" }),
    /* @__PURE__ */ jsx("div", { className: "max-w-7xl mx-auto relative z-10", children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col lg:flex-row items-center gap-16 lg:gap-24", children: [
      /* @__PURE__ */ jsxs("div", { className: "w-full lg:w-1/2 relative", children: [
        /* @__PURE__ */ jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsx("div", { className: "aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl shadow-gray-300/50", children: /* @__PURE__ */ jsx(
            "img",
            {
              src: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=800&h=1000&fit=crop&q=80",
              alt: "Joshua Tolofari",
              className: "w-full h-full object-cover transition-transform duration-700 hover:scale-105",
              loading: "lazy"
            }
          ) }),
          /* @__PURE__ */ jsx("div", { className: "absolute -inset-4 border-2 border-[#D4AF37]/20 rounded-3xl -z-10" }),
          /* @__PURE__ */ jsx("div", { className: "absolute -inset-8 border border-[#132C4A]/10 rounded-3xl -z-20" })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-[#D4AF37] to-amber-500 rounded-2xl flex items-center justify-center shadow-xl rotate-12", children: /* @__PURE__ */ jsx(Quote, { className: "w-10 h-10 text-white" }) }),
        /* @__PURE__ */ jsxs("div", { className: "absolute -bottom-6 -left-6 bg-white rounded-2xl p-6 shadow-xl border border-gray-100", children: [
          /* @__PURE__ */ jsx("p", { className: "text-3xl font-bold text-[#132C4A]", children: "15+" }),
          /* @__PURE__ */ jsx("p", { className: "text-gray-500 text-sm", children: "Years Experience" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "w-full lg:w-1/2", children: [
        /* @__PURE__ */ jsx("div", { className: "inline-flex items-center gap-2 px-4 py-2 bg-[#132C4A]/5 rounded-full mb-6", children: /* @__PURE__ */ jsx("span", { className: "text-sm font-bold text-[#D4AF37] uppercase tracking-wider", children: "The Founder" }) }),
        /* @__PURE__ */ jsxs("h2", { className: "text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#132C4A] mb-8", children: [
          "Meet ",
          /* @__PURE__ */ jsx("span", { className: "text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-amber-500", children: "Joshua Tolofari" })
        ] }),
        /* @__PURE__ */ jsxs("blockquote", { className: "relative text-2xl md:text-3xl font-serif italic text-gray-700 leading-relaxed mb-8 pl-8 border-l-4 border-[#D4AF37]", children: [
          /* @__PURE__ */ jsx("span", { className: "absolute -left-2 -top-4 text-6xl text-[#D4AF37]/20 font-serif", children: '"' }),
          "I help leaders move from chaos to cadence through structures of trust, clarity, and sustainable execution."
        ] }),
        /* @__PURE__ */ jsx("p", { className: "text-gray-600 text-lg mb-10 leading-relaxed", children: "With over 15 years of experience in organizational development and strategic leadership, Joshua has helped countless executives and teams find their rhythm and achieve sustainable growth. His approach combines proven frameworks with personalized strategies." }),
        /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap gap-4", children: [
          /* @__PURE__ */ jsxs(
            "a",
            {
              href: "/founder",
              className: "group inline-flex items-center gap-3 bg-gradient-to-r from-[#132C4A] to-[#1a3a5c] text-white px-8 py-4 rounded-xl font-bold transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105",
              children: [
                "Learn More About Joshua",
                /* @__PURE__ */ jsx(ArrowRight, { className: "w-5 h-5 group-hover:translate-x-1 transition-transform" })
              ]
            }
          ),
          /* @__PURE__ */ jsx(
            "a",
            {
              href: "/contact",
              className: "inline-flex items-center gap-3 bg-white border-2 border-[#132C4A] text-[#132C4A] px-8 py-4 rounded-xl font-bold hover:bg-[#132C4A] hover:text-white transition-all duration-300",
              children: "Book a Conversation"
            }
          )
        ] })
      ] })
    ] }) })
  ] });
}

function MultiViewTestimonialSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const testimonials = [
    {
      quote: "The Octave Model™ transformed our leadership rhythm in just 6 weeks. We now operate with unprecedented clarity and our teams are finally aligned.",
      author: "Sarah Chen",
      role: "CEO",
      company: "TechVision Inc",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&q=80",
      rating: 5,
      result: "93% Clarity Improvement"
    },
    {
      quote: "Teams finally operate in alignment; execution is faster and clearer. Joshua's framework created a fundamental shift in how we lead.",
      author: "Marcus Williams",
      role: "COO",
      company: "GlobalScale Partners",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&q=80",
      rating: 5,
      result: "2.5x Faster Execution"
    },
    {
      quote: "We went from constant firefighting to predictable, sustainable leadership. The systems we built with LeadOctave will outlast all of us.",
      author: "Jennifer Park",
      role: "VP of Operations",
      company: "Horizon Enterprises",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&q=80",
      rating: 5,
      result: "70% Reduction in Conflicts"
    },
    {
      quote: "Joshua doesn't just consult—he builds. The frameworks he created for our team are now core to how we operate every single day.",
      author: "David Rodriguez",
      role: "Founder & CEO",
      company: "Apex Innovations",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&q=80",
      rating: 5,
      result: "Culture Transformed"
    },
    {
      quote: "The best investment we made this year was working with LeadOctave. Our leadership team is now operating on an entirely different level.",
      author: "Amanda Foster",
      role: "Chief People Officer",
      company: "Summit Group",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop&q=80",
      rating: 5,
      result: "Employee Satisfaction +45%"
    }
  ];
  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6e3);
    return () => clearInterval(timer);
  }, [isAutoPlaying, testimonials.length]);
  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    setIsAutoPlaying(false);
  };
  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setIsAutoPlaying(false);
  };
  const goToSlide = (index) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
  };
  return /* @__PURE__ */ jsxs("section", { className: "py-24 px-6 bg-white relative overflow-hidden", children: [
    /* @__PURE__ */ jsxs("div", { className: "absolute inset-0 pointer-events-none", children: [
      /* @__PURE__ */ jsx("div", { className: "absolute top-20 right-20 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl" }),
      /* @__PURE__ */ jsx("div", { className: "absolute bottom-20 left-20 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto relative z-10", children: [
      /* @__PURE__ */ jsxs("div", { className: "text-center mb-16", children: [
        /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2 px-4 py-2 bg-[#D4AF37]/10 rounded-full mb-6", children: [
          /* @__PURE__ */ jsx(Quote, { className: "w-4 h-4 text-[#D4AF37]" }),
          /* @__PURE__ */ jsx("span", { className: "text-sm font-bold text-[#D4AF37] uppercase tracking-wider", children: "Testimonials" })
        ] }),
        /* @__PURE__ */ jsxs("h2", { className: "text-4xl md:text-5xl font-serif font-bold text-[#132C4A] mb-6", children: [
          "What Leaders ",
          /* @__PURE__ */ jsx("span", { className: "text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-amber-500", children: "Say" })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "text-gray-600 text-lg max-w-2xl mx-auto", children: "Real results from real leaders who have transformed their organizations with LeadOctave." })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "relative max-w-4xl mx-auto", children: [
        /* @__PURE__ */ jsxs("div", { className: "bg-gradient-to-br from-[#132C4A] to-[#1a3a5c] rounded-3xl p-10 md:p-14 shadow-2xl relative overflow-hidden", children: [
          /* @__PURE__ */ jsx(Quote, { className: "absolute top-8 right-8 w-24 h-24 text-white/5" }),
          /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2 px-4 py-2 bg-[#D4AF37] rounded-full mb-8", children: [
            /* @__PURE__ */ jsx(Star, { className: "w-4 h-4 text-white", fill: "white" }),
            /* @__PURE__ */ jsx("span", { className: "text-sm font-bold text-white", children: testimonials[currentIndex].result })
          ] }),
          /* @__PURE__ */ jsxs("blockquote", { className: "text-2xl md:text-3xl text-white font-serif leading-relaxed mb-10", children: [
            '"',
            testimonials[currentIndex].quote,
            '"'
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-6", children: [
            /* @__PURE__ */ jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsx(
                "img",
                {
                  src: testimonials[currentIndex].image,
                  alt: testimonials[currentIndex].author,
                  className: "w-16 h-16 rounded-full object-cover border-2 border-[#D4AF37]"
                }
              ),
              /* @__PURE__ */ jsx("div", { className: "absolute -bottom-1 -right-1 w-6 h-6 bg-[#D4AF37] rounded-full flex items-center justify-center", children: /* @__PURE__ */ jsx(Star, { className: "w-3 h-3 text-white", fill: "white" }) })
            ] }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("p", { className: "text-white font-bold text-lg", children: testimonials[currentIndex].author }),
              /* @__PURE__ */ jsxs("p", { className: "text-gray-400", children: [
                testimonials[currentIndex].role,
                ", ",
                testimonials[currentIndex].company
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "absolute bottom-10 right-10 flex gap-1", children: [1, 2, 3, 4, 5].map((star) => /* @__PURE__ */ jsx(
            Star,
            {
              className: "w-5 h-5 text-[#D4AF37]",
              fill: "#D4AF37"
            },
            star
          )) })
        ] }),
        /* @__PURE__ */ jsx(
          "button",
          {
            onClick: prevSlide,
            className: "absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-14 h-14 bg-white rounded-full shadow-xl flex items-center justify-center text-[#132C4A] hover:bg-[#D4AF37] hover:text-white transition-all duration-300 hover:scale-110",
            children: /* @__PURE__ */ jsx(ChevronLeft, { className: "w-6 h-6" })
          }
        ),
        /* @__PURE__ */ jsx(
          "button",
          {
            onClick: nextSlide,
            className: "absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-14 h-14 bg-white rounded-full shadow-xl flex items-center justify-center text-[#132C4A] hover:bg-[#D4AF37] hover:text-white transition-all duration-300 hover:scale-110",
            children: /* @__PURE__ */ jsx(ChevronRight, { className: "w-6 h-6" })
          }
        )
      ] }),
      /* @__PURE__ */ jsx("div", { className: "flex justify-center gap-4 mt-12", children: testimonials.map((testimonial, index) => /* @__PURE__ */ jsxs(
        "button",
        {
          onClick: () => goToSlide(index),
          className: `relative transition-all duration-300 ${currentIndex === index ? "scale-110" : "opacity-50 hover:opacity-100"}`,
          children: [
            /* @__PURE__ */ jsx(
              "img",
              {
                src: testimonial.image,
                alt: testimonial.author,
                className: `w-12 h-12 rounded-full object-cover border-2 transition-colors ${currentIndex === index ? "border-[#D4AF37]" : "border-gray-200"}`
              }
            ),
            currentIndex === index && /* @__PURE__ */ jsx("div", { className: "absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#D4AF37] rounded-full" })
          ]
        },
        index
      )) }),
      /* @__PURE__ */ jsx("div", { className: "flex justify-center gap-2 mt-8", children: testimonials.map((_, index) => /* @__PURE__ */ jsx(
        "button",
        {
          onClick: () => goToSlide(index),
          className: "h-1 rounded-full transition-all duration-300 overflow-hidden bg-gray-200",
          style: { width: currentIndex === index ? "48px" : "16px" },
          children: /* @__PURE__ */ jsx(
            "div",
            {
              className: `h-full bg-[#D4AF37] transition-all duration-300 ${currentIndex === index ? "w-full" : "w-0"}`,
              style: {
                animation: currentIndex === index && isAutoPlaying ? "progress 6s linear" : "none"
              }
            }
          )
        },
        index
      )) }),
      /* @__PURE__ */ jsx("div", { className: "flex justify-center mt-6", children: /* @__PURE__ */ jsxs(
        "button",
        {
          onClick: () => setIsAutoPlaying(!isAutoPlaying),
          className: `flex items-center gap-2 px-4 py-2 rounded-full text-sm transition-colors ${isAutoPlaying ? "bg-[#D4AF37]/10 text-[#D4AF37]" : "bg-gray-100 text-gray-500"}`,
          children: [
            /* @__PURE__ */ jsx(Play, { className: `w-4 h-4 ${isAutoPlaying ? "animate-pulse" : ""}`, fill: isAutoPlaying ? "currentColor" : "none" }),
            isAutoPlaying ? "Auto-playing" : "Paused"
          ]
        }
      ) })
    ] }),
    /* @__PURE__ */ jsx("style", { jsx: true, children: `
        @keyframes progress {
          from { width: 0; }
          to { width: 100%; }
        }
      ` })
  ] });
}

function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);
  const faqs = [
    {
      question: "What is the Octave Model™?",
      answer: "The Octave Model™ is our proprietary framework built on 8 pillars of leadership excellence: Identity, Clarity, Trust, Rhythm, Alignment, Communication, Accountability, and Sustainability. Each pillar addresses a critical dimension of organizational clarity and performance."
    },
    {
      question: "How long does a typical engagement last?",
      answer: "Engagements vary based on your needs. A Leadership System Pilot typically runs 6-8 weeks, while comprehensive organizational transformations may extend 6-12 months. We design every engagement to create lasting, sustainable change."
    },
    {
      question: "Do you work with organizations of all sizes?",
      answer: "Yes! The Octave Model™ is designed to scale. We work with startups, mid-sized companies, and enterprise organizations alike. The frameworks adapt to your organization's unique context and needs."
    },
    {
      question: "What makes LeadOctave different from other consultants?",
      answer: "We focus on building systems, not dependencies. Our goal is to create frameworks that your organization can sustain long after our engagement ends. We don't just solve problems—we build the capacity for your leaders to solve future problems themselves."
    },
    {
      question: "How do I know which service is right for us?",
      answer: "We recommend starting with the Octave Diagnostic—a free assessment that identifies which of the 8 pillars need the most attention. This provides a clear roadmap and helps us recommend the most impactful starting point for your organization."
    },
    {
      question: "Can you work with remote or distributed teams?",
      answer: "Absolutely. We've designed our frameworks to work effectively with both in-person and distributed teams. Many of our most successful implementations have been with fully remote organizations spanning multiple time zones."
    }
  ];
  return /* @__PURE__ */ jsxs("section", { className: "py-24 px-6 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden", children: [
    /* @__PURE__ */ jsxs("div", { className: "absolute inset-0 pointer-events-none", children: [
      /* @__PURE__ */ jsx("div", { className: "absolute top-20 right-20 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl" }),
      /* @__PURE__ */ jsx("div", { className: "absolute bottom-20 left-20 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "max-w-4xl mx-auto relative z-10", children: [
      /* @__PURE__ */ jsxs("div", { className: "text-center mb-16", children: [
        /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2 px-4 py-2 bg-[#D4AF37]/10 rounded-full mb-6", children: [
          /* @__PURE__ */ jsx(HelpCircle, { className: "w-4 h-4 text-[#D4AF37]" }),
          /* @__PURE__ */ jsx("span", { className: "text-sm font-bold text-[#D4AF37] uppercase tracking-wider", children: "FAQ" })
        ] }),
        /* @__PURE__ */ jsxs("h2", { className: "text-4xl md:text-5xl font-serif font-bold text-[#132C4A] mb-6", children: [
          "Frequently Asked ",
          /* @__PURE__ */ jsx("span", { className: "text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-amber-500", children: "Questions" })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "text-gray-600 text-lg max-w-2xl mx-auto", children: "Everything you need to know about LeadOctave and our approach to leadership transformation." })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "space-y-4", children: faqs.map((faq, index) => /* @__PURE__ */ jsxs(
        "div",
        {
          className: `bg-white rounded-2xl shadow-sm border transition-all duration-300 overflow-hidden ${openIndex === index ? "border-[#D4AF37] shadow-lg shadow-[#D4AF37]/10" : "border-gray-100 hover:border-gray-200"}`,
          children: [
            /* @__PURE__ */ jsxs(
              "button",
              {
                onClick: () => setOpenIndex(openIndex === index ? -1 : index),
                className: "w-full flex items-center justify-between p-6 text-left",
                children: [
                  /* @__PURE__ */ jsx("span", { className: `text-lg font-bold transition-colors ${openIndex === index ? "text-[#D4AF37]" : "text-[#132C4A]"}`, children: faq.question }),
                  /* @__PURE__ */ jsx("div", { className: `w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${openIndex === index ? "bg-[#D4AF37] rotate-180" : "bg-gray-100"}`, children: /* @__PURE__ */ jsx(ChevronDown, { className: `w-5 h-5 transition-colors ${openIndex === index ? "text-white" : "text-gray-500"}` }) })
                ]
              }
            ),
            /* @__PURE__ */ jsx("div", { className: `transition-all duration-300 ease-in-out ${openIndex === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`, children: /* @__PURE__ */ jsx("div", { className: "px-6 pb-6", children: /* @__PURE__ */ jsx("p", { className: "text-gray-600 leading-relaxed", children: faq.answer }) }) })
          ]
        },
        index
      )) }),
      /* @__PURE__ */ jsxs("div", { className: "text-center mt-12 p-8 bg-gradient-to-r from-[#132C4A] to-[#1a3a5c] rounded-3xl", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-center gap-2 mb-4", children: [
          /* @__PURE__ */ jsx(Sparkles, { className: "w-5 h-5 text-[#D4AF37]" }),
          /* @__PURE__ */ jsx("span", { className: "text-white font-medium", children: "Still have questions?" })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "text-gray-300 mb-6", children: "We're here to help. Get in touch with our team." }),
        /* @__PURE__ */ jsx(
          "a",
          {
            href: "/contact",
            className: "inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#D4AF37] to-[#c9a430] text-white font-bold rounded-xl transition-all duration-300 hover:scale-105 shadow-lg",
            children: "Contact Us"
          }
        )
      ] })
    ] })
  ] });
}

function ClosingCTA() {
  return /* @__PURE__ */ jsxs("div", { className: "w-full relative overflow-hidden", children: [
    /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-br from-[#D4AF37] via-[#c9a430] to-[#b8962e]" }),
    /* @__PURE__ */ jsx("div", { className: "absolute inset-0 opacity-20", children: /* @__PURE__ */ jsx("div", { className: "absolute inset-0", style: {
      backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 1px)`,
      backgroundSize: "40px 40px"
    } }) }),
    /* @__PURE__ */ jsx("div", { className: "absolute inset-0 overflow-hidden pointer-events-none", children: [1, 2, 3, 4, 5, 6].map((i) => /* @__PURE__ */ jsx(
      "div",
      {
        className: "absolute w-[200%] h-[2px] bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse",
        style: {
          top: `${10 + i * 14}%`,
          left: "-50%",
          transform: `rotate(${ -8 + i * 3}deg)`,
          animationDelay: `${i * 0.3}s`
        }
      },
      i
    )) }),
    /* @__PURE__ */ jsx("div", { className: "absolute top-10 left-10 w-40 h-40 bg-white/10 rounded-full blur-2xl animate-float" }),
    /* @__PURE__ */ jsx("div", { className: "absolute bottom-10 right-10 w-60 h-60 bg-white/10 rounded-full blur-3xl animate-float", style: { animationDelay: "2s" } }),
    /* @__PURE__ */ jsx("div", { className: "absolute top-1/2 left-1/4 w-32 h-32 bg-[#132C4A]/10 rounded-full blur-2xl animate-float", style: { animationDelay: "4s" } }),
    /* @__PURE__ */ jsx("div", { className: "relative z-10 py-32 md:py-40 px-6", children: /* @__PURE__ */ jsxs("div", { className: "max-w-5xl mx-auto text-center", children: [
      /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2 px-5 py-2.5 bg-white/20 backdrop-blur-sm rounded-full border border-white/30 mb-10", children: [
        /* @__PURE__ */ jsx(Sparkles, { className: "w-4 h-4 text-white" }),
        /* @__PURE__ */ jsx("span", { className: "text-sm text-white font-bold uppercase tracking-wider", children: "Take the Next Step" })
      ] }),
      /* @__PURE__ */ jsxs("h2", { className: "text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-10 leading-tight drop-shadow-lg", children: [
        "Your Leadership ",
        /* @__PURE__ */ jsx("br", {}),
        /* @__PURE__ */ jsx("span", { className: "text-[#132C4A]", children: "Deserves a System" })
      ] }),
      /* @__PURE__ */ jsx("p", { className: "text-xl text-white/90 mb-14 max-w-2xl mx-auto leading-relaxed", children: "Stop navigating leadership challenges without a compass. Get the clarity, structure, and sustainable practices your organization needs." }),
      /* @__PURE__ */ jsxs(
        "a",
        {
          href: "/contact",
          className: "group inline-flex items-center gap-4 bg-white text-[#132C4A] px-14 py-6 rounded-2xl font-bold text-xl transition-all duration-300 shadow-2xl hover:shadow-white/25 transform hover:-translate-y-1 hover:scale-105 relative overflow-hidden",
          children: [
            /* @__PURE__ */ jsx("span", { className: "relative z-10", children: "Begin Your Clarity Path" }),
            /* @__PURE__ */ jsx(ArrowRight, { className: "w-6 h-6 relative z-10 group-hover:translate-x-2 transition-transform" }),
            /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-[#132C4A] to-[#1a3a5c] opacity-0 group-hover:opacity-100 transition-opacity duration-300" }),
            /* @__PURE__ */ jsxs("span", { className: "absolute inset-0 z-20 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 text-white font-bold transition-opacity duration-300", children: [
              "Begin Your Clarity Path",
              /* @__PURE__ */ jsx(ArrowRight, { className: "w-6 h-6 group-hover:translate-x-2 transition-transform" })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxs("div", { className: "mt-16 flex items-center justify-center gap-6 opacity-80", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsx("div", { className: "w-3 h-3 bg-white rounded-full animate-pulse" }),
          /* @__PURE__ */ jsx("span", { className: "text-white/90 text-sm", children: "Free Consultation" })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "w-1 h-1 bg-white/50 rounded-full" }),
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsx("div", { className: "w-3 h-3 bg-white rounded-full animate-pulse", style: { animationDelay: "0.5s" } }),
          /* @__PURE__ */ jsx("span", { className: "text-white/90 text-sm", children: "Personalized Approach" })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "w-1 h-1 bg-white/50 rounded-full" }),
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsx("div", { className: "w-3 h-3 bg-white rounded-full animate-pulse", style: { animationDelay: "1s" } }),
          /* @__PURE__ */ jsx("span", { className: "text-white/90 text-sm", children: "Proven Results" })
        ] })
      ] })
    ] }) })
  ] });
}

const $$Index = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`<html lang="en" data-astro-cid-j7pv25f6> <head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>LeadOctave - Build Leadership That Lasts Beyond You</title><meta name="description" content="Leadership systems that transform organizations from chaos to cadence. Build frameworks that scale and endure with the Octave Model™."><meta name="keywords" content="leadership, executive coaching, team alignment, organizational culture, leadership training, octave model, Joshua Tolofari"><link rel="icon" type="image/png" href="/image/leadoctave-logo.png"><!-- Open Graph --><meta property="og:title" content="LeadOctave - Build Leadership That Lasts Beyond You"><meta property="og:description" content="Leadership systems that transform organizations from chaos to cadence."><meta property="og:type" content="website"><meta property="og:image" content="/image/leadoctave-logo.png"><meta property="og:url" content="https://leadoctave.com"><!-- Twitter Card --><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="LeadOctave - Build Leadership That Lasts"><meta name="twitter:description" content="Leadership systems that transform organizations from chaos to cadence."><!-- Preconnect for fonts --><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><!-- Smooth scrolling -->${renderHead()}</head> <body class="antialiased" data-astro-cid-j7pv25f6> <!-- Announcement Bar - Rotating announcements --> ${renderComponent($$result, "AnnouncementBar", AnnouncementBar, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Administrator/Documents/github/Leaddoctave1/src/components/AnnouncementBar.jsx", "client:component-export": "default", "data-astro-cid-j7pv25f6": true })} <!-- Floating Elements (Progress bar, scroll to top, quick actions) --> ${renderComponent($$result, "FloatingElements", FloatingElements, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Administrator/Documents/github/Leaddoctave1/src/components/FloatingElements.jsx", "client:component-export": "default", "data-astro-cid-j7pv25f6": true })} <!-- Hero with Navigation --> ${renderComponent($$result, "HeroNavBar", HeroNavBar, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Administrator/Documents/github/Leaddoctave1/src/components/HeroNavBar.jsx", "client:component-export": "default", "data-astro-cid-j7pv25f6": true })} <!-- Scrolling Keywords Marquee --> ${renderComponent($$result, "MarqueeBanner", MarqueeBanner, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Administrator/Documents/github/Leaddoctave1/src/components/MarqueeBanner.jsx", "client:component-export": "default", "data-astro-cid-j7pv25f6": true })} <!-- Trusted By Logos with Stats --> ${renderComponent($$result, "ClientLogos", ClientLogos, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Administrator/Documents/github/Leaddoctave1/src/components/ClientLogos.jsx", "client:component-export": "default", "data-astro-cid-j7pv25f6": true })} <!-- 3 Pillars: Trust, Systems, Sustainability --> ${renderComponent($$result, "PillarsSection", PillarsSection, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Administrator/Documents/github/Leaddoctave1/src/components/PillarsSection.jsx", "client:component-export": "default", "data-astro-cid-j7pv25f6": true })} <!-- Why LeadOctave - 6 Feature Cards --> ${renderComponent($$result, "FeaturesSection", FeaturesSection, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Administrator/Documents/github/Leaddoctave1/src/components/FeaturesSection.jsx", "client:component-export": "default", "data-astro-cid-j7pv25f6": true })} <!-- The Promise Section --> ${renderComponent($$result, "PromiseSection", PromiseSection, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Administrator/Documents/github/Leaddoctave1/src/components/PromiseSection.jsx", "client:component-export": "default", "data-astro-cid-j7pv25f6": true })} <!-- Video Showcase with Playlist --> ${renderComponent($$result, "VideoShowcase", VideoShowcase, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Administrator/Documents/github/Leaddoctave1/src/components/VideoShowcase.jsx", "client:component-export": "default", "data-astro-cid-j7pv25f6": true })} <!-- 4 Services Grid --> ${renderComponent($$result, "ServicesGrid", ServicesGrid, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Administrator/Documents/github/Leaddoctave1/src/components/ServicesGrid.jsx", "client:component-export": "default", "data-astro-cid-j7pv25f6": true })} <!-- Animated Stats Counter --> ${renderComponent($$result, "StatsCounter", StatsCounter, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Administrator/Documents/github/Leaddoctave1/src/components/StatsCounter.jsx", "client:component-export": "default", "data-astro-cid-j7pv25f6": true })} <!-- Founder Preview with Quote --> ${renderComponent($$result, "FounderTeaser", FounderTeaser, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Administrator/Documents/github/Leaddoctave1/src/components/FounderTeaser.jsx", "client:component-export": "default", "data-astro-cid-j7pv25f6": true })} <!-- Testimonials Slider with Auto-play --> ${renderComponent($$result, "MultiViewTestimonialSlider", MultiViewTestimonialSlider, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Administrator/Documents/github/Leaddoctave1/src/components/MultiViewTestimonialSlider.jsx", "client:component-export": "default", "data-astro-cid-j7pv25f6": true })} <!-- FAQ Accordion Section --> ${renderComponent($$result, "FAQSection", FAQSection, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Administrator/Documents/github/Leaddoctave1/src/components/FAQSection.jsx", "client:component-export": "default", "data-astro-cid-j7pv25f6": true })} <!-- Final CTA with Animations --> ${renderComponent($$result, "ClosingCTA", ClosingCTA, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Administrator/Documents/github/Leaddoctave1/src/components/ClosingCTA.jsx", "client:component-export": "default", "data-astro-cid-j7pv25f6": true })} <!-- Premium Footer with Newsletter --> ${renderComponent($$result, "Footer", Footer, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Administrator/Documents/github/Leaddoctave1/src/components/Footer.jsx", "client:component-export": "default", "data-astro-cid-j7pv25f6": true })} </body></html>`;
}, "C:/Users/Administrator/Documents/github/Leaddoctave1/src/pages/index.astro", void 0);

const $$file = "C:/Users/Administrator/Documents/github/Leaddoctave1/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
    __proto__: null,
    default: $$Index,
    file: $$file,
    url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
