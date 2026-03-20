import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import { useSubmitContact } from "@/hooks/useQueries";
import {
  BookOpen,
  Brain,
  ChevronRight,
  ExternalLink,
  FileSpreadsheet,
  Loader2,
  Mail,
  Menu,
  Play,
  Search,
  Sparkles,
  Star,
  Video,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { SiLinkedin, SiWhatsapp } from "react-icons/si";
import { toast } from "sonner";

// ─── Types ───────────────────────────────────────────────────────────────────

type ProjectCat =
  | "Taxation"
  | "Audit"
  | "FP&A"
  | "AI Automation"
  | "Data Architecture"
  | "Featured";

interface Project {
  num: number;
  name: string;
  desc: string;
  highlight: string;
  cat: ProjectCat;
  featured?: boolean;
}

// ─── Data ────────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Showreel", href: "#showreel" },
  { label: "Contact", href: "#contact" },
];

const SKILLS = [
  {
    icon: Brain,
    name: "Google Gemini",
    desc: "Advanced AI reasoning for financial analysis, report generation, and intelligent automation workflows.",
  },
  {
    icon: Sparkles,
    name: "AI Studio",
    desc: "Prompt engineering and model fine-tuning for domain-specific finance and compliance tasks.",
  },
  {
    icon: BookOpen,
    name: "NotebookLM",
    desc: "AI-powered research synthesis for tax law, audit standards, and regulatory documentation.",
  },
  {
    icon: Search,
    name: "Perplexity",
    desc: "Real-time intelligent research for evolving tax policies, financial regulations, and market data.",
  },
  {
    icon: Video,
    name: "Alight Motion",
    desc: "Professional motion graphics and visual storytelling for financial presentations and showreels.",
  },
  {
    icon: FileSpreadsheet,
    name: "Advanced Excel",
    desc: "Expert proficiency in advanced financial modeling, dynamic dashboards, VBA automation, and 100k+ row data engineering.",
  },
];

const CAT_STYLE: Record<ProjectCat, { tag: string; num: string }> = {
  Taxation: { tag: "tag-violet", num: "rgba(167,139,250,0.18)" },
  Audit: { tag: "tag-cyan", num: "rgba(103,232,249,0.18)" },
  "FP&A": { tag: "tag-amber", num: "rgba(252,211,77,0.18)" },
  "AI Automation": { tag: "tag-green", num: "rgba(110,231,183,0.18)" },
  "Data Architecture": { tag: "tag-orange", num: "rgba(253,186,116,0.18)" },
  Featured: { tag: "tag-amber", num: "rgba(252,211,77,0.25)" },
};

const PROJECTS: Project[] = [
  {
    num: 1,
    name: "GST Input Tax Credit Tracker",
    desc: "Automated ITC reconciliation engine with GSTR-2A/2B matching, rule-based mismatch detection, and real-time variance alerts across multiple GSTIN registrations.",
    highlight: "GSTR-2A/2B reconciled",
    cat: "Taxation",
  },
  {
    num: 2,
    name: "TDS Compliance Dashboard",
    desc: "Multi-section TDS tracker covering Sections 194C/194J/194I with deductee-wise breakdowns, challan deposit calendar, and late-fee auto-computation under Section 234E.",
    highlight: "5 TDS sections automated",
    cat: "Taxation",
  },
  {
    num: 3,
    name: "Income Tax Calculator FY 2024-25",
    desc: "Dual-regime comparison tool (Old vs New Tax Regime) with live deduction optimizer under 80C/80D/HRA and precise tax outflow projections including surcharge and cess.",
    highlight: "Old vs New regime optimizer",
    cat: "Taxation",
  },
  {
    num: 4,
    name: "Audit Planning Workpaper",
    desc: "Risk-based audit framework with automated materiality computation, stratified sampling logic, evidence documentation tracker, and CARO reporting checklist.",
    highlight: "Risk-stratified sampling",
    cat: "Audit",
  },
  {
    num: 5,
    name: "13-Week Cash Flow Model",
    desc: "Rolling weekly cash flow projection with inflow/outflow granularity, scenario analysis (base/bull/bear), and a dynamic liquidity stress-test dashboard for CFO review.",
    highlight: "3-scenario stress testing",
    cat: "FP&A",
  },
  {
    num: 6,
    name: "Balance Sheet Automation Engine",
    desc: "Auto-populating balance sheet from raw trial balance input using classification rules, with comparative period analysis, ratio computation, and one-click PDF export.",
    highlight: "Trial balance → BS in seconds",
    cat: "Data Architecture",
  },
  {
    num: 7,
    name: "Direct Tax Liability Model",
    desc: "Income tax computation engine for corporates, HUFs, and individuals with automated deduction mapping, MAT/AMT liability flag, and advance tax installment scheduler.",
    highlight: "Advance tax + MAT/AMT logic",
    cat: "Taxation",
  },
  {
    num: 8,
    name: "Indirect Tax Reconciliation Engine",
    desc: "GST input/output reconciliation system mapping IGST/CGST/SGST across supply types, with RCM liability tracker, monthly return scheduling, and penalty auto-computation.",
    highlight: "RCM + ITC fully mapped",
    cat: "Taxation",
  },
  {
    num: 9,
    name: "Full-Cycle Payroll Processor",
    desc: "End-to-end payroll automation with CTC structuring, statutory deduction engine (PF/ESI/PT), payslip generation, Form-16 Part-A/B, and salary journal entry output.",
    highlight: "Form-16 + journal auto-generated",
    cat: "AI Automation",
  },
  {
    num: 10,
    name: "GST Annual Return Analyzer",
    desc: "AI rule-based GSTR-9 analyzer with automated GSTR-1/3B reconciliation, discrepancy flagging for 100% data coverage, and audit trail documentation for GST officer queries.",
    highlight: "100% data coverage via AI audit",
    cat: "Audit",
  },
  {
    num: 11,
    name: "Working Capital Optimizer",
    desc: "Dynamic working capital cycle analysis with debtor/creditor aging buckets, NWC trend visualization, and actionable recommendations to improve cash conversion cycle.",
    highlight: "CCC improvement tracker",
    cat: "FP&A",
  },
  {
    num: 12,
    name: "Cost-Benefit Analysis Framework",
    desc: "Multi-project CBA model comparing NPV, payback period, and IRR across capex proposals, with sensitivity analysis and executive summary output for board presentations.",
    highlight: "NPV / IRR / Payback compared",
    cat: "FP&A",
  },
  {
    num: 13,
    name: "Tax Compliance Tracker (Multi-Client)",
    desc: "AI-driven multi-client filing deadline automation covering GST, TDS, and Income Tax due dates, with client-wise compliance scorecards, penalty risk flags, and email alert triggers.",
    highlight: "Multi-client deadline automation",
    cat: "AI Automation",
  },
  {
    num: 14,
    name: "5-Year Revenue Forecast Model",
    desc: "Strategic P&L projection using bottom-up and top-down revenue drivers, with scenario modeling (3 cases), board-ready presentation outputs, and variance-to-actuals tracker.",
    highlight: "5-year P&L · 3 scenarios",
    cat: "FP&A",
  },
  {
    num: 15,
    name: "Budget vs Actual Dashboard",
    desc: "Real-time budget monitoring with drill-down variance analysis across cost centres and departments, traffic-light exception alerts, and trend sparklines for monthly review.",
    highlight: "Traffic-light exception alerts",
    cat: "FP&A",
  },
  {
    num: 16,
    name: "Strategic Financial Model (DCF)",
    desc: "Integrated 3-statement DCF model with WACC computation, terminal value analysis, sensitivity tables (revenue growth × EBITDA margin), and equity valuation output.",
    highlight: "DCF + sensitivity analysis",
    cat: "FP&A",
  },
  {
    num: 17,
    name: "Advanced Audit Workpaper (AI-Powered)",
    desc: "AI-generated trial balance analysis workpaper with automated anomaly detection, journal entry testing logic, and management representation letter template auto-fill.",
    highlight: "AI anomaly detection on TB",
    cat: "Audit",
  },
  {
    num: 18,
    name: "Accounts Payable Automation",
    desc: "Invoice processing pipeline with three-way PO matching, vendor aging analysis, early payment discount optimizer, and DPO benchmarking against industry standards.",
    highlight: "3-way PO match automated",
    cat: "AI Automation",
  },
  {
    num: 19,
    name: "Receivables Aging Intelligence",
    desc: "Dynamic debtors aging report with customer-wise AI credit scoring, collection priority matrix, automated dunning letter generation, and DSO trend analytics.",
    highlight: "AI credit scoring + dunning",
    cat: "AI Automation",
  },
  {
    num: 20,
    name: "Financial Ratio Analysis Dashboard",
    desc: "30+ financial ratios dashboard (liquidity, solvency, profitability, efficiency) with industry benchmarking, peer comparison, and YoY trend visualization.",
    highlight: "30+ ratios · peer benchmarked",
    cat: "Data Architecture",
  },
  {
    num: 21,
    name: "Depreciation Engine (All Methods)",
    desc: "Multi-method depreciation calculator supporting SLM, WDV, and Units-of-Production under both Companies Act 2013 and Income Tax Act schedules, with WDV block tracking.",
    highlight: "Companies Act + IT Act schedules",
    cat: "Taxation",
  },
  {
    num: 22,
    name: "Bank Reconciliation Automator",
    desc: "Smart BRS engine with fuzzy-matching algorithms for auto-tagging bank entries vs. book entries, exception flagging for unmatched items, and month-end close report.",
    highlight: "Fuzzy-match auto-tagging",
    cat: "AI Automation",
  },
  {
    num: 23,
    name: "Inventory Valuation Model",
    desc: "FIFO/LIFO/Weighted Average inventory costing with slow-moving and obsolete stock analysis, write-off recommendation engine, and NRV vs cost comparison.",
    highlight: "3 methods · NRV comparison",
    cat: "Data Architecture",
  },
  {
    num: 24,
    name: "Transfer Pricing Analysis Tool",
    desc: "Comparables analysis and TP documentation framework for intra-group transactions under Indian TP regulations (Section 92), with CUP/TNMM method application.",
    highlight: "CUP + TNMM methods",
    cat: "Taxation",
  },
  {
    num: 25,
    name: "MSME Compliance Tracker",
    desc: "MSME payment monitoring tool tracking 45-day payment cycle compliance under MSME Act, Udyam registration tracker, and Section 43B(h) disallowance computation.",
    highlight: "Section 43B(h) disallowance calc",
    cat: "Taxation",
  },
  {
    num: 26,
    name: "AI Expense Classifier",
    desc: "ML-based expense classification engine with multi-level category mapping, policy breach detection, spend analytics dashboard, and anomaly flag for management review.",
    highlight: "ML policy breach detection",
    cat: "AI Automation",
  },
  {
    num: 27,
    name: "Financial Risk Assessment Matrix",
    desc: "Enterprise risk scoring model with heat maps for credit/market/operational risks, risk appetite comparison vs. tolerance levels, and quarterly mitigation tracking.",
    highlight: "Heat-map risk scoring",
    cat: "FP&A",
  },
  {
    num: 28,
    name: "Startup Valuation Model",
    desc: "Multi-method startup valuation framework (DCF, Comparable, Berkus, Scorecard) for seed to Series-B companies, with equity dilution waterfall and cap table modeling.",
    highlight: "DCF + Berkus + cap table",
    cat: "FP&A",
  },
  {
    num: 29,
    name: "Capital Budgeting Suite",
    desc: "Advanced capex decision tool with NPV, IRR, MIRR, Profitability Index, and Monte Carlo simulation (1,000 iterations) for probabilistic ROI risk modelling.",
    highlight: "Monte Carlo · 1k iterations",
    cat: "FP&A",
  },
  {
    num: 30,
    name: "Loan Amortization Scheduler",
    desc: "Flexible loan repayment modeller supporting EMI, bullet, and balloon structures, with prepayment scenario comparisons, effective interest rate, and total cost analysis.",
    highlight: "EMI + bullet + balloon modes",
    cat: "Data Architecture",
  },
  {
    num: 31,
    name: "Investment Portfolio Tracker",
    desc: "Multi-asset portfolio dashboard covering equities, MFs, and bonds with XIRR, allocation heat map, rebalancing alerts, and NIFTY/SENSEX benchmark comparison.",
    highlight: "XIRR + benchmark comparison",
    cat: "Data Architecture",
  },
  {
    num: 32,
    name: "Master Financial Workbook",
    desc: "Engineered a Master Data Architecture handling 100,000+ rows of sales data. Automated dashboards transformed raw transactional data into real-time executive business intelligence with drill-down capability.",
    highlight: "100k+ rows · real-time BI",
    cat: "Featured",
    featured: true,
  },
];

// ─── Reveal Hook ─────────────────────────────────────────────────────────────

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
          obs.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

// ─── Canvas Particle Field ────────────────────────────────────────────────────

function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let W = 0;
    let H = 0;

    interface Dot {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      hue: number;
    }
    let dots: Dot[] = [];

    const resize = () => {
      W = canvas.width = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
      dots = Array.from({ length: 70 }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 1.8 + 0.6,
        hue: Math.random() < 0.5 ? 265 : 190,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      for (const d of dots) {
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < 0 || d.x > W) d.vx *= -1;
        if (d.y < 0 || d.y > H) d.vy *= -1;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle =
          d.hue === 265 ? "rgba(167,139,250,0.7)" : "rgba(103,232,249,0.7)";
        ctx.fill();
      }
      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const dx = dots[i].x - dots[j].x;
          const dy = dots[i].y - dots[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(dots[i].x, dots[i].y);
            ctx.lineTo(dots[j].x, dots[j].y);
            const alpha = (1 - dist / 120) * 0.18;
            ctx.strokeStyle = `rgba(167,139,250,${alpha})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(draw);
    };

    resize();
    draw();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ opacity: 0.55 }}
    />
  );
}

// ─── Cursor Glow ─────────────────────────────────────────────────────────────

function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);
  const handleMove = useCallback((e: MouseEvent) => {
    if (ref.current) {
      ref.current.style.left = `${e.clientX}px`;
      ref.current.style.top = `${e.clientY}px`;
    }
  }, []);
  useEffect(() => {
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [handleMove]);
  return <div ref={ref} className="cursor-glow" />;
}

// ─── Hero Orb ────────────────────────────────────────────────────────────────

function HeroOrb() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <div
        className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full border border-violet/20"
        style={{ animation: "orbit 24s linear infinite" }}
      >
        <div
          className="absolute -top-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full"
          style={{ background: "#a78bfa", boxShadow: "0 0 12px #a78bfa" }}
        />
      </div>
      <div
        className="absolute w-52 h-52 sm:w-72 sm:h-72 rounded-full border border-cyan/20"
        style={{ animation: "orbitReverse 16s linear infinite" }}
      >
        <div
          className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full"
          style={{ background: "#06b6d4", boxShadow: "0 0 10px #06b6d4" }}
        />
      </div>
      <div
        className="absolute w-36 h-36 sm:w-52 sm:h-52 rounded-full border border-violet/15"
        style={{ animation: "orbit 10s linear infinite" }}
      >
        <div
          className="absolute top-0 left-1/4 w-1.5 h-1.5 rounded-full"
          style={{ background: "#a78bfa", boxShadow: "0 0 8px #a78bfa" }}
        />
      </div>
      <div className="relative z-10 flex flex-col items-center">
        <div
          className="w-24 h-24 sm:w-32 sm:h-32 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(124,58,237,0.7) 0%, rgba(6,182,212,0.3) 60%, transparent 100%)",
            boxShadow:
              "0 0 60px rgba(124,58,237,0.5), 0 0 100px rgba(6,182,212,0.2)",
            animation: "pulseGlow 3s ease-in-out infinite",
          }}
        />
        <div className="mt-3 text-center">
          <div className="text-xs font-semibold tracking-[0.2em] text-violet-light/60 uppercase mb-1">
            Finance × AI
          </div>
          <div className="text-xs text-muted-foreground/50">
            Systems Specialist
          </div>
        </div>
      </div>
      {["p1", "p2", "p3", "p4", "p5", "p6"].map((pid, i) => (
        <div
          key={pid}
          className="absolute w-1 h-1 rounded-full opacity-50"
          style={{
            background: i % 2 === 0 ? "#a78bfa" : "#06b6d4",
            top: `${15 + i * 13}%`,
            left: `${10 + i * 14}%`,
            animation: `floatDot ${3 + i * 0.7}s ease-in-out infinite`,
            animationDelay: `${i * 0.5}s`,
          }}
        />
      ))}
    </div>
  );
}

// ─── Nav ─────────────────────────────────────────────────────────────────────

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#07070f]/90 backdrop-blur-xl shadow-2xl shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <button
          type="button"
          onClick={() => handleNav("#home")}
          className="font-display font-extrabold text-sm sm:text-base tracking-[0.15em] uppercase"
          data-ocid="nav.home.link"
        >
          <span className="grad-text">Parth Adesara</span>
        </button>
        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <button
              type="button"
              key={link.href}
              data-ocid={`nav.${link.label.toLowerCase()}.link`}
              onClick={() => handleNav(link.href)}
              className="nav-link px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.label}
            </button>
          ))}
        </nav>
        <button
          type="button"
          data-ocid="nav.contact.button"
          onClick={() => handleNav("#contact")}
          className="hidden md:flex items-center gap-2 btn-grad rounded-full px-5 py-2 text-sm font-semibold"
        >
          Hire Me <ChevronRight className="w-3.5 h-3.5" />
        </button>
        <button
          type="button"
          data-ocid="nav.mobile.toggle"
          className="md:hidden text-foreground p-2"
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Animated gradient bottom border */}
      {scrolled && <div className="nav-grad-border" />}

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#07070f]/95 backdrop-blur-xl border-b border-white/5 overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <button
                  type="button"
                  key={link.href}
                  onClick={() => handleNav(link.href)}
                  className="text-left px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-white/5"
                >
                  {link.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleNav("#contact")}
                className="mt-2 btn-grad rounded-full py-2 text-sm font-semibold"
              >
                Hire Me
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// ─── Section Glow Divider ─────────────────────────────────────────────────────

function GlowDivider() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
          obs.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return <div ref={ref} className="section-divider my-0" />;
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function Hero() {
  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-16"
    >
      {/* Canvas particle field */}
      <ParticleCanvas />

      {/* Ambient blobs */}
      <div className="section-blob-violet w-[600px] h-[600px] top-0 -left-48" />
      <div className="section-blob-cyan w-[500px] h-[500px] bottom-0 -right-48" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[calc(100vh-4rem)] py-20">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-8 text-xs font-semibold tracking-wider uppercase"
              style={{
                background: "rgba(6,182,212,0.1)",
                border: "1px solid rgba(6,182,212,0.25)",
                color: "#67e8f9",
                animation: "badgePulse 2.5s ease-in-out infinite",
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-pulse" />
              Open to Hybrid Work
            </div>

            {/* Name with shimmer */}
            <h1
              className="font-display font-extrabold leading-[0.95] mb-5"
              style={{ fontSize: "clamp(2.8rem, 7vw, 5rem)" }}
            >
              <span className="text-foreground">Parth</span>
              <br />
              <span className="grad-text-shimmer">Adesara</span>
            </h1>

            <div className="font-display font-semibold text-lg sm:text-xl text-violet-light mb-6 tracking-wide">
              Finance Technologist &amp; AI Systems Specialist
            </div>

            <p className="text-muted-foreground text-base sm:text-lg max-w-lg mb-8 leading-relaxed">
              B.Com Graduate &amp; CA Aspirant bridging the gap between
              traditional Taxation / Audit and Cutting-Edge AI Automation.
            </p>

            <div className="flex flex-wrap gap-6 mb-10">
              {[
                { val: "32", label: "Projects" },
                { val: "10×", label: "Productivity" },
                { val: "100k+", label: "Rows Engineered" },
              ].map(({ val, label }) => (
                <div key={label}>
                  <div className="font-display font-extrabold text-2xl grad-text">
                    {val}
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    {label}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <button
                type="button"
                data-ocid="hero.projects.button"
                onClick={() => handleNav("#projects")}
                className="btn-grad rounded-full px-7 py-3 font-semibold text-sm flex items-center gap-2"
              >
                View 32 Projects <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                data-ocid="hero.contact.button"
                onClick={() => handleNav("#contact")}
                className="btn-outline-grad rounded-full px-7 py-3 font-semibold text-sm"
              >
                Get In Touch
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="hidden lg:block h-[520px]"
          >
            <HeroOrb />
          </motion.div>
        </div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Number.POSITIVE_INFINITY }}
      >
        <div
          className="w-px h-10"
          style={{
            background:
              "linear-gradient(to bottom, rgba(124,58,237,0.6), transparent)",
          }}
        />
        <span className="text-xs text-muted-foreground/50 tracking-[0.15em] uppercase">
          Scroll
        </span>
      </motion.div>
    </section>
  );
}

// ─── Section Heading ──────────────────────────────────────────────────────────

function SectionHeading({
  num,
  title,
  subtitle,
}: { num: string; title: string; subtitle?: string }) {
  const ref = useReveal();
  return (
    <div ref={ref} className="reveal relative mb-16">
      <span className="section-num select-none">{num}</span>
      <div className="relative z-10 pt-4">
        <h2 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-foreground leading-tight">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-4 text-muted-foreground text-base sm:text-lg max-w-xl">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}

// ─── About ────────────────────────────────────────────────────────────────────

function About() {
  const leftRef = useReveal();
  const rightRef = useReveal();
  return (
    <section id="about" className="relative py-28 overflow-hidden">
      <div className="section-blob-violet w-[500px] h-[500px] top-0 right-0 opacity-60" />
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          num="01"
          title="About Me"
          subtitle="A hybrid professional redefining what finance looks like in the AI era."
        />
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div ref={leftRef} className="reveal-left space-y-6">
            <p className="text-foreground/90 text-lg leading-relaxed">
              I am a{" "}
              <span className="grad-text font-semibold">
                hybrid professional
              </span>{" "}
              who bridges the gap between traditional accounting and AI
              automation. While others spend days on manual entry, I build AI
              systems to audit 100% of data with{" "}
              <span className="text-violet-light font-semibold">
                10× the speed
              </span>
              .
            </p>
            <p className="text-muted-foreground leading-relaxed">
              My expertise spans Direct &amp; Indirect Taxation, Audit,
              Financial Planning &amp; Analysis, and AI-native workflows using
              Gemini, NotebookLM, and AI Studio. I demonstrated this by
              completing{" "}
              <span className="text-cyan font-semibold">
                10 complex finance projects in 4 hours
              </span>{" "}
              through an integrated AI-human workflow.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              {[
                "CA Aspirant",
                "B.Com Graduate",
                "AI Systems",
                "Taxation",
                "Audit",
                "FP&A",
              ].map((t) => (
                <span
                  key={t}
                  className="tag-violet text-xs font-medium px-3 py-1.5 rounded-full"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div ref={rightRef} className="reveal-right grid grid-cols-2 gap-4">
            {[
              { val: "32", label: "Unique Projects", sub: "Completed" },
              {
                val: "10×",
                label: "Faster Results",
                sub: "Via AI Integration",
              },
              { val: "100k+", label: "Data Rows", sub: "Engineered" },
              { val: "4 hrs", label: "10 Projects", sub: "AI Speed Challenge" },
            ].map(({ val, label, sub }) => (
              <div key={label} className="glass-card rounded-2xl p-6">
                <div className="font-display font-extrabold text-3xl grad-text mb-1">
                  {val}
                </div>
                <div className="text-sm font-semibold text-foreground">
                  {label}
                </div>
                <div className="text-xs text-muted-foreground mt-0.5">
                  {sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── SkillCard ────────────────────────────────────────────────────────────────

function SkillCard({
  skill,
  delay,
}: { skill: (typeof SKILLS)[0]; delay: number }) {
  const Icon = skill.icon;
  const ref = useReveal();
  return (
    <div
      ref={ref}
      className="reveal glass-card rounded-2xl p-6 group"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="flex items-center gap-3 mb-4">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{
            background:
              "linear-gradient(135deg, rgba(124,58,237,0.2), rgba(6,182,212,0.15))",
          }}
        >
          <Icon className="w-5 h-5 text-violet-light" />
        </div>
        <span className="font-display font-bold text-base text-foreground">
          {skill.name}
        </span>
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed">
        {skill.desc}
      </p>
    </div>
  );
}

// ─── Skills ───────────────────────────────────────────────────────────────────

function Skills() {
  return (
    <section id="skills" className="relative py-28 overflow-hidden">
      <div className="section-blob-cyan w-[600px] h-[600px] -top-20 left-1/2 -translate-x-1/2 opacity-40" />
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          num="02"
          title="AI Toolkit"
          subtitle="The cutting-edge stack powering 10× productivity in finance and audit."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILLS.map((skill, i) => (
            <SkillCard key={skill.name} skill={skill} delay={i * 80} />
          ))}
        </div>
        <div className="mt-12 flex flex-wrap gap-3 justify-center">
          {[
            "Financial Modeling",
            "Tax Automation",
            "Audit Systems",
            "AI Prompt Engineering",
            "VBA / Macros",
            "Dashboard Design",
            "Data Architecture",
            "FP&A",
          ].map((s) => (
            <span
              key={s}
              className="skill-pill text-xs font-medium px-4 py-2 rounded-full text-foreground/80"
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── ProjectCard ──────────────────────────────────────────────────────────────

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useReveal();
  const { tag, num: numColor } = CAT_STYLE[project.cat];
  return (
    <div
      ref={ref}
      data-ocid={`projects.item.${index + 1}`}
      className="reveal glass-card rounded-2xl p-5 group flex flex-col"
      style={{ transitionDelay: `${(index % 6) * 60}ms` }}
    >
      <div className="flex items-start justify-between mb-3">
        <span
          className="font-display font-extrabold text-3xl leading-none"
          style={{ color: numColor }}
        >
          {String(project.num).padStart(2, "0")}
        </span>
        <span
          className={`${tag} text-xs font-medium px-2.5 py-1 rounded-full flex-shrink-0`}
        >
          {project.cat}
        </span>
      </div>
      <h3 className="font-display font-bold text-sm text-foreground mb-2 leading-snug">
        {project.name}
      </h3>
      <p className="text-xs text-muted-foreground leading-relaxed flex-1 line-clamp-3">
        {project.desc}
      </p>
      <div className="mt-3 pt-3 border-t border-white/5 flex items-center gap-1.5">
        <Zap
          className="w-3 h-3 flex-shrink-0"
          style={{
            color: numColor.replace("0.18", "0.9").replace("0.25", "0.9"),
          }}
        />
        <span
          className="text-xs font-medium"
          style={{
            color: numColor.replace("0.18", "0.85").replace("0.25", "0.85"),
          }}
        >
          {project.highlight}
        </span>
      </div>
    </div>
  );
}

// ─── Projects ─────────────────────────────────────────────────────────────────

function Projects() {
  const featured = PROJECTS.find((p) => p.featured)!;
  const rest = PROJECTS.filter((p) => !p.featured);
  const featRef = useReveal();

  return (
    <section id="projects" className="relative py-28 overflow-hidden">
      <div className="section-blob-violet w-[600px] h-[600px] bottom-0 -right-48 opacity-50" />
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          num="03"
          title="32 Projects"
          subtitle="From tax models and audit logic to strategic forecasting and AI automation — built in record time."
        />

        {/* Category legend */}
        <div className="flex flex-wrap gap-2 mb-8">
          {(
            Object.entries(CAT_STYLE) as [
              ProjectCat,
              { tag: string; num: string },
            ][]
          )
            .filter(([k]) => k !== "Featured")
            .map(([cat, { tag }]) => (
              <span
                key={cat}
                className={`${tag} text-xs font-medium px-3 py-1 rounded-full`}
              >
                {cat}
              </span>
            ))}
        </div>

        {/* Featured card */}
        <div ref={featRef} className="reveal mb-10">
          <div className="glass-card-featured rounded-3xl p-8 sm:p-10 relative overflow-hidden">
            <div
              className="absolute top-0 right-0 w-64 h-64 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 70%)",
                transform: "translate(30%,-30%)",
              }}
            />
            <div className="relative z-10">
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <span className="tag-amber text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5">
                  <Star className="w-3 h-3" /> Featured · Project 32
                </span>
                <span className="tag-orange text-xs font-medium px-3 py-1.5 rounded-full">
                  Data Architecture
                </span>
              </div>
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl grad-text-shimmer mb-4">
                {featured.name}
              </h3>
              <p className="text-muted-foreground text-base sm:text-lg leading-relaxed max-w-2xl mb-6">
                {featured.desc}
              </p>
              <div className="flex flex-wrap gap-4">
                {[
                  "100,000+ Rows",
                  "Real-time Dashboards",
                  "Master Data Architecture",
                  "Executive BI",
                ].map((f) => (
                  <span
                    key={f}
                    className="flex items-center gap-1.5 text-xs text-violet-light"
                  >
                    <Zap className="w-3 h-3" />
                    {f}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Speed feat banner */}
        <div
          className="reveal mb-10 rounded-2xl overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, rgba(124,58,237,0.1), rgba(6,182,212,0.08))",
            border: "1px solid rgba(124,58,237,0.2)",
          }}
        >
          <div className="px-8 py-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Zap className="w-5 h-5 text-violet-light" />
              <span className="font-display font-bold text-foreground">
                AI Speed Challenge
              </span>
            </div>
            <p className="text-muted-foreground text-sm">
              Demonstrated{" "}
              <span className="text-violet-light font-semibold">
                10× productivity
              </span>{" "}
              by completing 10 complex finance projects in 4 hours through an
              integrated AI-human workflow.
            </p>
          </div>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {rest.map((project, i) => (
            <ProjectCard key={project.num} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Showreel ─────────────────────────────────────────────────────────────────

function Showreel() {
  const ref = useReveal();
  return (
    <section id="showreel" className="relative py-28 overflow-hidden">
      <div className="section-blob-violet w-[700px] h-[700px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-30" />
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          num="04"
          title="Showreel"
          subtitle="A 60-second showcase of AI-driven finance workflows and Project 32 in action."
        />
        <div ref={ref} className="reveal">
          <div
            className="relative rounded-3xl overflow-hidden flex items-center justify-center"
            style={{
              aspectRatio: "16/9",
              background: "rgba(255,255,255,0.02)",
              border: "1px solid rgba(124,58,237,0.25)",
              boxShadow:
                "0 0 60px rgba(124,58,237,0.1), 0 0 120px rgba(6,182,212,0.05)",
            }}
          >
            <div
              className="absolute top-0 left-0 w-32 h-32"
              style={{
                background:
                  "radial-gradient(circle, rgba(124,58,237,0.2) 0%, transparent 70%)",
                transform: "translate(-30%,-30%)",
              }}
            />
            <div
              className="absolute bottom-0 right-0 w-32 h-32"
              style={{
                background:
                  "radial-gradient(circle, rgba(6,182,212,0.15) 0%, transparent 70%)",
                transform: "translate(30%,30%)",
              }}
            />
            <div className="relative z-10 flex flex-col items-center gap-5 text-center px-8">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(124,58,237,0.5), rgba(6,182,212,0.3))",
                  border: "1px solid rgba(124,58,237,0.4)",
                  boxShadow: "0 0 30px rgba(124,58,237,0.3)",
                  animation: "pulseGlow 2.5s ease-in-out infinite",
                }}
              >
                <Play className="w-7 h-7 text-white ml-0.5" />
              </div>
              <div>
                <p className="font-display font-bold text-lg text-foreground mb-1">
                  Showreel Coming Soon
                </p>
                <p className="text-sm text-muted-foreground">
                  60-second video showcasing AI app workflows and Project 32
                  dashboard
                </p>
              </div>
              <span className="tag-cyan text-xs font-medium px-3 py-1.5 rounded-full">
                YouTube link to be added
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Contact ──────────────────────────────────────────────────────────────────

function Contact() {
  const formRef = useReveal();
  const infoRef = useReveal();
  const { mutate: submitContact, isPending } = useSubmitContact();
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all fields.");
      return;
    }
    submitContact(
      { name: form.name, email: form.email, message: form.message },
      {
        onSuccess: () => {
          toast.success("Message sent! I'll get back to you soon.");
          setForm({ name: "", email: "", message: "" });
        },
        onError: () => toast.error("Failed to send. Please try again."),
      },
    );
  };

  return (
    <section id="contact" className="relative py-28 overflow-hidden">
      <div className="section-blob-cyan w-[500px] h-[500px] bottom-0 left-0 opacity-40" />
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading
          num="05"
          title="Let's Talk"
          subtitle="Ready to bring AI-powered finance to your team? Reach out."
        />
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <div ref={infoRef} className="reveal-left space-y-8">
            <p className="text-muted-foreground text-base leading-relaxed">
              Whether you need AI automation for audit workflows, tax compliance
              systems, or strategic financial modeling — I build systems that
              deliver results at 10× the speed.
            </p>
            <div className="space-y-4">
              {[
                {
                  icon: Mail,
                  label: "Email",
                  value: "parthschool850@gmail.com",
                  href: "mailto:parthschool850@gmail.com",
                },
                {
                  icon: SiWhatsapp,
                  label: "WhatsApp",
                  value: "+91 99783 77331",
                  href: "https://wa.me/919978377331",
                },
                {
                  icon: SiLinkedin,
                  label: "LinkedIn",
                  value: "parth-soni-798780351",
                  href: "https://www.linkedin.com/in/parth-soni-798780351",
                },
              ].map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid={`contact.${label.toLowerCase()}.link`}
                  className="flex items-center gap-4 glass-card rounded-2xl p-4 group"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(124,58,237,0.2), rgba(6,182,212,0.15))",
                    }}
                  >
                    <Icon className="w-5 h-5 text-violet-light" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-muted-foreground mb-0.5">
                      {label}
                    </div>
                    <div className="text-sm text-foreground font-medium truncate group-hover:text-violet-light transition-colors">
                      {value}
                    </div>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-muted-foreground/40 ml-auto flex-shrink-0" />
                </a>
              ))}
            </div>
            <div className="flex items-center gap-3 pt-4">
              <a
                href="https://www.linkedin.com/in/parth-soni-798780351"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full flex items-center justify-center btn-outline-grad"
                aria-label="LinkedIn"
              >
                <SiLinkedin className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/919978377331"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full flex items-center justify-center btn-outline-grad"
                aria-label="WhatsApp"
              >
                <SiWhatsapp className="w-4 h-4" />
              </a>
              <a
                href="mailto:parthschool850@gmail.com"
                className="w-10 h-10 rounded-full flex items-center justify-center btn-outline-grad"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div ref={formRef} className="reveal-right">
            <form
              onSubmit={handleSubmit}
              data-ocid="contact.modal"
              className="glass-card rounded-3xl p-8 space-y-5"
            >
              <div className="space-y-2">
                <Label
                  htmlFor="contact-name"
                  className="text-sm text-muted-foreground"
                >
                  Your Name
                </Label>
                <Input
                  id="contact-name"
                  data-ocid="contact.input"
                  placeholder="Full name"
                  value={form.name}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, name: e.target.value }))
                  }
                  className="bg-white/[0.03] border-white/10 focus:border-violet/50 rounded-xl h-11"
                />
              </div>
              <div className="space-y-2">
                <Label
                  htmlFor="contact-email"
                  className="text-sm text-muted-foreground"
                >
                  Email Address
                </Label>
                <Input
                  id="contact-email"
                  type="email"
                  data-ocid="contact.input"
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, email: e.target.value }))
                  }
                  className="bg-white/[0.03] border-white/10 focus:border-violet/50 rounded-xl h-11"
                />
              </div>
              <div className="space-y-2">
                <Label
                  htmlFor="contact-message"
                  className="text-sm text-muted-foreground"
                >
                  Message
                </Label>
                <Textarea
                  id="contact-message"
                  data-ocid="contact.textarea"
                  placeholder="Tell me about your project..."
                  rows={4}
                  value={form.message}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, message: e.target.value }))
                  }
                  className="bg-white/[0.03] border-white/10 focus:border-violet/50 rounded-xl resize-none"
                />
              </div>
              <button
                type="submit"
                data-ocid="contact.submit_button"
                disabled={isPending}
                className="btn-grad w-full rounded-xl py-3 font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Sending...
                  </>
                ) : (
                  <>
                    Send Message <ChevronRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  const year = new Date().getFullYear();
  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <footer className="relative pt-16 pb-8 overflow-hidden">
      <GlowDivider />
      <div className="max-w-7xl mx-auto px-6 pt-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-10">
          <div>
            <div className="font-display font-extrabold text-xl grad-text mb-2">
              Parth Adesara
            </div>
            <div className="text-sm text-muted-foreground">
              Finance Technologist · CA Aspirant · AI Systems Specialist
            </div>
            <div className="text-xs text-muted-foreground/50 mt-1">
              Open to Hybrid Work · Mumbai · Ahmedabad · Rajkot
            </div>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="https://www.linkedin.com/in/parth-soni-798780351"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full flex items-center justify-center btn-outline-grad"
              aria-label="LinkedIn"
            >
              <SiLinkedin className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://wa.me/919978377331"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full flex items-center justify-center btn-outline-grad"
              aria-label="WhatsApp"
            >
              <SiWhatsapp className="w-3.5 h-3.5" />
            </a>
            <a
              href="mailto:parthschool850@gmail.com"
              className="w-9 h-9 rounded-full flex items-center justify-center btn-outline-grad"
              aria-label="Email"
            >
              <Mail className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 mb-8">
          {NAV_LINKS.map((link) => (
            <button
              key={link.href}
              type="button"
              onClick={() => handleNav(link.href)}
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.label}
            </button>
          ))}
        </div>
        <div className="grad-divider mb-6" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground/50">
          <span>© {year} Parth Adesara. All rights reserved.</span>
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-muted-foreground transition-colors"
          >
            Built with ♥ using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <>
      <Toaster />
      <CursorGlow />
      <Nav />
      <main>
        <Hero />
        <GlowDivider />
        <About />
        <GlowDivider />
        <Skills />
        <GlowDivider />
        <Projects />
        <GlowDivider />
        <Showreel />
        <GlowDivider />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
