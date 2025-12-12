import { c as createAstro, a as createComponent, r as renderHead, b as renderComponent, d as renderTemplate } from '../chunks/astro/server_DAVu9C2F.mjs';
import 'piccolore';
import 'html-escaper';
import { jsx, jsxs } from 'react/jsx-runtime';
import 'react';
import { F as Footer } from '../chunks/Footer_Bac2wYa7.mjs';
/* empty css                                 */
export { renderers } from '../renderers.mjs';

function Header() {
  return /* @__PURE__ */ jsx("header", { className: "fixed top-0 w-full bg-gradient-to-r from-[#1e3a5f] to-[#0f1f3d] shadow-lg z-50", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-6 py-4 flex justify-between items-center", children: [
    /* @__PURE__ */ jsx("div", { className: "flex items-center gap-2", children: /* @__PURE__ */ jsx("img", { src: "/image/leadoctave-logo.png", alt: "LeadOctave", className: "h-12 md:h-14" }) }),
    /* @__PURE__ */ jsxs("nav", { className: "flex gap-8 items-center", children: [
      /* @__PURE__ */ jsx("a", { href: "/services", className: "text-sm text-white hover:text-[#d4a574] transition", children: "Services" }),
      /* @__PURE__ */ jsx("a", { href: "/project", className: "text-sm text-white hover:text-[#d4a574] transition", children: "Project" }),
      /* @__PURE__ */ jsx("a", { href: "/pricing", className: "text-sm text-white hover:text-[#d4a574] transition", children: "Pricing" }),
      /* @__PURE__ */ jsx("a", { href: "/career", className: "text-sm text-white hover:text-[#d4a574] transition", children: "Career" }),
      /* @__PURE__ */ jsx("a", { href: "/about", className: "text-sm text-white hover:text-[#d4a574] transition", children: "About" }),
      /* @__PURE__ */ jsx("a", { href: "/contact", className: "text-sm text-white hover:text-[#d4a574] transition", children: "Contact" })
    ] })
  ] }) });
}

const $$Astro = createAstro("http://localhost:3000");
const $$About = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$About;
  return renderTemplate`<html lang="en"> <head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>About - Astro + React + Tailwind</title>${renderHead()}</head> <body> ${renderComponent($$result, "Header", Header, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Administrator/Documents/github/Leaddoctave1/src/components/Header.jsx", "client:component-export": "default" })} <main class="max-w-4xl mx-auto px-4 py-8"> <h1 class="text-3xl font-bold mb-4">About this starter</h1> <p class="text-gray-700">This minimal starter shows how to use Astro for pages, React for components, and Tailwind for styling.</p> </main> ${renderComponent($$result, "Footer", Footer, { "client:load": true, "client:component-hydration": "load", "client:component-path": "C:/Users/Administrator/Documents/github/Leaddoctave1/src/components/Footer.jsx", "client:component-export": "default" })} </body></html>`;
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
