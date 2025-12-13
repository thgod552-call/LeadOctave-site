import { c as createComponent, r as renderHead, a as renderComponent, b as renderTemplate } from '../chunks/astro/server_CYVpLkyF.mjs';
import 'piccolore';
import 'html-escaper';
import { S as ServiceNav } from '../chunks/ServiceNav_C0ZDzXO7.mjs';
import { jsxs, jsx } from 'react/jsx-runtime';
import 'react';
import { Sparkles, ArrowRight, Mic, Linkedin, Twitter, Mail, Quote, BookOpen, Lightbulb, CheckCircle, Award, Play, Settings, Users, Clock, TrendingUp, Target } from 'lucide-react';
import { F as FloatingElements, a as Footer } from '../chunks/FloatingElements_CXgEmU92.mjs';
/* empty css                                 */
export { renderers } from '../renderers.mjs';

function FounderPage() {
  const speakingTopics = [
    { icon: /* @__PURE__ */ jsx(Settings, { className: "w-6 h-6" }), title: "Leadership System Design", desc: "Building scalable frameworks for organizational clarity" },
    { icon: /* @__PURE__ */ jsx(Users, { className: "w-6 h-6" }), title: "Team Alignment & Culture", desc: "Creating cohesive teams that execute with precision" },
    { icon: /* @__PURE__ */ jsx(BookOpen, { className: "w-6 h-6" }), title: "Leadership Training & Workshops", desc: "Practical frameworks your leaders can apply immediately" },
    { icon: /* @__PURE__ */ jsx(Clock, { className: "w-6 h-6" }), title: "Organizational Rhythm & Cadence", desc: "Predictable processes that drive consistent results" },
    { icon: /* @__PURE__ */ jsx(TrendingUp, { className: "w-6 h-6" }), title: "Strategic Leadership", desc: "High-performance leadership for ambitious organizations" },
    { icon: /* @__PURE__ */ jsx(Target, { className: "w-6 h-6" }), title: "Executive Coaching", desc: "One-on-one guidance for senior leaders" }
  ];
  const clientLogos = [
    { name: "TechVision", initial: "T" },
    { name: "GlobalScale", initial: "G" },
    { name: "Summit Group", initial: "S" },
    { name: "Horizon Co", initial: "H" },
    { name: "Apex Partners", initial: "A" },
    { name: "Innovate Inc", initial: "I" }
  ];
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-white", children: [
    /* @__PURE__ */ jsxs("section", { className: "relative min-h-screen flex items-center overflow-hidden", children: [
      /* @__PURE__ */ jsxs("div", { className: "absolute inset-0 bg-gradient-to-br from-[#0a1628] via-[#132C4A] to-[#1a3a5c]", children: [
        [1, 2, 3, 4, 5, 6, 7, 8].map((i) => /* @__PURE__ */ jsx(
          "div",
          {
            className: "absolute w-[200%] h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent",
            style: {
              top: `${10 + i * 10}%`,
              left: "-50%",
              transform: `rotate(${ -8 + i * 2}deg)`
            }
          },
          i
        )),
        /* @__PURE__ */ jsx("div", { className: "absolute top-20 right-20 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl animate-float" }),
        /* @__PURE__ */ jsx("div", { className: "absolute bottom-20 left-20 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl animate-float", style: { animationDelay: "2s" } })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "relative z-10 max-w-7xl mx-auto px-6 py-32 md:py-40", children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col lg:flex-row items-center gap-16", children: [
        /* @__PURE__ */ jsxs("div", { className: "lg:w-1/2 text-center lg:text-left", children: [
          /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2 px-4 py-2 bg-[#D4AF37]/20 backdrop-blur-sm rounded-full border border-[#D4AF37]/30 mb-8", children: [
            /* @__PURE__ */ jsx(Sparkles, { className: "w-4 h-4 text-[#D4AF37]" }),
            /* @__PURE__ */ jsx("span", { className: "text-sm text-white font-semibold", children: "The Founder" })
          ] }),
          /* @__PURE__ */ jsxs("h1", { className: "text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-[1.1] mb-6", children: [
            "A Systems Thinker Who ",
            /* @__PURE__ */ jsx("span", { className: "text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-amber-400", children: "Builds Leaders" })
          ] }),
          /* @__PURE__ */ jsxs("p", { className: "text-xl md:text-2xl text-gray-300 mb-10 leading-relaxed", children: [
            "I help leaders move from chaos to cadence through structures of ",
            /* @__PURE__ */ jsx("span", { className: "text-[#D4AF37] font-semibold", children: "trust" }),
            ", ",
            /* @__PURE__ */ jsx("span", { className: "text-[#D4AF37] font-semibold", children: "clarity" }),
            ", and ",
            /* @__PURE__ */ jsx("span", { className: "text-[#D4AF37] font-semibold", children: "sustainable execution" }),
            "."
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap gap-4 justify-center lg:justify-start", children: [
            /* @__PURE__ */ jsxs(
              "a",
              {
                href: "/contact",
                className: "group inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#D4AF37] to-[#c9a430] text-white font-bold rounded-xl transition-all duration-300 shadow-2xl shadow-[#D4AF37]/30 hover:shadow-[#D4AF37]/50 hover:scale-105",
                children: [
                  "Invite Joshua",
                  /* @__PURE__ */ jsx(ArrowRight, { className: "w-5 h-5 group-hover:translate-x-1 transition-transform" })
                ]
              }
            ),
            /* @__PURE__ */ jsxs(
              "a",
              {
                href: "/services/speaking",
                className: "inline-flex items-center gap-3 px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 text-white font-bold rounded-xl hover:bg-white/20 transition-all duration-300",
                children: [
                  /* @__PURE__ */ jsx(Mic, { className: "w-5 h-5" }),
                  "Book Keynote"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex gap-4 mt-10 justify-center lg:justify-start", children: [
            /* @__PURE__ */ jsx("a", { href: "#", className: "w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-white hover:bg-[#D4AF37] transition-colors duration-300", children: /* @__PURE__ */ jsx(Linkedin, { className: "w-5 h-5" }) }),
            /* @__PURE__ */ jsx("a", { href: "#", className: "w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-white hover:bg-[#D4AF37] transition-colors duration-300", children: /* @__PURE__ */ jsx(Twitter, { className: "w-5 h-5" }) }),
            /* @__PURE__ */ jsx("a", { href: "#", className: "w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-white hover:bg-[#D4AF37] transition-colors duration-300", children: /* @__PURE__ */ jsx(Mail, { className: "w-5 h-5" }) })
          ] })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "lg:w-1/2 relative", children: /* @__PURE__ */ jsxs("div", { className: "relative max-w-md mx-auto", children: [
          /* @__PURE__ */ jsxs("div", { className: "relative aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl", children: [
            /* @__PURE__ */ jsx(
              "img",
              {
                src: "/image/hero-black-professional.png",
                alt: "Joshua Tolofari",
                className: "w-full h-full object-cover object-top"
              }
            ),
            /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-[#132C4A]/80 via-transparent to-transparent" })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "absolute -inset-4 border-2 border-[#D4AF37]/30 rounded-3xl -z-10" }),
          /* @__PURE__ */ jsx("div", { className: "absolute -inset-8 border border-white/10 rounded-3xl -z-20" }),
          /* @__PURE__ */ jsx("div", { className: "absolute -top-6 -right-6 w-20 h-20 bg-gradient-to-br from-[#D4AF37] to-amber-500 rounded-2xl flex items-center justify-center shadow-xl rotate-12 animate-float", children: /* @__PURE__ */ jsx(Quote, { className: "w-8 h-8 text-white" }) }),
          /* @__PURE__ */ jsxs("div", { className: "absolute -bottom-6 -left-6 bg-white rounded-2xl p-6 shadow-2xl", children: [
            /* @__PURE__ */ jsx("p", { className: "text-2xl font-bold text-[#132C4A]", children: "Joshua Tolofari" }),
            /* @__PURE__ */ jsx("p", { className: "text-gray-500", children: "Founder & Leadership Architect" })
          ] })
        ] }) })
      ] }) }),
      /* @__PURE__ */ jsx("div", { className: "absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce", children: /* @__PURE__ */ jsx("div", { className: "w-8 h-14 rounded-full border-2 border-white/30 flex justify-center pt-2", children: /* @__PURE__ */ jsx("div", { className: "w-1.5 h-3 bg-white/60 rounded-full animate-pulse" }) }) })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "py-24 px-6 bg-white relative overflow-hidden", children: [
      /* @__PURE__ */ jsx("div", { className: "absolute top-0 right-0 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl" }),
      /* @__PURE__ */ jsxs("div", { className: "max-w-6xl mx-auto relative z-10", children: [
        /* @__PURE__ */ jsxs("div", { className: "text-center mb-16", children: [
          /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2 px-4 py-2 bg-[#132C4A]/5 rounded-full mb-6", children: [
            /* @__PURE__ */ jsx(BookOpen, { className: "w-4 h-4 text-[#132C4A]" }),
            /* @__PURE__ */ jsx("span", { className: "text-sm font-bold text-[#132C4A] uppercase tracking-wider", children: "The Journey" })
          ] }),
          /* @__PURE__ */ jsxs("h2", { className: "text-4xl md:text-5xl font-serif font-bold text-[#132C4A]", children: [
            "From ",
            /* @__PURE__ */ jsx("span", { className: "text-red-500", children: "Chaos" }),
            " to ",
            /* @__PURE__ */ jsx("span", { className: "text-[#D4AF37]", children: "Cadence" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "grid md:grid-cols-3 gap-8", children: [
          /* @__PURE__ */ jsxs("div", { className: "relative group", children: [
            /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-br from-red-500 to-orange-500 rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-500" }),
            /* @__PURE__ */ jsx("div", { className: "absolute inset-[2px] bg-white rounded-[calc(1.5rem-2px)]" }),
            /* @__PURE__ */ jsxs("div", { className: "relative z-10 p-8", children: [
              /* @__PURE__ */ jsx("div", { className: "w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mb-6", children: /* @__PURE__ */ jsx("span", { className: "text-3xl font-bold text-red-500", children: "01" }) }),
              /* @__PURE__ */ jsx("h3", { className: "text-xl font-bold text-[#132C4A] mb-4", children: "The Problem" }),
              /* @__PURE__ */ jsx("p", { className: "text-gray-600 leading-relaxed", children: "Many leaders rely on intuition and improvisation. Teams often fail not because of talent, but because leadership systems are unclear or inconsistent." })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "relative group", children: [
            /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-500" }),
            /* @__PURE__ */ jsx("div", { className: "absolute inset-[2px] bg-white rounded-[calc(1.5rem-2px)]" }),
            /* @__PURE__ */ jsxs("div", { className: "relative z-10 p-8", children: [
              /* @__PURE__ */ jsx("div", { className: "w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6", children: /* @__PURE__ */ jsx("span", { className: "text-3xl font-bold text-blue-500", children: "02" }) }),
              /* @__PURE__ */ jsx("h3", { className: "text-xl font-bold text-[#132C4A] mb-4", children: "The Insight" }),
              /* @__PURE__ */ jsx("p", { className: "text-gray-600 leading-relaxed", children: "Joshua recognized that structure, rhythm, and alignment—not personality or charisma—determine organizational performance." })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "relative group", children: [
            /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-br from-[#D4AF37] to-amber-500 rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-500" }),
            /* @__PURE__ */ jsx("div", { className: "absolute inset-[2px] bg-white rounded-[calc(1.5rem-2px)]" }),
            /* @__PURE__ */ jsxs("div", { className: "relative z-10 p-8", children: [
              /* @__PURE__ */ jsx("div", { className: "w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center mb-6", children: /* @__PURE__ */ jsx("span", { className: "text-3xl font-bold text-[#D4AF37]", children: "03" }) }),
              /* @__PURE__ */ jsx("h3", { className: "text-xl font-bold text-[#132C4A] mb-4", children: "The System" }),
              /* @__PURE__ */ jsx("p", { className: "text-gray-600 leading-relaxed", children: "He developed the Octave Model™, an 8-pillar framework that transforms chaos into clarity, enabling leaders and teams to operate predictably." })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "mt-16 text-center", children: /* @__PURE__ */ jsxs("div", { className: "max-w-3xl mx-auto bg-gradient-to-r from-[#132C4A] to-[#1a3a5c] rounded-3xl p-10 relative overflow-hidden", children: [
          /* @__PURE__ */ jsx(Quote, { className: "absolute top-4 left-4 w-20 h-20 text-white/5" }),
          /* @__PURE__ */ jsx("blockquote", { className: "text-2xl md:text-3xl text-white font-serif italic leading-relaxed mb-6 relative z-10", children: '"Leadership has rhythm. And when you find that rhythm, everything changes."' }),
          /* @__PURE__ */ jsx("p", { className: "text-[#D4AF37] font-bold text-lg", children: "— Joshua Tolofari" })
        ] }) })
      ] })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "py-24 px-6 bg-gray-50 relative overflow-hidden", children: /* @__PURE__ */ jsx("div", { className: "max-w-6xl mx-auto relative z-10", children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col lg:flex-row items-center gap-16", children: [
      /* @__PURE__ */ jsxs("div", { className: "lg:w-1/2", children: [
        /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2 px-4 py-2 bg-[#D4AF37]/10 rounded-full mb-6", children: [
          /* @__PURE__ */ jsx(Lightbulb, { className: "w-4 h-4 text-[#D4AF37]" }),
          /* @__PURE__ */ jsx("span", { className: "text-sm font-bold text-[#D4AF37] uppercase tracking-wider", children: "Philosophy" })
        ] }),
        /* @__PURE__ */ jsxs("h2", { className: "text-4xl md:text-5xl font-serif font-bold text-[#132C4A] mb-8 leading-tight", children: [
          "Leadership Is Not a Gift. ",
          /* @__PURE__ */ jsx("br", {}),
          /* @__PURE__ */ jsx("span", { className: "text-[#D4AF37]", children: "It's a System." })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "text-lg text-gray-600 leading-relaxed mb-8", children: "Leaders succeed only when supported by clear systems, trust, and alignment. Charisma fades. Personality is inconsistent. But systems? Systems scale." }),
        /* @__PURE__ */ jsx("p", { className: "text-lg text-gray-600 leading-relaxed mb-8", children: "Joshua works with founders, executives, and teams to design leadership ecosystems that endure beyond personalities or crises—frameworks that work even when the leader isn't in the room." }),
        /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap gap-4", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm", children: [
            /* @__PURE__ */ jsx(CheckCircle, { className: "w-5 h-5 text-emerald-500" }),
            /* @__PURE__ */ jsx("span", { className: "text-gray-700 font-medium", children: "Systems-First Approach" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm", children: [
            /* @__PURE__ */ jsx(CheckCircle, { className: "w-5 h-5 text-emerald-500" }),
            /* @__PURE__ */ jsx("span", { className: "text-gray-700 font-medium", children: "Sustainable Results" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm", children: [
            /* @__PURE__ */ jsx(CheckCircle, { className: "w-5 h-5 text-emerald-500" }),
            /* @__PURE__ */ jsx("span", { className: "text-gray-700 font-medium", children: "Built to Last" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "lg:w-1/2", children: /* @__PURE__ */ jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsx(
          "img",
          {
            src: "/image/businessman-leader-modern-office-with-businesspeople-working.jpg",
            alt: "Leadership in action",
            className: "w-full rounded-3xl shadow-2xl"
          }
        ),
        /* @__PURE__ */ jsx("div", { className: "absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-[#D4AF37] to-amber-500 rounded-2xl flex items-center justify-center shadow-xl", children: /* @__PURE__ */ jsxs("div", { className: "text-center text-white", children: [
          /* @__PURE__ */ jsx("p", { className: "text-3xl font-bold", children: "15+" }),
          /* @__PURE__ */ jsx("p", { className: "text-sm", children: "Years" })
        ] }) })
      ] }) })
    ] }) }) }),
    /* @__PURE__ */ jsxs("section", { id: "speaking", className: "py-24 px-6 bg-white relative overflow-hidden", children: [
      /* @__PURE__ */ jsx("div", { className: "absolute bottom-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" }),
      /* @__PURE__ */ jsxs("div", { className: "max-w-6xl mx-auto relative z-10", children: [
        /* @__PURE__ */ jsxs("div", { className: "text-center mb-16", children: [
          /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2 px-4 py-2 bg-purple-100 rounded-full mb-6", children: [
            /* @__PURE__ */ jsx(Mic, { className: "w-4 h-4 text-purple-600" }),
            /* @__PURE__ */ jsx("span", { className: "text-sm font-bold text-purple-600 uppercase tracking-wider", children: "Speaking & Expertise" })
          ] }),
          /* @__PURE__ */ jsxs("h2", { className: "text-4xl md:text-5xl font-serif font-bold text-[#132C4A] mb-6", children: [
            "Speaking & Strategic ",
            /* @__PURE__ */ jsx("span", { className: "text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500", children: "Conversations" })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "text-gray-600 text-lg max-w-2xl mx-auto", children: "Joshua delivers keynotes and workshops that move organizations from insight to action." })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-3 gap-6", children: speakingTopics.map((topic, index) => /* @__PURE__ */ jsxs(
          "div",
          {
            className: "group bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300",
            children: [
              /* @__PURE__ */ jsx("div", { className: "w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500", children: topic.icon }),
              /* @__PURE__ */ jsx("h3", { className: "text-xl font-bold text-[#132C4A] mb-3", children: topic.title }),
              /* @__PURE__ */ jsx("p", { className: "text-gray-600 text-sm leading-relaxed", children: topic.desc })
            ]
          },
          index
        )) }),
        /* @__PURE__ */ jsx("div", { className: "text-center mt-12", children: /* @__PURE__ */ jsxs(
          "a",
          {
            href: "/contact",
            className: "group inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold text-lg rounded-2xl transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105",
            children: [
              /* @__PURE__ */ jsx(Mic, { className: "w-5 h-5" }),
              "Invite Joshua to Speak",
              /* @__PURE__ */ jsx(ArrowRight, { className: "w-5 h-5 group-hover:translate-x-1 transition-transform" })
            ]
          }
        ) })
      ] })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "py-24 px-6 bg-gray-50 relative overflow-hidden", children: /* @__PURE__ */ jsxs("div", { className: "max-w-6xl mx-auto relative z-10", children: [
      /* @__PURE__ */ jsxs("div", { className: "text-center mb-16", children: [
        /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2 px-4 py-2 bg-[#132C4A]/5 rounded-full mb-6", children: [
          /* @__PURE__ */ jsx(Award, { className: "w-4 h-4 text-[#132C4A]" }),
          /* @__PURE__ */ jsx("span", { className: "text-sm font-bold text-[#132C4A] uppercase tracking-wider", children: "Trust & Credibility" })
        ] }),
        /* @__PURE__ */ jsxs("h2", { className: "text-4xl md:text-5xl font-serif font-bold text-[#132C4A]", children: [
          "Trusted by Leaders and ",
          /* @__PURE__ */ jsx("span", { className: "text-[#D4AF37]", children: "Organizations" })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "flex flex-wrap justify-center gap-6 mb-16", children: clientLogos.map((client, index) => /* @__PURE__ */ jsxs(
        "div",
        {
          className: "flex items-center gap-3 px-8 py-4 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg hover:border-[#D4AF37]/30 transition-all duration-300",
          children: [
            /* @__PURE__ */ jsx("div", { className: "w-12 h-12 bg-gradient-to-br from-[#132C4A] to-[#1a3a5c] rounded-xl flex items-center justify-center text-white font-bold text-xl", children: client.initial }),
            /* @__PURE__ */ jsx("span", { className: "font-bold text-gray-700", children: client.name })
          ]
        },
        index
      )) }),
      /* @__PURE__ */ jsx("div", { className: "max-w-3xl mx-auto", children: /* @__PURE__ */ jsxs("div", { className: "relative aspect-video rounded-3xl overflow-hidden shadow-2xl group cursor-pointer", children: [
        /* @__PURE__ */ jsx(
          "img",
          {
            src: "/image/multiracial-business-people-standing-office-discuss-together-diverse-group-employees-formal-wear.jpg",
            alt: "Client testimonials",
            className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          }
        ),
        /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" }),
        /* @__PURE__ */ jsx("div", { className: "absolute inset-0 flex items-center justify-center", children: /* @__PURE__ */ jsx("div", { className: "w-20 h-20 bg-white/90 rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 group-hover:bg-[#D4AF37] transition-all duration-300", children: /* @__PURE__ */ jsx(Play, { className: "w-8 h-8 text-[#132C4A] ml-1 group-hover:text-white", fill: "currentColor" }) }) }),
        /* @__PURE__ */ jsxs("div", { className: "absolute bottom-6 left-6 right-6", children: [
          /* @__PURE__ */ jsx("p", { className: "text-white text-xl font-bold", children: "Watch: Client Success Stories" }),
          /* @__PURE__ */ jsx("p", { className: "text-gray-300", children: "See how organizations have transformed with LeadOctave" })
        ] })
      ] }) })
    ] }) }),
    /* @__PURE__ */ jsxs("section", { id: "contact", className: "py-32 px-6 bg-gradient-to-br from-[#D4AF37] via-[#c9a430] to-[#b8962e] relative overflow-hidden", children: [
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
          /* @__PURE__ */ jsx("span", { className: "text-sm text-white font-bold uppercase tracking-wider", children: "Ready to Transform?" })
        ] }),
        /* @__PURE__ */ jsxs("h2", { className: "text-4xl md:text-6xl font-serif font-bold text-white mb-8 leading-tight", children: [
          "Ready to Move From ",
          /* @__PURE__ */ jsx("br", {}),
          "Chaos to Cadence?"
        ] }),
        /* @__PURE__ */ jsx("p", { className: "text-xl text-white/90 mb-12 max-w-2xl mx-auto leading-relaxed", children: "Let's start a conversation about how we can transform your leadership systems and create lasting impact." }),
        /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row gap-4 justify-center", children: [
          /* @__PURE__ */ jsxs(
            "a",
            {
              href: "/contact",
              className: "group inline-flex items-center gap-4 px-12 py-6 bg-white text-[#132C4A] font-bold text-xl rounded-2xl transition-all duration-300 shadow-2xl hover:shadow-white/25 transform hover:-translate-y-1 hover:scale-105",
              children: [
                "Book a Clarity Session",
                /* @__PURE__ */ jsx(ArrowRight, { className: "w-6 h-6 group-hover:translate-x-2 transition-transform" })
              ]
            }
          ),
          /* @__PURE__ */ jsxs(
            "a",
            {
              href: "/services/speaking",
              className: "group inline-flex items-center gap-4 px-12 py-6 bg-transparent border-2 border-white text-white font-bold text-xl rounded-2xl transition-all duration-300 hover:bg-white hover:text-[#132C4A]",
              children: [
                /* @__PURE__ */ jsx(Mic, { className: "w-6 h-6" }),
                "Book a Keynote"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "mt-12 flex items-center justify-center gap-6 opacity-80", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsx(CheckCircle, { className: "w-5 h-5 text-white" }),
            /* @__PURE__ */ jsx("span", { className: "text-white/90 text-sm", children: "Free Consultation" })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "w-1 h-1 bg-white/50 rounded-full" }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsx(CheckCircle, { className: "w-5 h-5 text-white" }),
            /* @__PURE__ */ jsx("span", { className: "text-white/90 text-sm", children: "Custom Solutions" })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "w-1 h-1 bg-white/50 rounded-full" }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsx(CheckCircle, { className: "w-5 h-5 text-white" }),
            /* @__PURE__ */ jsx("span", { className: "text-white/90 text-sm", children: "Guaranteed Results" })
          ] })
        ] })
      ] })
    ] })
  ] });
}

const $$Founder = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`<html lang="en"> <head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Meet Joshua Tolofari | LeadOctave Founder</title><meta name="description" content="Joshua Tolofari helps leaders move from chaos to cadence through structures of trust, clarity, and sustainable execution."><link rel="icon" type="image/png" href="/image/leadoctave-logo.png">${renderHead()}</head> <body class="antialiased"> ${renderComponent($$result, "FloatingElements", FloatingElements, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Administrator/Documents/github/Leaddoctave1/src/components/FloatingElements.jsx", "client:component-export": "default" })} ${renderComponent($$result, "ServiceNav", ServiceNav, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Administrator/Documents/github/Leaddoctave1/src/components/ServiceNav.jsx", "client:component-export": "default" })} ${renderComponent($$result, "FounderPage", FounderPage, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Administrator/Documents/github/Leaddoctave1/src/components/FounderPage.jsx", "client:component-export": "default" })} ${renderComponent($$result, "Footer", Footer, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Administrator/Documents/github/Leaddoctave1/src/components/Footer.jsx", "client:component-export": "default" })} </body></html>`;
}, "C:/Users/Administrator/Documents/github/Leaddoctave1/src/pages/founder.astro", void 0);

const $$file = "C:/Users/Administrator/Documents/github/Leaddoctave1/src/pages/founder.astro";
const $$url = "/founder";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
    __proto__: null,
    default: $$Founder,
    file: $$file,
    url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
