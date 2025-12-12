import { a as createComponent, r as renderHead, b as renderComponent, d as renderTemplate } from '../chunks/astro/server_DAVu9C2F.mjs';
import 'piccolore';
import 'html-escaper';
import { jsxs, jsx } from 'react/jsx-runtime';
import { useState } from 'react';
import { Play, TrendingUp, PieChart, RefreshCw, Zap } from 'lucide-react';
import { F as Footer } from '../chunks/Footer_Bac2wYa7.mjs';
/* empty css                                 */
export { renderers } from '../renderers.mjs';

function HeroNavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navLinks = [
    { label: "Services", href: "/services" },
    { label: "Project", href: "/project" },
    { label: "Pricing", href: "/pricing" },
    { label: "Career", href: "/career" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" }
  ];
  return /* @__PURE__ */ jsxs("div", { className: "relative w-full h-screen overflow-hidden bg-gradient-to-br from-gray-900 to-black", children: [
    /* @__PURE__ */ jsx(
      "div",
      {
        className: "absolute inset-0 bg-cover bg-center bg-no-repeat",
        style: {
          backgroundImage: `url('https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop&q=50')`,
          backgroundPosition: "center",
          backgroundSize: "cover",
          willChange: "transform"
        },
        loading: "eager",
        children: /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/60" })
      }
    ),
    /* @__PURE__ */ jsxs("nav", { className: "fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-sm transition-all duration-300", children: [
      /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto px-6 py-4 flex justify-between items-center", children: [
        /* @__PURE__ */ jsx("div", { className: "flex items-center gap-3", children: /* @__PURE__ */ jsx("img", { src: "/image/leadoctave-logo.png", alt: "LeadOctave", className: "h-12 md:h-14" }) }),
        /* @__PURE__ */ jsx("div", { className: "hidden md:flex gap-8 items-center", children: navLinks.map((link, index) => /* @__PURE__ */ jsx(
          "a",
          {
            href: link.href,
            className: "text-[#132C4A] text-sm font-bold hover:text-[#D4AF37] transition-colors duration-200 tracking-wide",
            children: link.label
          },
          index
        )) }),
        /* @__PURE__ */ jsxs(
          "button",
          {
            className: "md:hidden flex flex-col gap-1.5 focus:outline-none",
            onClick: () => setIsMenuOpen(!isMenuOpen),
            "aria-label": "Toggle menu",
            children: [
              /* @__PURE__ */ jsx("span", { className: `w-6 h-0.5 bg-[#132C4A] transition-all ${isMenuOpen ? "rotate-45 translate-y-2" : ""}` }),
              /* @__PURE__ */ jsx("span", { className: `w-6 h-0.5 bg-[#132C4A] transition-all ${isMenuOpen ? "opacity-0" : ""}` }),
              /* @__PURE__ */ jsx("span", { className: `w-6 h-0.5 bg-[#132C4A] transition-all ${isMenuOpen ? "-rotate-45 -translate-y-2" : ""}` })
            ]
          }
        )
      ] }),
      isMenuOpen && /* @__PURE__ */ jsx("div", { className: "md:hidden bg-white border-t border-gray-100", children: /* @__PURE__ */ jsx("div", { className: "px-6 py-4 flex flex-col gap-4", children: navLinks.map((link, index) => /* @__PURE__ */ jsx(
        "a",
        {
          href: link.href,
          className: "text-[#132C4A] text-sm font-bold hover:text-[#D4AF37] transition-colors duration-200",
          onClick: () => setIsMenuOpen(false),
          children: link.label
        },
        index
      )) }) })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "absolute inset-0 flex items-end justify-start z-10 pt-20", children: /* @__PURE__ */ jsx("div", { className: "max-w-7xl mx-auto px-8 pb-16 w-full lg:px-12 lg:pb-20", children: /* @__PURE__ */ jsxs("div", { className: "max-w-xl", children: [
      /* @__PURE__ */ jsx("p", { className: "text-[#D4AF37] text-base md:text-lg font-bold mb-4 tracking-widest uppercase", children: "Leadership & Transformation" }),
      /* @__PURE__ */ jsxs("h1", { className: "text-white text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-tight mb-8 drop-shadow-lg", children: [
        "From Chaos to",
        /* @__PURE__ */ jsx("br", {}),
        "Cadence"
      ] }),
      /* @__PURE__ */ jsx("button", { className: "bg-[#D4AF37] hover:bg-[#b8962e] text-white font-bold px-10 py-4 rounded-md shadow-lg transition-all duration-200 hover:shadow-xl transform hover:scale-105 border border-[#D4AF37]", children: "Get Started" })
    ] }) }) })
  ] });
}

function PartnersAndAbout() {
  const partnerLogos = [
    { id: 1, name: "Partner 1", url: "https://via.placeholder.com/120x60?text=Logo+1" },
    { id: 2, name: "Partner 2", url: "https://via.placeholder.com/120x60?text=Logo+2" },
    { id: 3, name: "Partner 3", url: "https://via.placeholder.com/120x60?text=Logo+3" },
    { id: 4, name: "Partner 4", url: "https://via.placeholder.com/120x60?text=Logo+4" },
    { id: 5, name: "Partner 5", url: "https://via.placeholder.com/120x60?text=Logo+5" }
  ];
  return /* @__PURE__ */ jsx("div", { className: "w-full", children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col md:flex-row w-full min-h-96", children: [
    /* @__PURE__ */ jsxs("div", { className: "w-full md:w-[30%] bg-[#132C4A] flex flex-col justify-center p-10 md:p-16", children: [
      /* @__PURE__ */ jsx("p", { className: "text-xs uppercase tracking-widest text-gray-400 mb-4 font-semibold", children: "Our Trusted Partners" }),
      /* @__PURE__ */ jsxs("h2", { className: "text-white text-2xl md:text-3xl font-serif font-medium leading-snug", children: [
        "The Brands We Work",
        /* @__PURE__ */ jsx("br", {}),
        "With And Believe In Us"
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "w-full md:w-[70%] bg-gray-100 flex items-center justify-center p-10 md:p-16", children: /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-8 md:gap-12 justify-around items-center w-full", children: partnerLogos.map((logo) => /* @__PURE__ */ jsx(
      "div",
      {
        className: "flex items-center justify-center",
        children: /* @__PURE__ */ jsx(
          "img",
          {
            src: logo.url,
            alt: logo.name,
            loading: "lazy",
            decoding: "async",
            className: "h-12 md:h-16 max-w-[120px] object-contain grayscale hover:grayscale-0 transition-all duration-300"
          }
        )
      },
      logo.id
    )) }) })
  ] }) });
}

function StrategyProcessSection() {
  const processCards = [
    {
      letter: "A",
      label: "Evaluate Current Processes",
      image: "/image/businessman-leader-modern-office-with-businesspeople-working.jpg"
    },
    {
      letter: "B",
      label: "Implement Streamlined Procedures",
      image: "/image/multiracial-business-people-standing-office-discuss-together-diverse-group-employees-formal-wear.jpg"
    },
    {
      letter: "C",
      label: "Incorporate Automation Solutions",
      image: "/image/staff-members-leader-analyzing-financial-data-order-create-new-report.jpg"
    }
  ];
  return /* @__PURE__ */ jsx("div", { className: "w-full bg-white py-20 md:py-32 px-6 md:px-16", children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto", children: [
    /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 mb-16", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col justify-start", children: [
        /* @__PURE__ */ jsx("p", { className: "text-xs uppercase tracking-widest text-[#D4AF37] mb-4 font-bold", children: "About LeadOctave" }),
        /* @__PURE__ */ jsx("h2", { className: "text-4xl md:text-5xl font-serif font-bold text-[#132C4A] leading-tight", children: "Achieving growth relies on taking straightforward & automated measures." })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "flex flex-col justify-start", children: /* @__PURE__ */ jsx("p", { className: "text-gray-500 text-base md:text-lg leading-relaxed", children: "In the ever-changing terrain of business evolution, the relentless pursuit of growth requires a strategic mindset that seamlessly merges simplicity with automation. This subheader delves deep into the complexities inherent in achieving sustained expansion by shedding light on the transformative potential of streamlined processes and systems. It underscores the critical importance of embracing efficiency and innovation in navigating the dynamic challenges of today's marketplace, ultimately paving the way for long-term success and resilience in an increasingly competitive landscape." }) })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6 mt-16", children: processCards.map((card, index) => /* @__PURE__ */ jsxs(
      "div",
      {
        className: "relative h-96 rounded-xl overflow-hidden group cursor-pointer transform hover:-translate-y-2 transition-all duration-500 shadow-lg hover:shadow-2xl",
        children: [
          /* @__PURE__ */ jsx(
            "img",
            {
              src: card.image,
              alt: card.label,
              className: "absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            }
          ),
          /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent group-hover:from-[#132C4A]/90 transition-all duration-500" }),
          /* @__PURE__ */ jsxs("div", { className: "absolute bottom-0 left-0 right-0 p-6 flex items-center gap-3 transform group-hover:translate-x-1 transition-transform duration-300", children: [
            /* @__PURE__ */ jsx("div", { className: "bg-white text-black w-8 h-8 flex items-center justify-center font-bold font-serif text-sm flex-shrink-0 group-hover:bg-[#D4AF37] group-hover:scale-110 transition-all duration-300", children: card.letter }),
            /* @__PURE__ */ jsx("h3", { className: "text-white font-bold text-lg leading-tight group-hover:text-[#D4AF37] transition-colors duration-300", children: card.label })
          ] })
        ]
      },
      index
    )) })
  ] }) });
}

function VideoShowcase() {
  const [isPlaying, setIsPlaying] = useState(false);
  return /* @__PURE__ */ jsx("div", { className: "w-full bg-white py-20 md:py-32 px-6 md:px-16", children: /* @__PURE__ */ jsxs("div", { className: "max-w-6xl mx-auto", children: [
    /* @__PURE__ */ jsx("h2", { className: "text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-center text-[#132C4A] leading-tight mb-16 max-w-4xl mx-auto", children: "Achieving growth relies on taking straightforward & automated measures." }),
    /* @__PURE__ */ jsxs("div", { className: "relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl group cursor-pointer", children: [
      /* @__PURE__ */ jsx(
        "img",
        {
          src: "/image/multiracial-business-people-standing-office-discuss-together-diverse-group-employees-formal-wear.jpg",
          alt: "Business team collaboration",
          loading: "lazy",
          width: "1200",
          height: "800",
          className: "w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        }
      ),
      /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-all duration-300" }),
      /* @__PURE__ */ jsx("div", { className: "absolute inset-0 flex items-center justify-center", children: /* @__PURE__ */ jsx(
        "button",
        {
          onClick: () => setIsPlaying(true),
          className: "w-20 h-20 md:w-24 md:h-24 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-all duration-300",
          "aria-label": "Play video",
          children: /* @__PURE__ */ jsx(
            "svg",
            {
              className: "w-8 h-8 md:w-10 md:h-10 text-[#132C4A] ml-1",
              fill: "currentColor",
              viewBox: "0 0 24 24",
              children: /* @__PURE__ */ jsx("path", { d: "M8 5v14l11-7z" })
            }
          )
        }
      ) }),
      /* @__PURE__ */ jsx("div", { className: "absolute bottom-6 right-6 flex gap-4 text-white text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300", children: /* @__PURE__ */ jsx("div", { className: "bg-black/50 backdrop-blur-sm px-4 py-2 rounded-full", children: /* @__PURE__ */ jsx("span", { className: "font-semibold", children: "▶ Watch Now" }) }) })
    ] }),
    isPlaying && /* @__PURE__ */ jsx(
      "div",
      {
        className: "fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4",
        onClick: () => setIsPlaying(false),
        children: /* @__PURE__ */ jsxs("div", { className: "relative w-full max-w-6xl aspect-video", children: [
          /* @__PURE__ */ jsx(
            "button",
            {
              onClick: () => setIsPlaying(false),
              className: "absolute -top-12 right-0 text-white hover:text-[#D4AF37] transition-colors",
              "aria-label": "Close video",
              children: /* @__PURE__ */ jsx("svg", { className: "w-8 h-8", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M6 18L18 6M6 6l12 12" }) })
            }
          ),
          /* @__PURE__ */ jsx("div", { className: "w-full h-full bg-gray-900 rounded-lg flex items-center justify-center", children: /* @__PURE__ */ jsx("p", { className: "text-white text-xl", children: "Video player would go here" }) })
        ] })
      }
    )
  ] }) });
}

function ValuePropVideoBlock() {
  const [isPlaying, setIsPlaying] = useState(false);
  return /* @__PURE__ */ jsx("div", { className: "w-full bg-white py-20 md:py-32 px-6 md:px-16", children: /* @__PURE__ */ jsxs("div", { className: "max-w-6xl mx-auto", children: [
    /* @__PURE__ */ jsx("h2", { className: "text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-center text-[#132C4A] leading-tight mb-16 md:mb-20 max-w-4xl mx-auto", children: "Achieving growth relies on taking straightforward & automated measures." }),
    /* @__PURE__ */ jsxs("div", { className: "relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl group cursor-pointer", children: [
      /* @__PURE__ */ jsx(
        "img",
        {
          src: "/image/multiracial-business-people-standing-office-discuss-together-diverse-group-employees-formal-wear.jpg",
          alt: "Professional team collaboration",
          loading: "lazy",
          width: "1200",
          height: "800",
          className: "w-full h-full object-cover"
        }
      ),
      /* @__PURE__ */ jsx("div", { className: "absolute inset-0 flex items-center justify-center", children: /* @__PURE__ */ jsx(
        "button",
        {
          onClick: () => setIsPlaying(true),
          className: "w-16 h-16 md:w-20 md:h-20 bg-white rounded-full flex items-center justify-center shadow-xl transform group-hover:scale-110 transition-all duration-300 hover:bg-gray-50",
          "aria-label": "Play video",
          children: /* @__PURE__ */ jsx(Play, { className: "w-8 h-8 md:w-10 md:h-10 text-black ml-1 fill-black" })
        }
      ) })
    ] }),
    isPlaying && /* @__PURE__ */ jsx(
      "div",
      {
        className: "fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4",
        onClick: () => setIsPlaying(false),
        children: /* @__PURE__ */ jsxs("div", { className: "relative w-full max-w-6xl aspect-video", children: [
          /* @__PURE__ */ jsx(
            "button",
            {
              onClick: () => setIsPlaying(false),
              className: "absolute -top-12 right-0 text-white hover:text-[#D4AF37] transition-colors",
              "aria-label": "Close video",
              children: /* @__PURE__ */ jsx("svg", { className: "w-8 h-8", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M6 18L18 6M6 6l12 12" }) })
            }
          ),
          /* @__PURE__ */ jsx("div", { className: "w-full h-full bg-gray-900 rounded-lg flex items-center justify-center", children: /* @__PURE__ */ jsx("p", { className: "text-white text-xl", children: "Video player would go here" }) })
        ] })
      }
    )
  ] }) });
}

function ServicesGrid() {
  const services = [
    {
      icon: TrendingUp,
      title: "Strategic Consulting",
      description: "Embark on a transformative journey with our strategic consulting services, where we specialize in guiding businesses through the intricacies of today's dynamic landscape. Our seasoned experts bring a wealth of experience to the table, strategically aligning your business with sustainable growth trajectories. By delving deep into the complexities unique to your industry."
    },
    {
      icon: PieChart,
      title: "Market Research",
      description: "In an era where information is power, staying at the forefront of your industry requires more than just knowledge—it demands strategic foresight. Our in-depth market research services go beyond the surface, delving deep into market dynamics, trends, and emerging opportunities. By harnessing comprehensive data analytics."
    },
    {
      icon: RefreshCw,
      title: "Business Process",
      description: "Unlock the full potential of your operations with our business process optimization expertise, designed to transcend conventional efficiency standards. We believe that operational excellence is the cornerstone of sustainable growth, and our dedicated team specializes in redefining, streamlining, and optimizing your business processes."
    },
    {
      icon: Zap,
      title: "Digital Transformation",
      description: "In a rapidly evolving digital landscape, the ability to embrace change is synonymous with future success. Our digital transformation services are crafted to propel your business into the future by seamlessly integrating cutting-edge technologies. From AI-driven solutions to IoT implementations, we orchestrate a digital revolution."
    }
  ];
  return /* @__PURE__ */ jsxs("div", { className: "w-full bg-black relative overflow-hidden py-20 md:py-32 px-6 md:px-16", children: [
    /* @__PURE__ */ jsx(
      "div",
      {
        className: "absolute inset-0 opacity-[0.03]",
        style: {
          backgroundImage: `
            linear-gradient(to right, #ffffff 1px, transparent 1px),
            linear-gradient(to bottom, #ffffff 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px"
        }
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto relative z-10", children: [
      /* @__PURE__ */ jsxs("div", { className: "mb-16 md:mb-20", children: [
        /* @__PURE__ */ jsx("p", { className: "text-xs uppercase tracking-widest text-gray-400 mb-4 font-semibold", children: "SERVICES" }),
        /* @__PURE__ */ jsx("h2", { className: "text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white leading-tight mb-8 max-w-3xl", children: "Discover a range of services designed to empower your business" }),
        /* @__PURE__ */ jsx("button", { className: "bg-[#22c55e] hover:bg-[#16a34a] text-black font-bold px-8 py-3 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl", children: "Book a service" })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8", children: services.map((service, index) => {
        const Icon = service.icon;
        return /* @__PURE__ */ jsxs(
          "div",
          {
            className: "group bg-[#1a1a1a] hover:bg-[#252525] rounded-2xl p-8 md:p-10 transition-all duration-300 cursor-pointer border border-gray-800 hover:border-gray-700",
            children: [
              /* @__PURE__ */ jsx("div", { className: "w-12 h-12 bg-white rounded-full flex items-center justify-center mb-6 group-hover:bg-[#22c55e] transition-all duration-300", children: /* @__PURE__ */ jsx(Icon, { className: "w-6 h-6 text-black" }) }),
              /* @__PURE__ */ jsx("h3", { className: "text-2xl md:text-3xl font-bold text-white mb-4 group-hover:text-[#22c55e] transition-colors duration-300", children: service.title }),
              /* @__PURE__ */ jsx("p", { className: "text-gray-400 text-sm md:text-base leading-relaxed", children: service.description })
            ]
          },
          index
        );
      }) })
    ] })
  ] });
}

const $$Index = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`<html lang="en"> <head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>LeadOctave - From Chaos to Cadence</title>${renderHead()}</head> <body> ${renderComponent($$result, "HeroNavBar", HeroNavBar, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Administrator/Documents/github/Leaddoctave1/src/components/HeroNavBar.jsx", "client:component-export": "default" })} ${renderComponent($$result, "PartnersAndAbout", PartnersAndAbout, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Administrator/Documents/github/Leaddoctave1/src/components/PartnersAndAbout.jsx", "client:component-export": "default" })} ${renderComponent($$result, "StrategyProcessSection", StrategyProcessSection, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Administrator/Documents/github/Leaddoctave1/src/components/StrategyProcessSection.jsx", "client:component-export": "default" })} ${renderComponent($$result, "VideoShowcase", VideoShowcase, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Administrator/Documents/github/Leaddoctave1/src/components/VideoShowcase.jsx", "client:component-export": "default" })} ${renderComponent($$result, "ValuePropVideoBlock", ValuePropVideoBlock, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Administrator/Documents/github/Leaddoctave1/src/components/ValuePropVideoBlock.jsx", "client:component-export": "default" })} ${renderComponent($$result, "ServicesGrid", ServicesGrid, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Administrator/Documents/github/Leaddoctave1/src/components/ServicesGrid.jsx", "client:component-export": "default" })} ${renderComponent($$result, "Footer", Footer, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Administrator/Documents/github/Leaddoctave1/src/components/Footer.jsx", "client:component-export": "default" })} </body></html>`;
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
