"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Mail, Linkedin, Github, Globe, Rocket, TrendingUp, Brain, LineChart, GraduationCap, Building2, Download } from "lucide-react";
import Image from "next/image";


/**
 * Personal Brand Website – Francis
 * Stack: React + Tailwind + shadcn/ui + framer-motion
 * Single-file component. Plug into a Next.js/React app and render as the default export.
 * Replace placeholders (avatar, resume link, project links, socials) with your real assets.
 */

const projects = [
  {
    title: "FinDash — KPI Dashboard",
    blurb: "Built a finance dashboard (MRR, CAC, LTV, churn). Cut weekly reporting time from 2h → 15min.",
    tags: ["React", "APIs", "Data Viz"],
    link: "https://github.com/victoriafranciss/findash",
  },
  {
    title: "Credit Risk Sandbox",
    blurb: "Prototype scoring with behavioral features and SHAP explainability. Initial AUC: 0.76.",
    tags: ["Python", "XGBoost", "SHAP"],
    link: "https://github.com/victoriafranciss/credit-risk-sandbox",
  },
  {
    title: "Unit Economics Toolkit",
    blurb: "CAC/LTV, payback, and pricing sensitivity template. Adopted by 3 internal teams.",
    tags: ["Finance", "Modeling"],
    link: "https://github.com/victoriafranciss/unit-econ-toolkit",
  },
];

const experience = [
  {
    role: "Finance & Accounting Intern",
    company: "Yuhu.mx",
    period: "August 2025 – Present",
    bullets: [
      "Ejemplo: Automatizé reportes semanales (↓ 2h → 20min).",
      "Ejemplo: Análisis de cohortes para churn/ARPU por segmento.",
      "Ejemplo: Soporte a scorecards (features, validación, monitoreo).",
    ],
    tags: ["Dashboards", "Cohorts", "Risk"],
  },
  {
    role: "Proyecto Académico / Voluntariado",
    company: "Universidad / Club de Finanzas",
    period: "Mes Año – Mes Año",
    bullets: [
      "Ejemplo: Modelo de unit economics (CAC/LTV, payback).",
      "Ejemplo: Sensibilidades de pricing por canal.",
    ],
    tags: ["Unit Economics", "Pricing"],
  },
];
const certifications = [
  { name: "Nombre del Certificado", org: "Organización", year: "Año", link: "https://link-opcional" },
  { name: "Otro Certificado", org: "Organización", year: "Año", link: "https://link-opcional" },
];
const skills = [
  "Finance Fundamentals", "Unit Economics (CAC/LTV)", "Cohort Analysis",
  "Credit Risk (básico)", "Excel/Sheets", "SQL", "Python (pandas)",
  "React (básico)", "Data Viz"
];


export default function PersonalBrandSite() {
  const [email, setEmail] = useState("");

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100">
      {/* Nav */}
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-slate-900/70 border-b border-slate-800">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
<div className="flex items-center gap-2">
  <Avatar className="h-10 w-10 ring-2 ring-slate-700">
    <AvatarImage src="/photos/headshot.jpg" alt="Francis avatar" />
    <AvatarFallback>F</AvatarFallback>
  </Avatar>
  <span className="text-lg font-bold text-white">Francis</span>
</div>

          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm text-slate-300">
  <a href="#about" className="hover:text-white">About</a>
  <a href="#work" className="hover:text-white">Projects</a>
  <a href="#writing" className="hover:text-white">Writing</a>
  <a href="#experience" className="hover:text-white">Experience</a>
  <a href="#certs" className="hover:text-white">Certifications</a>
  <a href="#skills" className="hover:text-white">Skills</a>
  <a href="#contact" className="hover:text-white">Contact</a>
</nav>

          <div className="flex items-center gap-2">
            <Button size="sm" variant="secondary" className="bg-white/10 hover:bg-white/20" asChild>
  <a href="https://www.linkedin.com/in/TU-USUARIO" target="_blank" rel="noopener">
    <Download className="mr-2 h-4 w-4" /> LinkedIn
  </a>
</Button>

            <Button className="bg-indigo-500 hover:bg-indigo-600" asChild>
  <a href="mailto:victoriafranciss@hotmail.com?subject=Intro%20call&body=Hi%20Francis,%20I%27d%20love%20to%20connect%20about...">
  Contact me
</a>

</Button>

          </div>
        </div>
      </header>

      {/* Hero */}
<section className="mx-auto max-w-6xl px-4 pt-14 pb-2">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Badge className="mb-4 bg-emerald-600/20 text-emerald-300 border-emerald-700">Fintech • Data-Driven • Builder</Badge>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
  Victoria Francis — <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-emerald-300">
    Finance Student & Fintech Intern
  </span>
</h1>

<p className="mt-5 text-lg text-slate-300 max-w-xl">
  I design and execute finance solutions with a product mindset. I focus on data, unit economics, and informed decisions that accelerate growth.
</p>

<div className="mt-6 flex flex-wrap gap-3">
  <Button className="bg-indigo-500 hover:bg-indigo-600" asChild>
    <a href="mailto:victoriafranciss@hotmail.com?subject=Intro%20call&body=Hi%20Francis,%20I%27d%20love%20to%20connect%20about...">
      Contact me
    </a>
  </Button>

  <Button variant="outline" className="border-slate-700 text-slate-200 hover:bg-white/10" asChild>
    <a href="#work">See projects</a>
  </Button>
</div>


<div className="mt-6 flex items-center gap-4 text-slate-400">
  <a
    href="www.linkedin.com/in/victoria-franciss"

    target="_blank" rel="noopener"
    className="hover:text-white flex items-center gap-2"
  >
    <Linkedin className="h-4 w-4" /> LinkedIn
  </a>

  <a
    href="https://github.com/victoriafranciss"
    target="_blank" rel="noopener"
    className="hover:text-white flex items-center gap-2"
  >
    <Github className="h-4 w-4" /> GitHub
  </a>

  <a
    href="https://substack.com/@victoriafrancis"
    target="_blank" rel="noopener"
    className="hover:text-white flex items-center gap-2"
  >
    <Globe className="h-4 w-4" /> Blog
  </a>
</div>

          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
<Card className="bg-white/5 border-slate-800">
  <CardHeader>
    <CardTitle className="flex items-center gap-2">
      <TrendingUp className="h-5 w-5 text-emerald-300" />
      Value Proposition
    </CardTitle>
  </CardHeader>

  <CardContent className="space-y-4 text-slate-300">
    <div className="grid sm:grid-cols-2 gap-4">
      <ValuePill
        icon={<Brain className="h-4 w-4" />}
        title="Analysis"
        desc="Models and data for no-fluff decisions."
      />
      <ValuePill
        icon={<LineChart className="h-4 w-4" />}
        title="Impact"
        desc="Clear KPIs: MRR, CAC, LTV, churn."
      />
      <ValuePill
        icon={<Building2 className="h-4 w-4" />}
        title="Fintech"
        desc="Product, risk, and sustainable growth."
      />
      <ValuePill
        icon={<GraduationCap className="h-4 w-4" />}
        title="Learning"
        desc="Fast iteration + real feedback."
      />
    </div>

    <Separator className="bg-slate-800" />

    <p className="text-sm text-slate-400">
      Available for internships, part-time roles, and freelance projects.
    </p>
  </CardContent>
</Card>

          </motion.div>
        </div>
      </section>

<div className="flex flex-col lg:flex-row items-center gap-8">
  {/* Texto y CTA */}
  <div className="flex-1">
    {/* ...tu título, descripción y botones... */}
  </div>
</div>

      {/* About */}
      <section id="about" className="mx-auto max-w-6xl px-4 pt-2 pb-4">
        <div className="grid lg:grid-cols-3 gap-6">
          <Card className="bg-white/5 border-slate-800 lg:col-span-2">
<CardHeader className="text-center">
  <CardTitle className="text-2xl md:text-3xl">About Me</CardTitle>
</CardHeader>

<CardContent className="p-5 md:p-6">
  <div className="mx-auto max-w-3xl flex flex-col items-center text-center gap-">
    <Image
      src="/photos/headshot.jpg"
      alt="Francis headshot"
      width={190}
      height={230}
      className="rounded-xl border border-slate-700 shadow-sm"
    />
    <p className="text-slate-200 text-lg md:text-xl leading-8">
      I’m a Finance & Banking student, entrepreneur, and fintech intern. I’m obsessed with
      data-driven decisions and building products that actually move the needle. I’ve worked on
      risk models, cohort analysis, and dashboards that clarify business behavior.
    </p>
  </div>
</CardContent>


          </Card>
          <Card className="bg-white/5 border-slate-800">
  <CardHeader>
    <CardTitle>Highlights</CardTitle>
  </CardHeader>
  <CardContent className="space-y-3">
    <HighlightItem title="Unit Economics" desc="Frameworks to evaluate pricing, CAC/LTV, and efficiency." />
    <HighlightItem title="Credit Risk" desc="Scorecard sandbox with behavioral features and explainability." />
    <HighlightItem title="Data Storytelling" desc="Executive narratives focused on impact and trade-offs." />
    <HighlightItem title="Automation" desc="Recurring reports and checks; reduced manual ops time." />
  </CardContent>
</Card>

        </div>
      </section>

      {/* Work / Projects */}
      <section id="work" className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex items-end justify-between mb-4">
          <h2 className="text-2xl font-bold">Projects</h2>
          <Tabs defaultValue="all" className="w-auto">
            <TabsList className="bg-white/10">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="data">Data</TabsTrigger>
              <TabsTrigger value="finance">Finance</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((p, i) => (
            <motion.a
              key={i}
              href={p.link}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <Card className="h-full bg-white/5 border-slate-800 hover:bg-white/10 transition">
                <CardHeader>
                  <CardTitle className="text-lg">{p.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-300 text-sm">{p.blurb}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <Badge key={t} variant="secondary" className="bg-white/10 border-slate-700">{t}</Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.a>
          ))}
        </div>
      </section>

      {/* Writing */}
      <section id="writing" className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex items-end justify-between mb-4">
          <h2 className="text-2xl font-bold">Writing</h2>
          <span className="text-sm text-slate-400">Ideas, essays, and playbooks</span>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          <PostCard title="Cómo pienso en CAC/LTV en fintech early-stage" tag="Playbook" />
          <PostCard title="Storytelling con métricas: guía para founders" tag="Essay" />
          <PostCard title="Riesgo de crédito sin drama: lo mínimo viable" tag="Framework" />
        </div>
      </section>

      {/* CTA / Newsletter */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <Card className="bg-indigo-600/10 border-indigo-800">
          <CardContent className="py-7 md:py-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl md:text-2xl font-semibold">Newsletter: data-driven decisions</h3>
              <p className="text-slate-300 text-sm mt-1">1–2 emails/month with frameworks, templates, and fintech learnings.</p>
            </div>
            <form className="flex w-full md:w-auto gap-3" onSubmit={(e) => e.preventDefault()}>
              <Input
                type="email"
                placeholder="tu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-white/5 border-slate-700 placeholder:text-slate-400"
              />
              <Button className="bg-indigo-500 hover:bg-indigo-600">Subscribe</Button>
            </form>
          </CardContent>
        </Card>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="bg-white/5 border-slate-800">
            <CardHeader>
              <CardTitle>Contact</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-slate-300">
              <p>Have a project, internship, or idea? Let’s talk.</p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button variant="outline" className="border-slate-700 hover:bg-white/10" asChild>
                  <a href="mailto:victoriafranciss@hotmail.com"><Mail className="mr-2 h-4 w-4"/> Email</a>
                </Button>
<Button variant="outline" className="border-slate-700 hover:bg-white/10" asChild>
  <a href="www.linkedin.com/in/victoria-franciss" target="_blank" rel="noopener">
    <Linkedin className="mr-2 h-4 w-4" /> LinkedIn
  </a>
</Button>

<Button variant="outline" className="border-slate-700 hover:bg-white/10" asChild>
  <a href="https://github.com/victoriafranciss" target="_blank" rel="noopener">
    <Github className="mr-2 h-4 w-4" /> GitHub
  </a>
</Button>

              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/5 border-slate-800">
            <CardHeader>
              <CardTitle>Credenciales rápidas</CardTitle>
            </CardHeader>
            <CardContent className="grid sm:grid-cols-2 gap-4 text-sm">
              <QuickFact label="Role" value="Finance & Banking Student" />
              <QuickFact label="Current" value="Finance & Accounting Intern (Fintech)" />
              <QuickFact label="Interests" value="Fintech, AI, Data-Driven Decisions" />
              <QuickFact label="Location" value="México" />
            </CardContent>
          </Card>
        </div>
      </section>

      <footer className="border-t border-slate-800">
        <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-slate-500 flex flex-col md:flex-row items-center justify-between gap-3">
          <span>© {new Date().getFullYear()} Francis. All rights reserved.</span>
          <div className="flex items-center gap-4">
            <a className="hover:text-slate-300" href="#">Privacy</a>
            <a className="hover:text-slate-300" href="#">Imprint</a>
          </div>
        </div>
      </footer>
    </div>
  );
}


function ValuePill({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="p-2 rounded-xl bg-white/10 text-indigo-200">{icon}</div>
      <div>
        <div className="font-semibold">{title}</div>
        <div className="text-sm text-slate-400">{desc}</div>
      </div>
    </div>
  );
}

function HighlightItem({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="p-3 rounded-xl bg-white/5 border border-slate-800">
      <div className="font-medium">{title}</div>
      <div className="text-slate-400 text-sm">{desc}</div>
    </div>
  );
}

function PostCard({ title, tag }: { title: string; tag: string }) {
  return (
    <Card className="bg-white/5 border-slate-800 hover:bg-white/10 transition">
      <CardHeader className="space-y-1">
        <CardTitle className="text-base">{title}</CardTitle>
        <Badge variant="secondary" className="w-fit bg-white/10 border-slate-700">{tag}</Badge>
      </CardHeader>
      <CardContent>
        <p className="text-slate-400 text-sm">Borrador. Pronto publico el artículo completo.</p>
      </CardContent>
    </Card>
  );
}

function QuickFact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-slate-400">{label}</div>
      <div className="font-medium">{value}</div>
    </div>
  );
}
