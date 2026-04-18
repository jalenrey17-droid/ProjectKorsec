import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  Briefcase,
  TrendingUp,
  Layers,
  Zap,
  DollarSign,
  Workflow,
  Rocket,
  Handshake,
} from "lucide-react";

const visuals = [
  "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1920&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=1920&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1920&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1920&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1920&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=1920&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=1920&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1920&auto=format&fit=crop",
];

const icons = [
  Handshake,
  Briefcase,
  Briefcase,
  ShieldCheck,
  Briefcase,
  TrendingUp,
  Layers,
  Zap,
  DollarSign,
  Workflow,
  Rocket,
];

export default function SSLKorsecSlideLanding() {
  const slides = [
  {
    title: "SSL.com x Korsec Partnership Proposal",
    content: ["Enhancing PKI Capabilities. Increasing Margin. Expanding Revenue."],
  },
  {
    title: "Agenda",
    content: [
      "Introduction and Objective",
      "SSL.com Overview",
      "Market Opportunity",
      "Strategic Value for Korsec",
      "Solution and Differentiation",
      "Business Impact",
      "Technical Integration",
      "Pilot and Next Steps",
    ],
  },
  {
    title: "About SSL.com",
    content: [
      "Founded in 2002, SSL.com is a Digital Identity and Trust Services Provider.",
      "SSL.com provides publicly trusted digital certificates, cloud signing services, and enterprise PKI solutions.",
      "Businesses and governments in over 180 countries utilize SSL.com solutions to protect their internal networks, customer communications, eCommerce platforms, and web services.",
    ],
  },
  {
    title: "Trusted Root Certificate Authority",
    content: [
      "We are a provider of digital certificates trusted by all major browsers and document signing services including:",
    ],
  },
  {
    title: "Executive Summary",
    content: [
      "Korsec leads SSL, digital signature, and enterprise security in Korea",
      "SSL.com provides a flexible CA backend",
      "Goal: increase margin, expand PKI, strengthen UCERT and USIGN",
    ],
  },
  {
    title: "Market Opportunity",
    content: [
      "Rising CA costs and vendor dependency",
      "Growing demand for code signing, digital signatures, and private PKI",
      "Opportunity to expand revenue and improve pricing control",
    ],
  },
  {
    title: "Strategic Value for Korsec",
    content: [
      "Improve pricing flexibility and margins",
      "Expand into high-value PKI services",
      "Strengthen UCERT and USIGN platforms",
      "Unlock enterprise and government growth",
    ],
  },
  {
    title: "Solution and Differentiation",
    content: [
      "SSL.com = Flexible CA Backend + PKI Engine",
      "API-first integration vs portal-heavy competitors",
      "Customizable partnership and pricing",
      "Full stack: TLS, signing, and enterprise PKI",
    ],
  },
  {
    title: "Business Impact",
    content: [
      "Increase margin vs premium CAs",
      "Upsell code signing to existing SSL customers",
      "Monetize USIGN with PKI certificates",
      "Expand enterprise deal size",
    ],
  },
  {
    title: "Technical Integration",
    content: [
      "Workflow: UCERT to SSL.com API to issuance to renewal",
      "REST API, ACME, and CLM integration",
      "Scalable multi-tenant and automation-ready",
      "No external portal dependency",
    ],
  },
  {
    title: "Pilot and Next Steps",
    content: [
      "60 to 90 day pilot for code signing or SSL segment",
      "Preferential pricing plus technical support",
      "Define success metrics and scale",
      "Next: alignment meeting, pilot, then expansion",
    ],
  },
];

  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => setCurrentSlide((prev) => Math.min(prev + 1, slides.length - 1));
  const prevSlide = () => setCurrentSlide((prev) => Math.max(prev - 1, 0));

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const slide = slides[currentSlide];
  const Icon = icons[currentSlide];
  const isCover = currentSlide === 0;

  return (
    <div className="relative flex h-screen w-full items-center justify-center overflow-hidden bg-white text-slate-900">
      {isCover ? (
        <div className="absolute inset-0 overflow-hidden bg-white">
          <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-blue-100 blur-3xl" />
          <div className="absolute -left-24 bottom-10 h-72 w-72 rounded-full bg-teal-100 blur-3xl" />
          <div className="absolute right-0 top-0 h-full w-[48%] bg-gradient-to-br from-blue-700 via-blue-600 to-sky-500" />
          <div className="absolute right-[42%] top-0 h-full w-32 -skew-x-[24deg] rounded-l-[4rem] bg-blue-500/90 shadow-2xl" />
          <div className="absolute left-10 top-12 h-3 w-3 rounded-full bg-blue-500" />
          <div className="absolute left-20 top-12 h-3 w-3 rounded-full bg-teal-400" />
          <div className="absolute left-32 top-12 h-3 w-3 rounded-full bg-slate-300" />
          <div className="absolute left-16 top-24 h-px w-28 bg-blue-200" />
          <div className="absolute left-16 top-28 h-px w-16 bg-teal-200" />
        </div>
      ) : (
        <>
          <img
            src={visuals[currentSlide] || visuals[0]}
            alt="Slide background"
            className="absolute h-full w-full object-cover opacity-10"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/92 to-slate-50/80" />
        </>
      )}

      <div className="absolute left-8 top-8 z-20 text-sm font-medium text-slate-500">
        SSL.com x Korsec Proposal
      </div>
      <div className="absolute right-8 top-8 z-20 text-sm font-medium text-slate-500">
        {currentSlide + 1} / {slides.length}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="relative z-10 mx-auto flex h-full w-full max-w-7xl items-center px-8 py-10"
        >
          {isCover ? (
            <div className="grid w-full items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="relative max-w-3xl pt-16">
                <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 ring-1 ring-blue-100">
                  <Handshake className="h-4 w-4" />
                  Strategic Partnership Presentation
                </div>

                <h1 className="max-w-3xl text-5xl font-bold leading-[1.05] tracking-tight text-slate-950 md:text-6xl xl:text-7xl">
                  <span className="text-slate-950">SSL.com x Korsec</span>
                  <br />
                  <span className="text-slate-600">Partnership Proposal</span>
                </h1>

                <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 md:text-xl">
                  Enhancing PKI Capabilities. Increasing Margin. Expanding Revenue.
                </p>

                <p className="mt-10 text-sm font-medium text-slate-400">Presented by: [Name]</p>
              </div>

              <div className="relative flex justify-end">
                <div className="relative w-full max-w-xl">
                  <div className="absolute -left-6 -top-6 h-20 w-20 rounded-3xl bg-white/70 shadow-lg backdrop-blur" />
                  <div className="absolute -bottom-6 -right-6 h-24 w-24 rounded-full bg-teal-300/35 blur-2xl" />
                  <div className="overflow-hidden rounded-[2.25rem] bg-slate-100 p-3 shadow-2xl ring-1 ring-slate-200">
                    <div className="overflow-hidden rounded-[1.75rem]">
                      <img src={visuals[0]} alt="Business meeting visual" className="h-[520px] w-full object-cover" />
                    </div>
                  </div>
                  <div className="absolute -left-10 bottom-10 rounded-[2rem] bg-slate-50/95 px-5 py-4 shadow-xl ring-1 ring-slate-200 backdrop-blur">
                    <div className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-600">Focus</div>
                    <div className="mt-1 text-base font-semibold text-slate-800">Trust. Growth. Partnership.</div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="w-full pt-20">
              <div className="mx-auto max-w-5xl rounded-[2rem] border border-slate-200 bg-slate-50/95 p-10 shadow-2xl backdrop-blur-xl md:p-12">
                <div className="mb-8 flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-100">
                    <Icon className="h-7 w-7" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.22em] text-blue-700">Partnership Presentation</div>
                    <h1 className="mt-1 text-3xl font-bold leading-tight text-slate-950 md:text-4xl">
                      {slide.title}
                    </h1>
                  </div>
                </div>

                <ul className="space-y-4 text-lg leading-8 text-slate-700 md:text-xl">
                  {slide.content.map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-start gap-3"
                  >
                    <span className="mt-3 h-2.5 w-2.5 shrink-0 rounded-full bg-blue-500 ring-2 ring-teal-100" />
                    <span>{item}</span>
                  </motion.li>
                ))}

                {slide.title === "Trusted Root Certificate Authority" && (
                  <div className="mt-10 flex flex-wrap items-center gap-6">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" className="h-8" />
                    <img src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg" className="h-8" />
                    <img src="https://upload.wikimedia.org/wikipedia/commons/a/a0/Mozilla_Firefox_Logo_2019.svg" className="h-8" />
                    <img src="https://upload.wikimedia.org/wikipedia/commons/8/8d/Adobe_Corporate_Logo.png" className="h-8" />
                    <img src="https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg" className="h-8" />
                  </div>
                )}
                </ul>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 items-center gap-4 rounded-2xl bg-slate-50/95 px-4 py-3 shadow-xl ring-1 ring-slate-200 backdrop-blur">
        <button
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          Previous
        </button>
        <button
          onClick={nextSlide}
          disabled={currentSlide === slides.length - 1}
          className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-100 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </div>
  );
}
