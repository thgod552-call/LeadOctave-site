import { jsxs, jsx, Fragment } from 'react/jsx-runtime';
import { useState, useEffect } from 'react';
import { Sparkles, ArrowRight, Linkedin, Twitter, Youtube, ArrowUpRight, Mail, Phone, MapPin, ArrowUp, X, MessageCircle, Calendar } from 'lucide-react';

function Footer() {
  const currentYear = (/* @__PURE__ */ new Date()).getFullYear();
  const footerLinks = {
    services: [
      { label: "Leadership System Design", href: "/services/system-design" },
      { label: "Team Alignment & Culture", href: "/services/team-alignment" },
      { label: "Training & Workshops", href: "/services/training" },
      { label: "Speaking & Strategy", href: "/services/speaking" }
    ],
    company: [
      { label: "About Us", href: "/about" },
      { label: "Meet the Founder", href: "/founder" },
      { label: "The Octave Model™", href: "/model" },
      { label: "Contact", href: "/contact" }
    ],
    resources: [
      { label: "Octave Diagnostic", href: "/contact" },
      { label: "Blog", href: "#blog" },
      { label: "Case Studies", href: "#cases" },
      { label: "Newsletter", href: "#newsletter" }
    ],
    legal: [
      { label: "Privacy Policy", href: "#privacy" },
      { label: "Terms of Service", href: "#terms" },
      { label: "Cookie Policy", href: "#cookies" }
    ]
  };
  return /* @__PURE__ */ jsxs("footer", { className: "bg-[#0a1628] relative overflow-hidden", children: [
    /* @__PURE__ */ jsxs("div", { className: "absolute inset-0 pointer-events-none", children: [
      /* @__PURE__ */ jsx("div", { className: "absolute top-0 right-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl" }),
      /* @__PURE__ */ jsx("div", { className: "absolute bottom-0 left-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl" })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "relative border-b border-white/10", children: /* @__PURE__ */ jsx("div", { className: "max-w-7xl mx-auto px-6 py-16", children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col lg:flex-row items-center justify-between gap-8", children: [
      /* @__PURE__ */ jsxs("div", { className: "lg:w-1/2", children: [
        /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2 px-4 py-2 bg-[#D4AF37]/10 rounded-full mb-4", children: [
          /* @__PURE__ */ jsx(Sparkles, { className: "w-4 h-4 text-[#D4AF37]" }),
          /* @__PURE__ */ jsx("span", { className: "text-sm text-[#D4AF37] font-bold uppercase tracking-wider", children: "Stay Updated" })
        ] }),
        /* @__PURE__ */ jsx("h3", { className: "text-3xl md:text-4xl font-serif font-bold text-white mb-3", children: "Join the Leadership Revolution" }),
        /* @__PURE__ */ jsx("p", { className: "text-gray-400", children: "Get weekly insights on building leadership systems that last." })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "lg:w-1/2 w-full", children: /* @__PURE__ */ jsxs("form", { className: "flex flex-col sm:flex-row gap-4", children: [
        /* @__PURE__ */ jsx(
          "input",
          {
            type: "email",
            placeholder: "Enter your email",
            className: "flex-1 px-6 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 outline-none transition-all"
          }
        ),
        /* @__PURE__ */ jsxs(
          "button",
          {
            type: "submit",
            className: "group px-8 py-4 bg-gradient-to-r from-[#D4AF37] to-[#c9a430] text-white font-bold rounded-xl transition-all duration-300 shadow-lg hover:shadow-[#D4AF37]/30 hover:scale-105 flex items-center gap-2 whitespace-nowrap",
            children: [
              "Subscribe",
              /* @__PURE__ */ jsx(ArrowRight, { className: "w-5 h-5 group-hover:translate-x-1 transition-transform" })
            ]
          }
        )
      ] }) })
    ] }) }) }),
    /* @__PURE__ */ jsx("div", { className: "relative max-w-7xl mx-auto px-6 py-16", children: /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12", children: [
      /* @__PURE__ */ jsxs("div", { className: "col-span-2 md:col-span-4 lg:col-span-1", children: [
        /* @__PURE__ */ jsx(
          "img",
          {
            src: "/image/leadoctave-logo.png",
            alt: "LeadOctave",
            className: "h-12 brightness-0 invert mb-6"
          }
        ),
        /* @__PURE__ */ jsx("p", { className: "text-gray-400 text-sm leading-relaxed mb-6", children: "Leadership systems that transform organizations from chaos to cadence." }),
        /* @__PURE__ */ jsxs("div", { className: "flex gap-4", children: [
          /* @__PURE__ */ jsx("a", { href: "#", className: "w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center text-gray-400 hover:bg-[#D4AF37] hover:text-white transition-all duration-300", children: /* @__PURE__ */ jsx(Linkedin, { className: "w-5 h-5" }) }),
          /* @__PURE__ */ jsx("a", { href: "#", className: "w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center text-gray-400 hover:bg-[#D4AF37] hover:text-white transition-all duration-300", children: /* @__PURE__ */ jsx(Twitter, { className: "w-5 h-5" }) }),
          /* @__PURE__ */ jsx("a", { href: "#", className: "w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center text-gray-400 hover:bg-[#D4AF37] hover:text-white transition-all duration-300", children: /* @__PURE__ */ jsx(Youtube, { className: "w-5 h-5" }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsxs("h4", { className: "text-white font-bold mb-6 flex items-center gap-2", children: [
          "Services",
          /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-4 h-4 text-[#D4AF37]" })
        ] }),
        /* @__PURE__ */ jsx("ul", { className: "space-y-3", children: footerLinks.services.map((link, index) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
          "a",
          {
            href: link.href,
            className: "text-gray-400 hover:text-[#D4AF37] transition-colors text-sm underline-animation",
            children: link.label
          }
        ) }, index)) })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h4", { className: "text-white font-bold mb-6", children: "Company" }),
        /* @__PURE__ */ jsx("ul", { className: "space-y-3", children: footerLinks.company.map((link, index) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
          "a",
          {
            href: link.href,
            className: "text-gray-400 hover:text-[#D4AF37] transition-colors text-sm underline-animation",
            children: link.label
          }
        ) }, index)) })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h4", { className: "text-white font-bold mb-6", children: "Resources" }),
        /* @__PURE__ */ jsx("ul", { className: "space-y-3", children: footerLinks.resources.map((link, index) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(
          "a",
          {
            href: link.href,
            className: "text-gray-400 hover:text-[#D4AF37] transition-colors text-sm underline-animation",
            children: link.label
          }
        ) }, index)) })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "col-span-2 md:col-span-1", children: [
        /* @__PURE__ */ jsx("h4", { className: "text-white font-bold mb-6", children: "Contact" }),
        /* @__PURE__ */ jsxs("ul", { className: "space-y-4", children: [
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("a", { href: "mailto:hello@leadoctave.com", className: "flex items-start gap-3 text-gray-400 hover:text-[#D4AF37] transition-colors text-sm", children: [
            /* @__PURE__ */ jsx(Mail, { className: "w-5 h-5 flex-shrink-0 mt-0.5" }),
            /* @__PURE__ */ jsx("span", { children: "hello@leadoctave.com" })
          ] }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("a", { href: "tel:+1234567890", className: "flex items-start gap-3 text-gray-400 hover:text-[#D4AF37] transition-colors text-sm", children: [
            /* @__PURE__ */ jsx(Phone, { className: "w-5 h-5 flex-shrink-0 mt-0.5" }),
            /* @__PURE__ */ jsx("span", { children: "+1 (234) 567-890" })
          ] }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-3 text-gray-400 text-sm", children: [
            /* @__PURE__ */ jsx(MapPin, { className: "w-5 h-5 flex-shrink-0 mt-0.5" }),
            /* @__PURE__ */ jsx("span", { children: "Serving organizations globally" })
          ] }) })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("div", { className: "relative border-t border-white/10", children: /* @__PURE__ */ jsx("div", { className: "max-w-7xl mx-auto px-6 py-6", children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col md:flex-row justify-between items-center gap-4", children: [
      /* @__PURE__ */ jsxs("p", { className: "text-sm text-gray-500", children: [
        "© ",
        currentYear,
        " LeadOctave. All rights reserved."
      ] }),
      /* @__PURE__ */ jsx("div", { className: "flex items-center gap-6", children: footerLinks.legal.map((link, index) => /* @__PURE__ */ jsx(
        "a",
        {
          href: link.href,
          className: "text-sm text-gray-500 hover:text-[#D4AF37] transition-colors",
          children: link.label
        },
        index
      )) }),
      /* @__PURE__ */ jsxs("p", { className: "text-sm text-gray-500 flex items-center gap-2", children: [
        "Built with ",
        /* @__PURE__ */ jsx("span", { className: "text-[#D4AF37]", children: "♥" }),
        " for leaders"
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsx("div", { className: "absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#D4AF37] via-transparent to-[#D4AF37] opacity-30" })
  ] });
}

function FloatingElements() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showQuickActions, setShowQuickActions] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const quickActions = [
    { icon: /* @__PURE__ */ jsx(Calendar, { className: "w-5 h-5" }), label: "Book a Call", href: "/contact", color: "from-blue-500 to-indigo-600" },
    { icon: /* @__PURE__ */ jsx(Phone, { className: "w-5 h-5" }), label: "Call Us", href: "tel:+1234567890", color: "from-emerald-500 to-teal-600" },
    { icon: /* @__PURE__ */ jsx(Mail, { className: "w-5 h-5" }), label: "Email", href: "mailto:hello@leadoctave.com", color: "from-purple-500 to-pink-500" }
  ];
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      "button",
      {
        onClick: scrollToTop,
        className: `fixed bottom-8 right-8 z-50 w-14 h-14 bg-gradient-to-r from-[#132C4A] to-[#1a3a5c] text-white rounded-full shadow-2xl flex items-center justify-center transition-all duration-500 hover:scale-110 hover:shadow-[#132C4A]/50 ${showScrollTop ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0 pointer-events-none"}`,
        "aria-label": "Scroll to top",
        children: /* @__PURE__ */ jsx(ArrowUp, { className: "w-6 h-6" })
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "fixed bottom-8 left-8 z-50", children: [
      /* @__PURE__ */ jsx("div", { className: `absolute bottom-20 left-0 flex flex-col gap-3 transition-all duration-300 ${showQuickActions ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"}`, children: quickActions.map((action, index) => /* @__PURE__ */ jsxs(
        "a",
        {
          href: action.href,
          className: `group flex items-center gap-3 p-3 bg-gradient-to-r ${action.color} rounded-full shadow-lg hover:scale-110 transition-all duration-300`,
          style: { transitionDelay: `${index * 50}ms` },
          children: [
            /* @__PURE__ */ jsx("span", { className: "text-white", children: action.icon }),
            /* @__PURE__ */ jsx("span", { className: "text-white text-sm font-medium pr-2 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap", children: action.label })
          ]
        },
        index
      )) }),
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: () => setShowQuickActions(!showQuickActions),
          className: `w-16 h-16 bg-gradient-to-r from-[#D4AF37] to-[#c9a430] text-white rounded-full shadow-2xl shadow-[#D4AF37]/30 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-[#D4AF37]/50 ${showQuickActions ? "rotate-45" : ""}`,
          "aria-label": "Quick actions",
          children: showQuickActions ? /* @__PURE__ */ jsx(X, { className: "w-7 h-7" }) : /* @__PURE__ */ jsx(MessageCircle, { className: "w-7 h-7" })
        }
      ),
      !showQuickActions && /* @__PURE__ */ jsx("div", { className: "absolute inset-0 rounded-full bg-[#D4AF37] animate-ping opacity-20" })
    ] }),
    /* @__PURE__ */ jsx(ProgressBar, {})
  ] });
}
function ProgressBar() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const newProgress = scrollTop / docHeight * 100;
      setProgress(newProgress);
    };
    window.addEventListener("scroll", updateProgress);
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);
  return /* @__PURE__ */ jsx("div", { className: "fixed top-0 left-0 right-0 z-[100] h-1 bg-transparent", children: /* @__PURE__ */ jsx(
    "div",
    {
      className: "h-full bg-gradient-to-r from-[#D4AF37] to-amber-400 transition-all duration-100",
      style: { width: `${progress}%` }
    }
  ) });
}

export { FloatingElements as F, Footer as a };
