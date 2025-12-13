import { c as createComponent, r as renderHead, a as renderComponent, b as renderTemplate } from '../chunks/astro/server_CYVpLkyF.mjs';
import 'piccolore';
import 'html-escaper';
import { S as ServiceNav } from '../chunks/ServiceNav_C0ZDzXO7.mjs';
import { jsx, jsxs, Fragment } from 'react/jsx-runtime';
import { useState } from 'react';
import { FileText, ArrowRight, Clock, Shield, Target, CheckCircle, Send, Quote, Star, Sparkles, Fingerprint, GitMerge, MessageSquare, ClipboardCheck, Leaf } from 'lucide-react';
import { F as FloatingElements, a as Footer } from '../chunks/FloatingElements_CXgEmU92.mjs';
/* empty css                                 */
export { renderers } from '../renderers.mjs';

function ContactPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    role: "",
    answers: {}
  });
  const diagnosticQuestions = [
    { pillar: "Identity", icon: /* @__PURE__ */ jsx(Fingerprint, { className: "w-5 h-5" }), color: "from-blue-500 to-indigo-600", questions: ["Do you clearly define your leadership vision and values?", "Can your team articulate what you stand for as a leader?", "Do you consistently make decisions aligned with your stated values?"] },
    { pillar: "Clarity", icon: /* @__PURE__ */ jsx(Target, { className: "w-5 h-5" }), color: "from-emerald-500 to-teal-600", questions: ["Does every team member understand their role and outcomes?", "Are expectations documented and easily accessible?", "Do new team members quickly understand how things work?"] },
    { pillar: "Trust", icon: /* @__PURE__ */ jsx(Shield, { className: "w-5 h-5" }), color: "from-[#D4AF37] to-amber-500", questions: ["Do your teams feel they can rely on you and each other?", "Is honest feedback welcomed and acted upon?", "Do people feel safe to take risks and make mistakes?"] },
    { pillar: "Rhythm", icon: /* @__PURE__ */ jsx(Clock, { className: "w-5 h-5" }), color: "from-purple-500 to-pink-500", questions: ["Are your meetings, feedback, and workflows predictable?", "Do you have consistent cadences for check-ins and reviews?", "Can team members anticipate what's coming next?"] },
    { pillar: "Alignment", icon: /* @__PURE__ */ jsx(GitMerge, { className: "w-5 h-5" }), color: "from-rose-500 to-orange-500", questions: ["Are team priorities synchronized with organizational goals?", "Does everyone understand how their work connects to the bigger picture?", "Do departments collaborate effectively without silos?"] },
    { pillar: "Communication", icon: /* @__PURE__ */ jsx(MessageSquare, { className: "w-5 h-5" }), color: "from-cyan-500 to-blue-500", questions: ["Is messaging clear, consistent, and structured?", "Do important updates reach everyone who needs them?", "Are channels of communication well-defined and efficient?"] },
    { pillar: "Accountability", icon: /* @__PURE__ */ jsx(ClipboardCheck, { className: "w-5 h-5" }), color: "from-violet-500 to-purple-600", questions: ["Do you have systems that track responsibilities and follow-up?", "Are commitments reliably kept across the organization?", "Is there clarity on who owns what outcomes?"] },
    { pillar: "Sustainability", icon: /* @__PURE__ */ jsx(Leaf, { className: "w-5 h-5" }), color: "from-green-500 to-emerald-600", questions: ["Can your leadership and culture endure changes or crises?", "Is knowledge documented so it doesn't leave with individuals?", "Would your team function effectively if you were absent for a month?"] }
  ];
  const handleAnswerChange = (pillarIndex, questionIndex, value) => {
    setFormData((prev) => ({ ...prev, answers: { ...prev.answers, [`${pillarIndex}-${questionIndex}`]: value } }));
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    setCurrentStep(3);
  };
  const totalQuestions = diagnosticQuestions.reduce((acc, p) => acc + p.questions.length, 0);
  const answeredQuestions = Object.keys(formData.answers).length;
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-white", children: [
    /* @__PURE__ */ jsxs("section", { className: "relative pt-32 pb-24 md:pt-40 md:pb-32 px-6 bg-gradient-to-br from-[#0a1628] via-[#132C4A] to-[#1a3a5c] overflow-hidden", children: [
      /* @__PURE__ */ jsxs("div", { className: "absolute inset-0", children: [
        /* @__PURE__ */ jsx("div", { className: "absolute top-20 right-20 w-96 h-96 bg-[#D4AF37]/20 rounded-full blur-3xl animate-float" }),
        /* @__PURE__ */ jsx("div", { className: "absolute bottom-20 left-20 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-3xl animate-float", style: { animationDelay: "2s" } }),
        [1, 2, 3, 4, 5, 6, 7, 8].map((i) => /* @__PURE__ */ jsx("div", { className: "absolute w-[200%] h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent animate-pulse", style: { top: `${10 + i * 10}%`, left: "-50%", transform: `rotate(${ -8 + i * 2}deg)`, animationDelay: `${i * 0.2}s` } }, i))
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "max-w-5xl mx-auto text-center relative z-10", children: [
        /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2 px-5 py-2.5 bg-[#D4AF37]/20 backdrop-blur-sm rounded-full border border-[#D4AF37]/30 mb-10", children: [
          /* @__PURE__ */ jsx(FileText, { className: "w-4 h-4 text-[#D4AF37]" }),
          /* @__PURE__ */ jsx("span", { className: "text-sm text-white font-bold uppercase tracking-wider", children: "Free Assessment" })
        ] }),
        /* @__PURE__ */ jsxs("h1", { className: "text-5xl md:text-7xl font-serif font-bold text-white leading-[1.05] mb-8", children: [
          "Start With Your ",
          /* @__PURE__ */ jsx("br", {}),
          /* @__PURE__ */ jsx("span", { className: "text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-amber-400", children: "Octave Diagnostic" })
        ] }),
        /* @__PURE__ */ jsxs("p", { className: "text-xl md:text-2xl text-gray-300 mb-14 max-w-3xl mx-auto leading-relaxed", children: [
          "Discover how your leadership measures across ",
          /* @__PURE__ */ jsx("span", { className: "text-[#D4AF37] font-semibold", children: "eight pillars" }),
          " and receive a clear roadmap to move from chaos to cadence."
        ] }),
        /* @__PURE__ */ jsxs("a", { href: "#diagnostic", className: "group inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-[#D4AF37] to-[#c9a430] text-white font-bold text-lg rounded-2xl transition-all duration-300 shadow-2xl hover:scale-105", children: [
          /* @__PURE__ */ jsx(FileText, { className: "w-5 h-5" }),
          "Take the Diagnostic",
          /* @__PURE__ */ jsx(ArrowRight, { className: "w-5 h-5 group-hover:translate-x-1 transition-transform" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "mt-10 flex flex-wrap items-center justify-center gap-6 opacity-70", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsx(Clock, { className: "w-4 h-4 text-white" }),
            /* @__PURE__ */ jsx("span", { className: "text-white/80 text-sm", children: "5-10 minutes" })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "w-1 h-1 bg-white/50 rounded-full" }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsx(Shield, { className: "w-4 h-4 text-white" }),
            /* @__PURE__ */ jsx("span", { className: "text-white/80 text-sm", children: "100% Confidential" })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "w-1 h-1 bg-white/50 rounded-full" }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsx(FileText, { className: "w-4 h-4 text-white" }),
            /* @__PURE__ */ jsx("span", { className: "text-white/80 text-sm", children: "Personalized Report" })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "py-24 px-6 bg-white relative overflow-hidden", children: /* @__PURE__ */ jsx("div", { className: "max-w-4xl mx-auto", children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col lg:flex-row items-center gap-12", children: [
      /* @__PURE__ */ jsxs("div", { className: "lg:w-1/2", children: [
        /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2 px-4 py-2 bg-[#D4AF37]/10 rounded-full mb-6", children: [
          /* @__PURE__ */ jsx(Target, { className: "w-4 h-4 text-[#D4AF37]" }),
          /* @__PURE__ */ jsx("span", { className: "text-sm font-bold text-[#D4AF37] uppercase tracking-wider", children: "Why Diagnose?" })
        ] }),
        /* @__PURE__ */ jsxs("h2", { className: "text-4xl md:text-5xl font-serif font-bold text-[#132C4A] mb-6", children: [
          "Why the Octave ",
          /* @__PURE__ */ jsx("span", { className: "text-[#D4AF37]", children: "Diagnostic?" })
        ] }),
        /* @__PURE__ */ jsxs("p", { className: "text-lg text-gray-600 leading-relaxed mb-6", children: [
          "Most leaders don't fail due to lack of effort—they fail because ",
          /* @__PURE__ */ jsx("span", { className: "font-bold text-red-500", children: "leadership systems are unclear" }),
          "."
        ] }),
        /* @__PURE__ */ jsxs("p", { className: "text-lg text-gray-600 leading-relaxed mb-8", children: [
          "The Octave Diagnostic measures performance across the ",
          /* @__PURE__ */ jsx("span", { className: "font-bold text-[#132C4A]", children: "8 Octave pillars" }),
          ", giving you actionable insights."
        ] }),
        /* @__PURE__ */ jsx("div", { className: "space-y-4", children: ["Score across all 8 leadership pillars", "Identify your top areas for improvement", "Get actionable quick wins immediately", "Personalized roadmap in 24 hours"].map((item, i) => /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsx("div", { className: "w-6 h-6 bg-[#D4AF37] rounded-full flex items-center justify-center", children: /* @__PURE__ */ jsx(CheckCircle, { className: "w-4 h-4 text-white" }) }),
          /* @__PURE__ */ jsx("span", { className: "text-gray-700", children: item })
        ] }, i)) })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "lg:w-1/2", children: /* @__PURE__ */ jsxs("div", { className: "bg-gradient-to-br from-[#132C4A] to-[#1a3a5c] rounded-3xl p-8 shadow-2xl", children: [
        /* @__PURE__ */ jsx("div", { className: "text-center mb-6", children: /* @__PURE__ */ jsx("h3", { className: "text-2xl font-bold text-white mb-2", children: "Sample Octave Score" }) }),
        /* @__PURE__ */ jsx("div", { className: "space-y-4", children: diagnosticQuestions.slice(0, 4).map((p, i) => /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ jsx("div", { className: `w-10 h-10 bg-gradient-to-br ${p.color} rounded-xl flex items-center justify-center text-white`, children: p.icon }),
          /* @__PURE__ */ jsxs("div", { className: "flex-1", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-center mb-1", children: [
              /* @__PURE__ */ jsx("span", { className: "text-white text-sm font-medium", children: p.pillar }),
              /* @__PURE__ */ jsxs("span", { className: "text-[#D4AF37] text-sm font-bold", children: [
                3 + i,
                "/5"
              ] })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "h-2 bg-white/10 rounded-full overflow-hidden", children: /* @__PURE__ */ jsx("div", { className: `h-full bg-gradient-to-r ${p.color} rounded-full`, style: { width: `${(3 + i) * 20}%` } }) })
          ] })
        ] }, i)) }),
        /* @__PURE__ */ jsxs("div", { className: "mt-6 pt-6 border-t border-white/10 text-center", children: [
          /* @__PURE__ */ jsx("p", { className: "text-gray-400 text-sm mb-2", children: "Total Score" }),
          /* @__PURE__ */ jsxs("p", { className: "text-4xl font-bold text-[#D4AF37]", children: [
            "32",
            /* @__PURE__ */ jsx("span", { className: "text-xl text-gray-400", children: "/40" })
          ] })
        ] })
      ] }) })
    ] }) }) }),
    /* @__PURE__ */ jsx("section", { id: "diagnostic", className: "py-24 px-6 bg-gray-50", children: /* @__PURE__ */ jsx("div", { className: "max-w-4xl mx-auto", children: currentStep < 3 ? /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsxs("div", { className: "mb-12", children: [
        /* @__PURE__ */ jsx("div", { className: "flex items-center justify-between mb-4", children: /* @__PURE__ */ jsx("span", { className: "text-sm font-bold text-[#132C4A]", children: currentStep === 0 ? "Step 1: Introduction" : currentStep === 1 ? "Step 2: Your Info" : `Step 3: Questions (${answeredQuestions}/${totalQuestions})` }) }),
        /* @__PURE__ */ jsx("div", { className: "h-2 bg-gray-200 rounded-full overflow-hidden", children: /* @__PURE__ */ jsx("div", { className: "h-full bg-gradient-to-r from-[#D4AF37] to-amber-400 rounded-full transition-all", style: { width: `${currentStep * 33 + (currentStep === 2 ? answeredQuestions / totalQuestions * 34 : 0)}%` } }) })
      ] }),
      currentStep === 0 && /* @__PURE__ */ jsxs("div", { className: "bg-white rounded-3xl p-10 shadow-xl text-center", children: [
        /* @__PURE__ */ jsx("div", { className: "w-20 h-20 mx-auto bg-gradient-to-br from-[#D4AF37] to-amber-500 rounded-3xl flex items-center justify-center mb-8", children: /* @__PURE__ */ jsx(FileText, { className: "w-10 h-10 text-white" }) }),
        /* @__PURE__ */ jsx("h3", { className: "text-3xl font-serif font-bold text-[#132C4A] mb-4", children: "Ready to Discover Your Leadership Score?" }),
        /* @__PURE__ */ jsx("p", { className: "text-gray-600 mb-8", children: "Answer 24 questions across 8 pillars. It takes 5-10 minutes." }),
        /* @__PURE__ */ jsxs("button", { onClick: () => setCurrentStep(1), className: "group inline-flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-[#D4AF37] to-[#c9a430] text-white font-bold rounded-xl hover:scale-105 shadow-lg", children: [
          "Start",
          /* @__PURE__ */ jsx(ArrowRight, { className: "w-5 h-5" })
        ] })
      ] }),
      currentStep === 1 && /* @__PURE__ */ jsxs("div", { className: "bg-white rounded-3xl p-10 shadow-xl", children: [
        /* @__PURE__ */ jsx("h3", { className: "text-2xl font-bold text-[#132C4A] mb-8", children: "Your Information" }),
        /* @__PURE__ */ jsxs("div", { className: "grid md:grid-cols-2 gap-6", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { className: "block text-sm font-bold text-[#132C4A] mb-2", children: "Full Name *" }),
            /* @__PURE__ */ jsx("input", { type: "text", value: formData.name, onChange: (e) => setFormData({ ...formData, name: e.target.value }), className: "w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 outline-none", placeholder: "Your name" })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { className: "block text-sm font-bold text-[#132C4A] mb-2", children: "Email *" }),
            /* @__PURE__ */ jsx("input", { type: "email", value: formData.email, onChange: (e) => setFormData({ ...formData, email: e.target.value }), className: "w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/20 outline-none", placeholder: "you@company.com" })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { className: "block text-sm font-bold text-[#132C4A] mb-2", children: "Company" }),
            /* @__PURE__ */ jsx("input", { type: "text", value: formData.company, onChange: (e) => setFormData({ ...formData, company: e.target.value }), className: "w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#D4AF37] outline-none", placeholder: "Your company" })
          ] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("label", { className: "block text-sm font-bold text-[#132C4A] mb-2", children: "Role" }),
            /* @__PURE__ */ jsx("input", { type: "text", value: formData.role, onChange: (e) => setFormData({ ...formData, role: e.target.value }), className: "w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#D4AF37] outline-none", placeholder: "Your role" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex justify-between mt-10", children: [
          /* @__PURE__ */ jsx("button", { onClick: () => setCurrentStep(0), className: "px-6 py-3 text-gray-500", children: "Back" }),
          /* @__PURE__ */ jsxs("button", { onClick: () => setCurrentStep(2), disabled: !formData.name || !formData.email, className: "group inline-flex items-center gap-3 px-8 py-3 bg-gradient-to-r from-[#D4AF37] to-[#c9a430] text-white font-bold rounded-xl hover:scale-105 shadow-lg disabled:opacity-50", children: [
            "Continue",
            /* @__PURE__ */ jsx(ArrowRight, { className: "w-5 h-5" })
          ] })
        ] })
      ] }),
      currentStep === 2 && /* @__PURE__ */ jsxs("form", { onSubmit: handleSubmit, children: [
        /* @__PURE__ */ jsx("div", { className: "space-y-8", children: diagnosticQuestions.map((pillar, pi) => /* @__PURE__ */ jsxs("div", { className: "bg-white rounded-3xl p-8 shadow-lg", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4 mb-6", children: [
            /* @__PURE__ */ jsx("div", { className: `w-12 h-12 bg-gradient-to-br ${pillar.color} rounded-xl flex items-center justify-center text-white`, children: pillar.icon }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("h4", { className: "text-xl font-bold text-[#132C4A]", children: pillar.pillar }),
              /* @__PURE__ */ jsxs("p", { className: "text-gray-500 text-sm", children: [
                "Pillar ",
                pi + 1,
                " of 8"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "space-y-6", children: pillar.questions.map((q, qi) => /* @__PURE__ */ jsxs("div", { className: "border-b border-gray-100 pb-6 last:border-0 last:pb-0", children: [
            /* @__PURE__ */ jsx("p", { className: "text-gray-700 mb-4", children: q }),
            /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-3", children: ["Yes", "Somewhat", "No"].map((opt) => /* @__PURE__ */ jsx("button", { type: "button", onClick: () => handleAnswerChange(pi, qi, opt), className: `px-6 py-2 rounded-full border-2 font-medium transition-all ${formData.answers[`${pi}-${qi}`] === opt ? opt === "Yes" ? "bg-emerald-500 border-emerald-500 text-white" : opt === "Somewhat" ? "bg-amber-500 border-amber-500 text-white" : "bg-red-500 border-red-500 text-white" : "border-gray-200 text-gray-600 hover:border-gray-300"}`, children: opt }, opt)) })
          ] }, qi)) })
        ] }, pi)) }),
        /* @__PURE__ */ jsxs("div", { className: "mt-8 bg-[#132C4A]/5 rounded-2xl p-6 text-center", children: [
          /* @__PURE__ */ jsx(Shield, { className: "w-8 h-8 text-[#132C4A] mx-auto mb-3" }),
          /* @__PURE__ */ jsxs("p", { className: "text-gray-600 text-sm", children: [
            "Your responses are ",
            /* @__PURE__ */ jsx("span", { className: "font-bold", children: "100% confidential" }),
            ". A personalized Octave Report will be emailed within 24 hours."
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex justify-between mt-10", children: [
          /* @__PURE__ */ jsx("button", { type: "button", onClick: () => setCurrentStep(1), className: "px-6 py-3 text-gray-500", children: "Back" }),
          /* @__PURE__ */ jsxs("button", { type: "submit", className: "group inline-flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-[#D4AF37] to-[#c9a430] text-white font-bold text-lg rounded-xl hover:scale-105 shadow-xl", children: [
            /* @__PURE__ */ jsx(Send, { className: "w-5 h-5" }),
            "Submit & Get Report",
            /* @__PURE__ */ jsx(ArrowRight, { className: "w-5 h-5" })
          ] })
        ] })
      ] })
    ] }) : /* @__PURE__ */ jsxs("div", { className: "bg-white rounded-3xl p-12 shadow-xl text-center", children: [
      /* @__PURE__ */ jsx("div", { className: "w-24 h-24 mx-auto bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center mb-8", children: /* @__PURE__ */ jsx(CheckCircle, { className: "w-12 h-12 text-white" }) }),
      /* @__PURE__ */ jsx("h3", { className: "text-3xl font-serif font-bold text-[#132C4A] mb-4", children: "Thank You!" }),
      /* @__PURE__ */ jsx("p", { className: "text-xl text-gray-600 mb-6", children: "Your Octave Diagnostic has been submitted successfully." }),
      /* @__PURE__ */ jsxs("p", { className: "text-gray-500 mb-8", children: [
        "You'll receive your personalized report at ",
        /* @__PURE__ */ jsx("span", { className: "font-bold text-[#132C4A]", children: formData.email }),
        " within 24 hours."
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsx("section", { className: "py-24 px-6 bg-white", children: /* @__PURE__ */ jsx("div", { className: "max-w-4xl mx-auto", children: /* @__PURE__ */ jsxs("div", { className: "bg-gradient-to-br from-[#132C4A] to-[#1a3a5c] rounded-3xl p-10 md:p-14 relative overflow-hidden", children: [
      /* @__PURE__ */ jsx(Quote, { className: "absolute top-6 right-6 w-20 h-20 text-white/5" }),
      /* @__PURE__ */ jsx("div", { className: "flex items-center gap-1 mb-6", children: [1, 2, 3, 4, 5].map((s) => /* @__PURE__ */ jsx(Star, { className: "w-5 h-5 text-[#D4AF37]", fill: "#D4AF37" }, s)) }),
      /* @__PURE__ */ jsx("blockquote", { className: "text-2xl md:text-3xl text-white font-serif italic leading-relaxed mb-8", children: `"The Octave Diagnostic revealed blind spots in our leadership we didn't know existed—and gave us a clear roadmap to fix them."` }),
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ jsx("div", { className: "w-14 h-14 bg-gradient-to-br from-[#D4AF37] to-amber-500 rounded-full flex items-center justify-center text-white font-bold text-xl", children: "SC" }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("p", { className: "text-white font-bold", children: "Sarah Chen" }),
          /* @__PURE__ */ jsx("p", { className: "text-gray-400", children: "CEO, TechVision Inc" })
        ] })
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsxs("section", { className: "py-32 px-6 bg-gradient-to-br from-[#D4AF37] via-[#c9a430] to-[#b8962e] relative overflow-hidden", children: [
      /* @__PURE__ */ jsx("div", { className: "absolute inset-0 overflow-hidden pointer-events-none", children: [1, 2, 3, 4, 5, 6, 7, 8].map((i) => /* @__PURE__ */ jsx("div", { className: "absolute w-[200%] h-[2px] bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse", style: { top: `${10 + i * 10}%`, left: "-50%", transform: `rotate(${ -8 + i * 2}deg)` } }, i)) }),
      /* @__PURE__ */ jsxs("div", { className: "max-w-4xl mx-auto text-center relative z-10", children: [
        /* @__PURE__ */ jsx("h2", { className: "text-4xl md:text-6xl font-serif font-bold text-white mb-8", children: "Ready to Transform Your Leadership?" }),
        /* @__PURE__ */ jsxs("a", { href: "#diagnostic", className: "group inline-flex items-center gap-4 px-14 py-6 bg-white text-[#132C4A] font-bold text-xl rounded-2xl shadow-2xl hover:scale-105", children: [
          /* @__PURE__ */ jsx(Sparkles, { className: "w-6 h-6" }),
          "Begin Your Octave Journey",
          /* @__PURE__ */ jsx(ArrowRight, { className: "w-6 h-6 group-hover:translate-x-2 transition-transform" })
        ] })
      ] })
    ] })
  ] });
}

const $$Contact = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`<html lang="en"> <head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Contact Us | LeadOctave</title><meta name="description" content="Ready to transform your leadership? Get in touch with LeadOctave and start your journey from chaos to cadence."><link rel="icon" type="image/png" href="/image/leadoctave-logo.png">${renderHead()}</head> <body class="antialiased"> ${renderComponent($$result, "FloatingElements", FloatingElements, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Administrator/Documents/github/Leaddoctave1/src/components/FloatingElements.jsx", "client:component-export": "default" })} ${renderComponent($$result, "ServiceNav", ServiceNav, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Administrator/Documents/github/Leaddoctave1/src/components/ServiceNav.jsx", "client:component-export": "default" })} ${renderComponent($$result, "ContactPage", ContactPage, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Administrator/Documents/github/Leaddoctave1/src/components/ContactPage.jsx", "client:component-export": "default" })} ${renderComponent($$result, "Footer", Footer, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Administrator/Documents/github/Leaddoctave1/src/components/Footer.jsx", "client:component-export": "default" })} </body></html>`;
}, "C:/Users/Administrator/Documents/github/Leaddoctave1/src/pages/contact.astro", void 0);

const $$file = "C:/Users/Administrator/Documents/github/Leaddoctave1/src/pages/contact.astro";
const $$url = "/contact";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Contact,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
