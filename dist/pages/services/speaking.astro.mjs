import { c as createComponent, r as renderHead, a as renderComponent, b as renderTemplate } from '../../chunks/astro/server_CYVpLkyF.mjs';
import 'piccolore';
import 'html-escaper';
import { S as ServiceNav } from '../../chunks/ServiceNav_C0ZDzXO7.mjs';
import { jsxs, jsx } from 'react/jsx-runtime';
import 'react';
import { Mic, ArrowRight, Star, MessageCircle, AlertTriangle, Zap, Sparkles, Target, CheckCircle } from 'lucide-react';
import { F as FloatingElements, a as Footer } from '../../chunks/FloatingElements_CXgEmU92.mjs';
/* empty css                                    */
export { renderers } from '../../renderers.mjs';

function SpeakingStrategy() {
  const solutions = [
    {
      title: "Leadership System Design Guidance",
      desc: "Strategic insights on building scalable leadership frameworks."
    },
    {
      title: "Team Alignment Strategies",
      desc: "Practical approaches to unify teams around shared purpose."
    },
    {
      title: "Sustainable Culture Frameworks",
      desc: "Long-term strategies for culture and execution excellence."
    }
  ];
  const outcomes = [
    { title: "Insight to Action", desc: "Takeaways translated into measurable results" },
    { title: "System-Level Change", desc: "Leaders equipped to transform organizations" },
    { title: "High Performance", desc: "Teams aligned, accountable, and executing" }
  ];
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-white", children: [
    /* @__PURE__ */ jsxs("section", { className: "relative pt-32 pb-24 md:pt-40 md:pb-32 px-6 bg-gradient-to-br from-[#0a1628] via-[#132C4A] to-[#1a3a5c] overflow-hidden", children: [
      /* @__PURE__ */ jsxs("div", { className: "absolute inset-0", children: [
        /* @__PURE__ */ jsx("div", { className: "absolute top-20 right-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-float" }),
        /* @__PURE__ */ jsx("div", { className: "absolute bottom-20 left-20 w-[500px] h-[500px] bg-pink-500/10 rounded-full blur-3xl animate-float", style: { animationDelay: "2s" } }),
        /* @__PURE__ */ jsx("div", { className: "absolute inset-0 opacity-[0.03]", style: {
          backgroundImage: `linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)`,
          backgroundSize: "60px 60px"
        } }),
        [1, 2, 3, 4, 5].map((i) => /* @__PURE__ */ jsx(
          "div",
          {
            className: "absolute w-[200%] h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent",
            style: { top: `${15 + i * 15}%`, left: "-50%", transform: `rotate(${ -5 + i * 2}deg)` }
          },
          i
        ))
      ] }),
      /* @__PURE__ */ jsx("div", { className: "max-w-6xl mx-auto relative z-10", children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col lg:flex-row items-center gap-16", children: [
        /* @__PURE__ */ jsxs("div", { className: "lg:w-1/2", children: [
          /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2 px-4 py-2 bg-purple-500/20 backdrop-blur-sm rounded-full border border-purple-400/30 mb-8", children: [
            /* @__PURE__ */ jsx(Mic, { className: "w-4 h-4 text-purple-400" }),
            /* @__PURE__ */ jsx("span", { className: "text-sm text-white/90 font-semibold", children: "Speaking & Strategic Conversations" })
          ] }),
          /* @__PURE__ */ jsxs("h1", { className: "text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white leading-[1.1] mb-8", children: [
            "Spark Clarity, Courage ",
            /* @__PURE__ */ jsx("br", {}),
            /* @__PURE__ */ jsx("span", { className: "text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400", children: "& Momentum" })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "text-xl text-gray-300 mb-10 leading-relaxed", children: "Keynotes and workshops that move organizations from insight to action, creating lasting strategic change." }),
          /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap gap-4", children: [
            /* @__PURE__ */ jsxs(
              "a",
              {
                href: "#contact",
                className: "group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold rounded-xl transition-all duration-300 shadow-2xl shadow-purple-500/30 hover:shadow-purple-500/50 hover:scale-105",
                children: [
                  "Invite Joshua",
                  /* @__PURE__ */ jsx(ArrowRight, { className: "w-5 h-5 group-hover:translate-x-1 transition-transform" })
                ]
              }
            ),
            /* @__PURE__ */ jsx(
              "a",
              {
                href: "#learn",
                className: "inline-flex items-center gap-3 px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 text-white font-bold rounded-xl hover:bg-white/20 transition-all duration-300",
                children: "View Topics"
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "mt-12 flex items-center gap-6", children: [
            /* @__PURE__ */ jsx("div", { className: "flex -space-x-3", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsx("div", { className: "w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-pink-500 border-2 border-white/20" }, i)) }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("div", { className: "flex items-center gap-1 mb-1", children: [1, 2, 3, 4, 5].map((i) => /* @__PURE__ */ jsx(Star, { className: "w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" }, i)) }),
              /* @__PURE__ */ jsx("p", { className: "text-sm text-gray-400", children: "100+ keynotes delivered globally" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "lg:w-1/2 relative", children: [
          /* @__PURE__ */ jsx("div", { className: "relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10", children: /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
            /* @__PURE__ */ jsxs("div", { className: "bg-white/10 rounded-2xl p-6 text-center", children: [
              /* @__PURE__ */ jsx("p", { className: "text-4xl font-bold text-purple-400 mb-2", children: "100+" }),
              /* @__PURE__ */ jsx("p", { className: "text-sm text-gray-400", children: "Keynotes Delivered" })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "bg-white/10 rounded-2xl p-6 text-center", children: [
              /* @__PURE__ */ jsx("p", { className: "text-4xl font-bold text-pink-400 mb-2", children: "50K+" }),
              /* @__PURE__ */ jsx("p", { className: "text-sm text-gray-400", children: "Leaders Inspired" })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "bg-white/10 rounded-2xl p-6 text-center", children: [
              /* @__PURE__ */ jsx("p", { className: "text-4xl font-bold text-[#D4AF37] mb-2", children: "98%" }),
              /* @__PURE__ */ jsx("p", { className: "text-sm text-gray-400", children: "Would Recommend" })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "bg-white/10 rounded-2xl p-6 text-center", children: [
              /* @__PURE__ */ jsx("p", { className: "text-4xl font-bold text-emerald-400 mb-2", children: "4.9" }),
              /* @__PURE__ */ jsx("p", { className: "text-sm text-gray-400", children: "Speaker Rating" })
            ] })
          ] }) }),
          /* @__PURE__ */ jsx("div", { className: "absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-xl rotate-12", children: /* @__PURE__ */ jsx(MessageCircle, { className: "w-10 h-10 text-white" }) })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "py-24 px-6 bg-gray-50 relative overflow-hidden", children: [
      /* @__PURE__ */ jsx("div", { className: "absolute top-0 right-0 w-96 h-96 bg-red-500/5 rounded-full blur-3xl" }),
      /* @__PURE__ */ jsx("div", { className: "max-w-6xl mx-auto relative z-10", children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col lg:flex-row gap-16 items-center", children: [
        /* @__PURE__ */ jsxs("div", { className: "lg:w-1/2", children: [
          /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2 px-4 py-2 bg-red-100 rounded-full mb-6", children: [
            /* @__PURE__ */ jsx(AlertTriangle, { className: "w-4 h-4 text-red-500" }),
            /* @__PURE__ */ jsx("span", { className: "text-sm font-bold text-red-600 uppercase tracking-wider", children: "The Problem" })
          ] }),
          /* @__PURE__ */ jsxs("h2", { className: "text-4xl md:text-5xl font-serif font-bold text-[#132C4A] mb-6 leading-tight", children: [
            "Inspiration Without ",
            /* @__PURE__ */ jsx("span", { className: "text-red-500", children: "Execution" })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "text-lg text-gray-600 leading-relaxed mb-8", children: "Leadership events often inspire, but rarely change behavior. Organizations struggle to translate insight into execution. The energy fades, and old patterns return." }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4 text-sm text-gray-500", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsx(Mic, { className: "w-4 h-4" }),
              /* @__PURE__ */ jsx("span", { children: "90% inspiration fades" })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "w-1 h-1 bg-gray-300 rounded-full" }),
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsx(Zap, { className: "w-4 h-4" }),
              /* @__PURE__ */ jsx("span", { children: "Only 5% take action" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "lg:w-1/2", children: /* @__PURE__ */ jsxs("div", { className: "bg-white p-10 rounded-3xl shadow-2xl border border-gray-100", children: [
          /* @__PURE__ */ jsx("h3", { className: "text-lg font-bold text-[#132C4A] mb-6", children: "Common Symptoms" }),
          /* @__PURE__ */ jsx("div", { className: "space-y-5", children: [
            "Motivational talks without practical frameworks",
            "Inspiration that fades within days",
            "No clear path from insight to action",
            "Return to old habits and patterns",
            "Disconnected from organizational reality"
          ].map((item, index) => /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-4 group", children: [
            /* @__PURE__ */ jsx("div", { className: "w-6 h-6 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-red-500 transition-colors", children: /* @__PURE__ */ jsx("div", { className: "w-2 h-2 bg-red-500 rounded-full group-hover:bg-white transition-colors" }) }),
            /* @__PURE__ */ jsx("p", { className: "text-gray-600", children: item })
          ] }, index)) })
        ] }) })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "py-24 px-6 bg-white relative overflow-hidden", children: [
      /* @__PURE__ */ jsx("div", { className: "absolute bottom-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" }),
      /* @__PURE__ */ jsxs("div", { className: "max-w-6xl mx-auto relative z-10", children: [
        /* @__PURE__ */ jsxs("div", { className: "text-center mb-16", children: [
          /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2 px-4 py-2 bg-purple-100 rounded-full mb-6", children: [
            /* @__PURE__ */ jsx(Sparkles, { className: "w-4 h-4 text-purple-600" }),
            /* @__PURE__ */ jsx("span", { className: "text-sm font-bold text-purple-600 uppercase tracking-wider", children: "Our Solution" })
          ] }),
          /* @__PURE__ */ jsxs("h2", { className: "text-4xl md:text-5xl font-serif font-bold text-[#132C4A] mb-6", children: [
            "Executive Keynotes & ",
            /* @__PURE__ */ jsx("span", { className: "text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500", children: "Strategic Sessions" })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "text-lg text-gray-600 max-w-2xl mx-auto", children: "Joshua Tolofari delivers executive keynotes and strategic sessions that create lasting change and measurable results." })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "grid md:grid-cols-3 gap-8", children: solutions.map((solution, index) => /* @__PURE__ */ jsxs("div", { className: "group relative", children: [
          /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-500" }),
          /* @__PURE__ */ jsx("div", { className: "absolute inset-[2px] bg-white rounded-[calc(1.5rem-2px)] group-hover:bg-white" }),
          /* @__PURE__ */ jsxs("div", { className: "relative z-10 p-8", children: [
            /* @__PURE__ */ jsx("div", { className: "w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500", children: /* @__PURE__ */ jsxs("span", { className: "text-2xl font-bold text-white", children: [
              "0",
              index + 1
            ] }) }),
            /* @__PURE__ */ jsx("h3", { className: "text-xl font-bold text-[#132C4A] mb-3", children: solution.title }),
            /* @__PURE__ */ jsx("p", { className: "text-gray-600", children: solution.desc })
          ] })
        ] }, index)) })
      ] })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "py-24 px-6 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden", children: /* @__PURE__ */ jsxs("div", { className: "max-w-6xl mx-auto relative z-10", children: [
      /* @__PURE__ */ jsxs("div", { className: "text-center mb-16", children: [
        /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 rounded-full mb-6", children: [
          /* @__PURE__ */ jsx(Target, { className: "w-4 h-4 text-emerald-600" }),
          /* @__PURE__ */ jsx("span", { className: "text-sm font-bold text-emerald-600 uppercase tracking-wider", children: "The Outcome" })
        ] }),
        /* @__PURE__ */ jsxs("h2", { className: "text-4xl md:text-5xl font-serif font-bold text-[#132C4A] mb-6", children: [
          "What You'll ",
          /* @__PURE__ */ jsx("span", { className: "text-emerald-500", children: "Achieve" })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "grid md:grid-cols-3 gap-8", children: outcomes.map((outcome, index) => /* @__PURE__ */ jsxs("div", { className: "bg-white p-10 rounded-3xl shadow-xl border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300", children: [
        /* @__PURE__ */ jsx("div", { className: "w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center mb-6", children: /* @__PURE__ */ jsx(CheckCircle, { className: "w-8 h-8 text-emerald-500" }) }),
        /* @__PURE__ */ jsx("h3", { className: "text-xl font-bold text-[#132C4A] mb-3", children: outcome.title }),
        /* @__PURE__ */ jsx("p", { className: "text-gray-600", children: outcome.desc })
      ] }, index)) })
    ] }) }),
    /* @__PURE__ */ jsxs("section", { className: "py-32 px-6 bg-gradient-to-br from-purple-500 via-pink-500 to-rose-500 relative overflow-hidden", children: [
      /* @__PURE__ */ jsxs("div", { className: "absolute inset-0 overflow-hidden pointer-events-none", children: [
        /* @__PURE__ */ jsx("div", { className: "absolute top-10 left-10 w-40 h-40 bg-white/10 rounded-full blur-2xl animate-float" }),
        /* @__PURE__ */ jsx("div", { className: "absolute bottom-10 right-10 w-60 h-60 bg-white/10 rounded-full blur-3xl animate-float", style: { animationDelay: "2s" } }),
        [1, 2, 3, 4, 5].map((i) => /* @__PURE__ */ jsx(
          "div",
          {
            className: "absolute w-[200%] h-[2px] bg-gradient-to-r from-transparent via-white/20 to-transparent",
            style: { top: `${15 + i * 15}%`, left: "-50%", transform: `rotate(${ -5 + i * 2}deg)` }
          },
          i
        ))
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "max-w-4xl mx-auto text-center relative z-10", children: [
        /* @__PURE__ */ jsxs("h2", { className: "text-4xl md:text-6xl font-serif font-bold text-white mb-8 leading-tight", children: [
          "Ready to Spark ",
          /* @__PURE__ */ jsx("br", {}),
          "Strategic Change?"
        ] }),
        /* @__PURE__ */ jsx("p", { className: "text-xl text-white/90 mb-12 max-w-2xl mx-auto", children: "Invite Joshua to deliver a keynote that transforms how your organization thinks and acts." }),
        /* @__PURE__ */ jsxs(
          "a",
          {
            href: "#contact",
            className: "group inline-flex items-center gap-4 px-14 py-6 bg-white text-purple-600 font-bold text-xl rounded-2xl transition-all duration-300 shadow-2xl hover:shadow-white/25 transform hover:-translate-y-1 hover:scale-105",
            children: [
              "Invite Joshua to Speak",
              /* @__PURE__ */ jsx(ArrowRight, { className: "w-6 h-6 group-hover:translate-x-2 transition-transform" })
            ]
          }
        )
      ] })
    ] })
  ] });
}

const $$Speaking = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`<html lang="en"> <head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Speaking & Strategic Conversations | LeadOctave</title><meta name="description" content="Keynotes and workshops that move organizations from insight to action."><link rel="icon" type="image/png" href="/image/leadoctave-logo.png">${renderHead()}</head> <body class="antialiased"> ${renderComponent($$result, "FloatingElements", FloatingElements, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Administrator/Documents/github/Leaddoctave1/src/components/FloatingElements.jsx", "client:component-export": "default" })} ${renderComponent($$result, "ServiceNav", ServiceNav, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Administrator/Documents/github/Leaddoctave1/src/components/ServiceNav.jsx", "client:component-export": "default" })} ${renderComponent($$result, "SpeakingStrategy", SpeakingStrategy, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Administrator/Documents/github/Leaddoctave1/src/components/services/SpeakingStrategy.jsx", "client:component-export": "default" })} ${renderComponent($$result, "Footer", Footer, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Administrator/Documents/github/Leaddoctave1/src/components/Footer.jsx", "client:component-export": "default" })} </body></html>`;
}, "C:/Users/Administrator/Documents/github/Leaddoctave1/src/pages/services/speaking.astro", void 0);

const $$file = "C:/Users/Administrator/Documents/github/Leaddoctave1/src/pages/services/speaking.astro";
const $$url = "/services/speaking";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
    __proto__: null,
    default: $$Speaking,
    file: $$file,
    url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
