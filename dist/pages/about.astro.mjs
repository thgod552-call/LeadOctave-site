import { c as createComponent, r as renderHead, a as renderComponent, b as renderTemplate } from '../chunks/astro/server_CYVpLkyF.mjs';
import 'piccolore';
import 'html-escaper';
import { S as ServiceNav } from '../chunks/ServiceNav_C0ZDzXO7.mjs';
import { jsxs, jsx } from 'react/jsx-runtime';
import 'react';
import { Globe, Sparkles, ArrowRight, Target, Heart, Shield, Settings, Leaf, Lightbulb, Quote, Award, Zap, CheckCircle, Users, TrendingUp } from 'lucide-react';
import { F as FloatingElements, a as Footer } from '../chunks/FloatingElements_CXgEmU92.mjs';
/* empty css                                 */
export { renderers } from '../renderers.mjs';

function AboutPage() {
  const impactMetrics = [
    { icon: /* @__PURE__ */ jsx(Target, { className: "w-6 h-6" }), label: "Clearer Expectations", desc: "& Accountability" },
    { icon: /* @__PURE__ */ jsx(Users, { className: "w-6 h-6" }), label: "Cohesive Teams", desc: "& Alignment" },
    { icon: /* @__PURE__ */ jsx(Zap, { className: "w-6 h-6" }), label: "Faster Execution", desc: "Predictable Results" },
    { icon: /* @__PURE__ */ jsx(TrendingUp, { className: "w-6 h-6" }), label: "Scalable Culture", desc: "Beyond Founders" }
  ];
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-white", children: [
    /* @__PURE__ */ jsxs("section", { className: "relative pt-32 pb-24 md:pt-40 md:pb-32 px-6 bg-gradient-to-br from-[#0a1628] via-[#132C4A] to-[#1a3a5c] overflow-hidden", children: [
      /* @__PURE__ */ jsxs("div", { className: "absolute inset-0", children: [
        /* @__PURE__ */ jsx("div", { className: "absolute top-20 right-20 w-96 h-96 bg-[#D4AF37]/20 rounded-full blur-3xl animate-float" }),
        /* @__PURE__ */ jsx("div", { className: "absolute bottom-20 left-20 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl animate-float", style: { animationDelay: "2s" } }),
        /* @__PURE__ */ jsx("div", { className: "absolute top-1/2 left-1/3 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl animate-float", style: { animationDelay: "4s" } }),
        [1, 2, 3, 4, 5, 6, 7, 8].map((i) => /* @__PURE__ */ jsx(
          "div",
          {
            className: "absolute w-[200%] h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent animate-pulse",
            style: {
              top: `${10 + i * 10}%`,
              left: "-50%",
              transform: `rotate(${ -8 + i * 2}deg)`,
              animationDelay: `${i * 0.3}s`
            }
          },
          i
        )),
        /* @__PURE__ */ jsx("div", { className: "absolute inset-0 opacity-[0.02]", style: {
          backgroundImage: `linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)`,
          backgroundSize: "60px 60px"
        } })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "max-w-5xl mx-auto text-center relative z-10", children: [
        /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-10 animate-fadeIn", children: [
          /* @__PURE__ */ jsx(Globe, { className: "w-4 h-4 text-[#D4AF37]" }),
          /* @__PURE__ */ jsx("span", { className: "text-sm text-white font-bold uppercase tracking-wider", children: "About LeadOctave" })
        ] }),
        /* @__PURE__ */ jsxs("h1", { className: "text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white leading-[1.05] mb-8 animate-fadeIn", style: { animationDelay: "0.2s" }, children: [
          "Leadership Is a System, ",
          /* @__PURE__ */ jsx("br", {}),
          /* @__PURE__ */ jsx("span", { className: "text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#e8c547] to-[#D4AF37] animate-shimmer bg-[length:200%_100%]", children: "Not a Gift" })
        ] }),
        /* @__PURE__ */ jsxs("p", { className: "text-xl md:text-2xl text-gray-300 mb-14 max-w-3xl mx-auto leading-relaxed animate-fadeIn", style: { animationDelay: "0.4s" }, children: [
          "At LeadOctave, we move individuals, teams, and organizations from ",
          /* @__PURE__ */ jsx("span", { className: "text-red-400 font-semibold", children: "chaos" }),
          " to ",
          /* @__PURE__ */ jsx("span", { className: "text-[#D4AF37] font-semibold", children: "cadence" }),
          " by designing leadership structures that endure."
        ] }),
        /* @__PURE__ */ jsxs(
          "a",
          {
            href: "/model",
            className: "group inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-[#D4AF37] to-[#c9a430] text-white font-bold text-lg rounded-2xl transition-all duration-300 shadow-2xl shadow-[#D4AF37]/30 hover:shadow-[#D4AF37]/50 hover:scale-105 animate-fadeIn",
            style: { animationDelay: "0.6s" },
            children: [
              /* @__PURE__ */ jsx(Sparkles, { className: "w-5 h-5" }),
              "Discover the Octave Model™",
              /* @__PURE__ */ jsx(ArrowRight, { className: "w-5 h-5 group-hover:translate-x-1 transition-transform" })
            ]
          }
        ),
        /* @__PURE__ */ jsx("div", { className: "absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce", children: /* @__PURE__ */ jsx("div", { className: "w-8 h-14 rounded-full border-2 border-white/30 flex justify-center pt-2", children: /* @__PURE__ */ jsx("div", { className: "w-1.5 h-3 bg-white/60 rounded-full animate-pulse" }) }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "py-24 px-6 bg-white relative overflow-hidden", children: [
      /* @__PURE__ */ jsx("div", { className: "absolute top-0 right-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl" }),
      /* @__PURE__ */ jsxs("div", { className: "max-w-4xl mx-auto relative z-10", children: [
        /* @__PURE__ */ jsx("div", { className: "text-center mb-12", children: /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2 px-4 py-2 bg-[#132C4A]/5 rounded-full mb-6", children: [
          /* @__PURE__ */ jsx(Target, { className: "w-4 h-4 text-[#132C4A]" }),
          /* @__PURE__ */ jsx("span", { className: "text-sm font-bold text-[#132C4A] uppercase tracking-wider", children: "Our Purpose" })
        ] }) }),
        /* @__PURE__ */ jsxs("div", { className: "bg-gradient-to-br from-gray-50 to-white rounded-3xl p-10 md:p-14 border border-gray-100 shadow-xl relative overflow-hidden", children: [
          /* @__PURE__ */ jsx("div", { className: "absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#D4AF37]/10 to-transparent rounded-bl-[100px]" }),
          /* @__PURE__ */ jsxs("p", { className: "text-xl md:text-2xl text-gray-700 leading-relaxed mb-8", children: [
            "Every organization faces complexity: ",
            /* @__PURE__ */ jsx("span", { className: "font-bold text-red-500", children: "unclear roles" }),
            ", ",
            /* @__PURE__ */ jsx("span", { className: "font-bold text-red-500", children: "misaligned teams" }),
            ", ",
            /* @__PURE__ */ jsx("span", { className: "font-bold text-red-500", children: "slow execution" }),
            ", and culture that cannot scale."
          ] }),
          /* @__PURE__ */ jsxs("p", { className: "text-xl md:text-2xl text-gray-700 leading-relaxed mb-8", children: [
            "Most leaders think the problem lies with talent—but the truth is deeper: ",
            /* @__PURE__ */ jsx("span", { className: "font-bold text-[#132C4A]", children: "leadership itself is often improvised, inconsistent, and unstructured" }),
            "."
          ] }),
          /* @__PURE__ */ jsxs("p", { className: "text-xl md:text-2xl text-gray-700 leading-relaxed", children: [
            /* @__PURE__ */ jsx("span", { className: "text-[#D4AF37] font-bold", children: "LeadOctave exists to solve this." }),
            " We engineer leadership ecosystems that are ",
            /* @__PURE__ */ jsx("span", { className: "font-bold", children: "repeatable" }),
            ", ",
            /* @__PURE__ */ jsx("span", { className: "font-bold", children: "scalable" }),
            ", and ",
            /* @__PURE__ */ jsx("span", { className: "font-bold", children: "sustainable" }),
            "—so high-performing teams and leaders thrive, no matter the challenge."
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "py-24 px-6 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden", children: /* @__PURE__ */ jsxs("div", { className: "max-w-6xl mx-auto relative z-10", children: [
      /* @__PURE__ */ jsxs("div", { className: "text-center mb-16", children: [
        /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2 px-4 py-2 bg-[#D4AF37]/10 rounded-full mb-6", children: [
          /* @__PURE__ */ jsx(Heart, { className: "w-4 h-4 text-[#D4AF37]" }),
          /* @__PURE__ */ jsx("span", { className: "text-sm font-bold text-[#D4AF37] uppercase tracking-wider", children: "Our Philosophy" })
        ] }),
        /* @__PURE__ */ jsxs("h2", { className: "text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#132C4A] mb-6", children: [
          "Trust, Systems, ",
          /* @__PURE__ */ jsx("span", { className: "text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-amber-500", children: "Sustainability" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "grid md:grid-cols-3 gap-8", children: [
        /* @__PURE__ */ jsxs("div", { className: "group relative", children: [
          /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-500" }),
          /* @__PURE__ */ jsx("div", { className: "absolute inset-[2px] bg-white rounded-[calc(1.5rem-2px)] group-hover:bg-gradient-to-br group-hover:from-white group-hover:to-blue-50" }),
          /* @__PURE__ */ jsxs("div", { className: "relative z-10 p-10 text-center", children: [
            /* @__PURE__ */ jsx("div", { className: "w-20 h-20 mx-auto bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl flex items-center justify-center text-white mb-8 shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500", children: /* @__PURE__ */ jsx(Shield, { className: "w-10 h-10" }) }),
            /* @__PURE__ */ jsx("h3", { className: "text-2xl font-bold text-[#132C4A] mb-4 font-serif", children: "Trust" }),
            /* @__PURE__ */ jsxs("p", { className: "text-gray-600 leading-relaxed", children: [
              "People follow ",
              /* @__PURE__ */ jsx("span", { className: "font-bold text-blue-600", children: "clarity, not charisma" }),
              ". We create leadership environments where credibility, integrity, and warmth guide decision-making."
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "group relative", children: [
          /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-br from-[#D4AF37] to-amber-500 rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-500" }),
          /* @__PURE__ */ jsx("div", { className: "absolute inset-[2px] bg-white rounded-[calc(1.5rem-2px)] group-hover:bg-gradient-to-br group-hover:from-white group-hover:to-amber-50" }),
          /* @__PURE__ */ jsxs("div", { className: "relative z-10 p-10 text-center", children: [
            /* @__PURE__ */ jsx("div", { className: "w-20 h-20 mx-auto bg-gradient-to-br from-[#D4AF37] to-amber-500 rounded-3xl flex items-center justify-center text-white mb-8 shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500", children: /* @__PURE__ */ jsx(Settings, { className: "w-10 h-10" }) }),
            /* @__PURE__ */ jsx("h3", { className: "text-2xl font-bold text-[#132C4A] mb-4 font-serif", children: "Systems" }),
            /* @__PURE__ */ jsxs("p", { className: "text-gray-600 leading-relaxed", children: [
              /* @__PURE__ */ jsx("span", { className: "font-bold text-[#D4AF37]", children: "Chaos is not inevitable." }),
              " We turn leadership into a structured, teachable framework that empowers teams and strengthens execution."
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "group relative", children: [
          /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-500" }),
          /* @__PURE__ */ jsx("div", { className: "absolute inset-[2px] bg-white rounded-[calc(1.5rem-2px)] group-hover:bg-gradient-to-br group-hover:from-white group-hover:to-emerald-50" }),
          /* @__PURE__ */ jsxs("div", { className: "relative z-10 p-10 text-center", children: [
            /* @__PURE__ */ jsx("div", { className: "w-20 h-20 mx-auto bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl flex items-center justify-center text-white mb-8 shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500", children: /* @__PURE__ */ jsx(Leaf, { className: "w-10 h-10" }) }),
            /* @__PURE__ */ jsx("h3", { className: "text-2xl font-bold text-[#132C4A] mb-4 font-serif", children: "Sustainability" }),
            /* @__PURE__ */ jsxs("p", { className: "text-gray-600 leading-relaxed", children: [
              "Growth is only meaningful if it ",
              /* @__PURE__ */ jsx("span", { className: "font-bold text-emerald-600", children: "survives pressure" }),
              ". We help organizations build cultures that endure beyond personalities, crises, and seasons."
            ] })
          ] })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxs("section", { className: "py-24 px-6 bg-[#132C4A] relative overflow-hidden", children: [
      /* @__PURE__ */ jsx("div", { className: "absolute inset-0 opacity-5", children: /* @__PURE__ */ jsx("div", { className: "absolute inset-0", style: {
        backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 1px)`,
        backgroundSize: "40px 40px"
      } }) }),
      /* @__PURE__ */ jsx("div", { className: "absolute top-20 right-20 w-72 h-72 bg-[#D4AF37]/20 rounded-full blur-3xl animate-float" }),
      /* @__PURE__ */ jsx("div", { className: "absolute bottom-20 left-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-float", style: { animationDelay: "2s" } }),
      /* @__PURE__ */ jsxs("div", { className: "max-w-5xl mx-auto relative z-10", children: [
        /* @__PURE__ */ jsxs("div", { className: "text-center mb-16", children: [
          /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-6", children: [
            /* @__PURE__ */ jsx(Lightbulb, { className: "w-4 h-4 text-[#D4AF37]" }),
            /* @__PURE__ */ jsx("span", { className: "text-sm font-bold text-white uppercase tracking-wider", children: "Our Origin Story" })
          ] }),
          /* @__PURE__ */ jsxs("h2", { className: "text-4xl md:text-5xl font-serif font-bold text-white", children: [
            "Where It All ",
            /* @__PURE__ */ jsx("span", { className: "text-[#D4AF37]", children: "Began" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-10 md:p-14", children: [
          /* @__PURE__ */ jsxs("p", { className: "text-xl text-gray-300 leading-relaxed mb-8", children: [
            "LeadOctave began with one observation: ",
            /* @__PURE__ */ jsx("span", { className: "text-white font-bold", children: "Where leadership is structured, culture thrives. Where leadership is improvised, chaos follows." })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "text-xl text-gray-300 leading-relaxed mb-8", children: "Joshua Tolofari saw talented teams underperform not because of people, but because the systems guiding them were weak or missing entirely. He began designing frameworks for individuals, then teams, then entire organizations." }),
          /* @__PURE__ */ jsxs("p", { className: "text-xl text-gray-300 leading-relaxed", children: [
            "Those frameworks became the ",
            /* @__PURE__ */ jsx("span", { className: "text-[#D4AF37] font-bold", children: "Octave Model™" }),
            ", a leadership system based on eight pillars that bring clarity, alignment, and sustainable performance."
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "mt-12 text-center", children: [
          /* @__PURE__ */ jsx(Quote, { className: "w-12 h-12 text-[#D4AF37]/30 mx-auto mb-4" }),
          /* @__PURE__ */ jsx("blockquote", { className: "text-2xl md:text-3xl text-white font-serif italic leading-relaxed mb-4", children: '"Leadership has rhythm. And when you find that rhythm, everything changes."' }),
          /* @__PURE__ */ jsx("p", { className: "text-[#D4AF37] font-bold text-lg", children: "— Joshua Tolofari" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "py-24 px-6 bg-white relative overflow-hidden", children: [
      /* @__PURE__ */ jsx("div", { className: "absolute bottom-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl" }),
      /* @__PURE__ */ jsxs("div", { className: "max-w-6xl mx-auto relative z-10", children: [
        /* @__PURE__ */ jsxs("div", { className: "text-center mb-16", children: [
          /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 rounded-full mb-6", children: [
            /* @__PURE__ */ jsx(Award, { className: "w-4 h-4 text-emerald-600" }),
            /* @__PURE__ */ jsx("span", { className: "text-sm font-bold text-emerald-600 uppercase tracking-wider", children: "Our Impact" })
          ] }),
          /* @__PURE__ */ jsxs("h2", { className: "text-4xl md:text-5xl font-serif font-bold text-[#132C4A] mb-6", children: [
            "Organizations That Adopt LeadOctave ",
            /* @__PURE__ */ jsx("span", { className: "text-emerald-500", children: "Experience" })
          ] })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-4 gap-6", children: impactMetrics.map((metric, index) => /* @__PURE__ */ jsxs(
          "div",
          {
            className: "group bg-gradient-to-br from-white to-gray-50 p-8 rounded-3xl border border-gray-100 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 text-center",
            children: [
              /* @__PURE__ */ jsx("div", { className: "w-16 h-16 mx-auto bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500", children: metric.icon }),
              /* @__PURE__ */ jsx("h3", { className: "text-xl font-bold text-[#132C4A] mb-1", children: metric.label }),
              /* @__PURE__ */ jsx("p", { className: "text-gray-500", children: metric.desc })
            ]
          },
          index
        )) }),
        /* @__PURE__ */ jsx("div", { className: "mt-16 bg-gradient-to-r from-[#132C4A] to-[#1a3a5c] rounded-3xl p-10 text-center", children: /* @__PURE__ */ jsxs("p", { className: "text-xl text-white leading-relaxed", children: [
          "We don't just advise leaders. We ",
          /* @__PURE__ */ jsx("span", { className: "text-[#D4AF37] font-bold", children: "design their leadership architecture" }),
          " so their vision becomes reality."
        ] }) })
      ] })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "py-24 px-6 bg-gray-50 relative overflow-hidden", children: /* @__PURE__ */ jsx("div", { className: "max-w-5xl mx-auto relative z-10", children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col lg:flex-row items-center gap-16", children: [
      /* @__PURE__ */ jsxs("div", { className: "lg:w-1/2", children: [
        /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2 px-4 py-2 bg-purple-100 rounded-full mb-6", children: [
          /* @__PURE__ */ jsx(Zap, { className: "w-4 h-4 text-purple-600" }),
          /* @__PURE__ */ jsx("span", { className: "text-sm font-bold text-purple-600 uppercase tracking-wider", children: "Why It Works" })
        ] }),
        /* @__PURE__ */ jsxs("h2", { className: "text-4xl md:text-5xl font-serif font-bold text-[#132C4A] mb-8 leading-tight", children: [
          "Infrastructure Over ",
          /* @__PURE__ */ jsx("span", { className: "text-purple-500", children: "Inspiration" })
        ] }),
        /* @__PURE__ */ jsxs("p", { className: "text-lg text-gray-600 leading-relaxed mb-6", children: [
          "Unlike traditional leadership coaches, we focus on ",
          /* @__PURE__ */ jsx("span", { className: "font-bold text-[#132C4A]", children: "infrastructure over inspiration" }),
          "."
        ] }),
        /* @__PURE__ */ jsxs("p", { className: "text-lg text-gray-600 leading-relaxed mb-8", children: [
          "Growth is not about scaling personalities—it's about ",
          /* @__PURE__ */ jsx("span", { className: "font-bold text-[#132C4A]", children: "scaling systems" }),
          ". When the system works, leaders and teams flourish naturally."
        ] }),
        /* @__PURE__ */ jsx("div", { className: "space-y-4", children: [
          "Systems that work without you in the room",
          "Frameworks your successors can inherit",
          "Culture that survives any crisis"
        ].map((item, index) => /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ jsx("div", { className: "w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center", children: /* @__PURE__ */ jsx(CheckCircle, { className: "w-5 h-5 text-purple-600" }) }),
          /* @__PURE__ */ jsx("span", { className: "text-gray-700 font-medium", children: item })
        ] }, index)) })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "lg:w-1/2", children: /* @__PURE__ */ jsx("div", { className: "relative", children: /* @__PURE__ */ jsx("div", { className: "bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl p-1", children: /* @__PURE__ */ jsxs("div", { className: "bg-white rounded-[calc(1.5rem-4px)] p-8", children: [
        /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4", children: [
            /* @__PURE__ */ jsx("div", { className: "w-3 h-3 bg-red-400 rounded-full" }),
            /* @__PURE__ */ jsx("span", { className: "text-gray-400", children: "Traditional Coaching" })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "h-4 bg-gray-200 rounded-full overflow-hidden", children: /* @__PURE__ */ jsx("div", { className: "h-full w-1/3 bg-gradient-to-r from-red-400 to-orange-400 rounded-full" }) }),
          /* @__PURE__ */ jsx("p", { className: "text-sm text-gray-500", children: "Dependent on personalities" })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "my-8 border-t border-gray-100" }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4", children: [
            /* @__PURE__ */ jsx("div", { className: "w-3 h-3 bg-[#D4AF37] rounded-full" }),
            /* @__PURE__ */ jsx("span", { className: "text-[#132C4A] font-bold", children: "LeadOctave Approach" })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "h-4 bg-gray-200 rounded-full overflow-hidden", children: /* @__PURE__ */ jsx("div", { className: "h-full w-full bg-gradient-to-r from-[#D4AF37] to-emerald-500 rounded-full" }) }),
          /* @__PURE__ */ jsx("p", { className: "text-sm text-emerald-600 font-medium", children: "Built on scalable systems" })
        ] })
      ] }) }) }) })
    ] }) }) }),
    /* @__PURE__ */ jsxs("section", { className: "py-32 px-6 bg-gradient-to-br from-[#D4AF37] via-[#c9a430] to-[#b8962e] relative overflow-hidden", children: [
      /* @__PURE__ */ jsxs("div", { className: "absolute inset-0 overflow-hidden pointer-events-none", children: [
        /* @__PURE__ */ jsx("div", { className: "absolute top-10 left-10 w-40 h-40 bg-white/10 rounded-full blur-2xl animate-float" }),
        /* @__PURE__ */ jsx("div", { className: "absolute bottom-10 right-10 w-60 h-60 bg-white/10 rounded-full blur-3xl animate-float", style: { animationDelay: "2s" } }),
        [1, 2, 3, 4, 5, 6, 7, 8].map((i) => /* @__PURE__ */ jsx(
          "div",
          {
            className: "absolute w-[200%] h-[2px] bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse",
            style: {
              top: `${10 + i * 10}%`,
              left: "-50%",
              transform: `rotate(${ -8 + i * 2}deg)`,
              animationDelay: `${i * 0.2}s`
            }
          },
          i
        ))
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "max-w-4xl mx-auto text-center relative z-10", children: [
        /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2 px-5 py-2.5 bg-white/20 backdrop-blur-sm rounded-full border border-white/30 mb-10", children: [
          /* @__PURE__ */ jsx(Sparkles, { className: "w-4 h-4 text-white" }),
          /* @__PURE__ */ jsx("span", { className: "text-sm text-white font-bold uppercase tracking-wider", children: "Take the Next Step" })
        ] }),
        /* @__PURE__ */ jsxs("h2", { className: "text-4xl md:text-6xl font-serif font-bold text-white mb-8 leading-tight", children: [
          "Ready to Move From ",
          /* @__PURE__ */ jsx("br", {}),
          "Chaos to Cadence?"
        ] }),
        /* @__PURE__ */ jsx("p", { className: "text-xl text-white/90 mb-12 max-w-2xl mx-auto leading-relaxed", children: "Discover how the Octave Model™ can transform your leadership and create systems that endure." }),
        /* @__PURE__ */ jsxs(
          "a",
          {
            href: "/model",
            className: "group inline-flex items-center gap-4 px-14 py-6 bg-white text-[#132C4A] font-bold text-xl rounded-2xl transition-all duration-300 shadow-2xl hover:shadow-white/25 transform hover:-translate-y-1 hover:scale-105",
            children: [
              /* @__PURE__ */ jsx(Sparkles, { className: "w-6 h-6" }),
              "Explore the Octave Model™",
              /* @__PURE__ */ jsx(ArrowRight, { className: "w-6 h-6 group-hover:translate-x-2 transition-transform" })
            ]
          }
        ),
        /* @__PURE__ */ jsxs("div", { className: "mt-12 flex flex-wrap items-center justify-center gap-6 opacity-80", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsx(CheckCircle, { className: "w-5 h-5 text-white" }),
            /* @__PURE__ */ jsx("span", { className: "text-white/90 text-sm", children: "8 Pillars of Excellence" })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "w-1 h-1 bg-white/50 rounded-full hidden sm:block" }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsx(CheckCircle, { className: "w-5 h-5 text-white" }),
            /* @__PURE__ */ jsx("span", { className: "text-white/90 text-sm", children: "Proven Framework" })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "w-1 h-1 bg-white/50 rounded-full hidden sm:block" }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsx(CheckCircle, { className: "w-5 h-5 text-white" }),
            /* @__PURE__ */ jsx("span", { className: "text-white/90 text-sm", children: "Sustainable Results" })
          ] })
        ] })
      ] })
    ] })
  ] });
}

const $$About = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`<html lang="en"> <head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>About LeadOctave | Leadership That Endures</title><meta name="description" content="We design leadership systems that transform organizations from the inside out, creating sustainable cultures of excellence."><link rel="icon" type="image/png" href="/image/leadoctave-logo.png">${renderHead()}</head> <body class="antialiased"> ${renderComponent($$result, "FloatingElements", FloatingElements, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Administrator/Documents/github/Leaddoctave1/src/components/FloatingElements.jsx", "client:component-export": "default" })} ${renderComponent($$result, "ServiceNav", ServiceNav, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Administrator/Documents/github/Leaddoctave1/src/components/ServiceNav.jsx", "client:component-export": "default" })} ${renderComponent($$result, "AboutPage", AboutPage, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Administrator/Documents/github/Leaddoctave1/src/components/AboutPage.jsx", "client:component-export": "default" })} ${renderComponent($$result, "Footer", Footer, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Administrator/Documents/github/Leaddoctave1/src/components/Footer.jsx", "client:component-export": "default" })} </body></html>`;
}, "C:/Users/Administrator/Documents/github/Leaddoctave1/src/pages/about.astro", void 0);

const $$file = "C:/Users/Administrator/Documents/github/Leaddoctave1/src/pages/about.astro";
const $$url = "/about";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
    __proto__: null,
    default: $$About,
    file: $$file,
    url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
