"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { SiteShell } from "./_components/site-shell";

const stats = [
  { target: 50, prefix: "+", suffix: "", label: "Projets realises" },
  { target: 30, prefix: "+", suffix: "", label: "Clients satisfaits" },
  { target: 5, prefix: "+", suffix: "", label: "Annees d'experience" },
  { target: 100, prefix: "", suffix: "%", label: "Engagement qualite" },
];

const services = [
  {
    title: "Maisons conteneurs",
    copy: "Maisons modernes, confortables et durables pour un habitat unique.",
    image: "/image/maison_conteneur2.jpeg",
  },
  {
    title: "Bureaux modulaires",
    copy: "Espaces de travail rapides a deployer pour entreprises et organisations.",
    image: "/image/bureau_conteneur_avec_esclier.jpeg",
  },
  {
    title: "Bases de vie",
    copy: "Solutions completes pour vos chantiers et sites techniques.",
    image: "/image/base_vie_conteneur.jpeg",
  },
];

const whyUs = [
  { title: "Rapide", copy: "Conception et livraison dans des delais optimises." },
  { title: "Economique", copy: "Solutions intelligentes pour reduire les couts globaux." },
  { title: "Transportable", copy: "Modules faciles a acheminer et installer sur site." },
  { title: "Sur mesure", copy: "Configurations adaptees a vos besoins et votre budget." },
];

const projects = [
  { src: "/image/hero-agds.png", label: "Villa conteneur premium" },
  { src: "/image/maison_conteneur2.jpeg", label: "Maison conteneur familiale" },
  { src: "/image/maison_conteneur3.jpeg", label: "Habitat modulaire moderne" },
  { src: "/image/bureau_contenur6.jpeg", label: "Bureau modulaire" },
  { src: "/image/interieur_conteneur.jpeg", label: "Interieur amenage" },
  { src: "/image/base_vie2_conteneur.jpeg", label: "Base de vie chantier" },
  { src: "/image/bureau_conteneur_avec_esclier.jpeg", label: "Bureaux avec acces exterieur" },
  { src: "/image/base_vie_conteneur.jpeg", label: "Module base vie" },
  { src: "/image/base_vie3_conteneur.jpeg", label: "Bloc vie multi-usage" },
  { src: "/image/toilette_conteneur%20.jpeg", label: "Sanitaire modulaire" },
  { src: "/image/realisation_image_10.jpg", label: "Hangar metallique et structure acier" },
  { src: "/image/realisation_image_11.jpg", label: "Atelier technique modulaire" },
  { src: "/image/realisation_image_14.jpeg", label: "Projet mixte conteneur et metal" },
  { src: "/image/realisation_image_15.jpeg", label: "Module commercial" },
  { src: "/image/realisation_image_16.jpeg", label: "Amenagement sur site" },
];

const processSteps = [
  { step: "01", title: "Conception", copy: "Etude du besoin, plans et proposition technique." },
  { step: "02", title: "Fabrication", copy: "Transformation en atelier avec controles qualite." },
  { step: "03", title: "Livraison", copy: "Transport securise et coordination logistique." },
  { step: "04", title: "Installation", copy: "Mise en place sur site et finitions operationnelles." },
];

const blogPosts = [
  {
    title: "Avantages des maisons conteneurs au Mali",
    copy: "Pourquoi le modulaire accelere les projets residentiels.",
    image: "/image/maison_conteneur3.jpeg",
  },
  {
    title: "Guide conseil pour construire avec des conteneurs",
    copy: "Les decisions qui changent la qualite finale.",
    image: "/image/bureau_conteneur_avec_esclier.jpeg",
  },
  {
    title: "Tendances AGDS et architecture modulaire",
    copy: "Comment allier design moderne et execution terrain.",
    image: "/image/base_vie3_conteneur.jpeg",
  },
];

const WHATSAPP_NUMBER = "22370371587";
const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 as const },
  transition: { duration: 0.5 },
};

const staggerGrid = {
  whileInView: {
    transition: { staggerChildren: 0.08, delayChildren: 0.04 },
  },
  viewport: { once: true, amount: 0.15 as const },
};

const fadeItem = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.42 },
};

export default function Home() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [animatedStats, setAnimatedStats] = useState<number[]>(
    stats.map(() => 0),
  );
  const [contactForm, setContactForm] = useState({
    name: "",
    phone: "",
    email: "",
    project: "",
    message: "",
  });

  useEffect(() => {
    let frameId = 0;
    const durationMs = 1400;
    const startedAt = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - startedAt) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedStats(stats.map((item) => Math.round(item.target * eased)));

      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, []);

  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}`;

  async function handleContactSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contactForm),
      });
      const data = (await response.json()) as { ok?: boolean; message?: string };
      if (!response.ok || !data.ok) {
        throw new Error(data.message || "Envoi impossible");
      }
      setSubmitMessage("Demande envoyee. Nous vous recontactons rapidement.");
      setContactForm({ name: "", phone: "", email: "", project: "", message: "" });
    } catch {
      setSubmitMessage("Erreur temporaire. Essayez WhatsApp pour une reponse immediate.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <SiteShell>
      <motion.section id="accueil" className="pb-20 pt-4 md:pb-24 md:pt-6" {...fadeUp}>
        <div className="container-app">
          <div className="rounded-[20px] bg-[linear-gradient(135deg,#0b1b2b_0%,#13293d_55%,#0b1b2b_100%)] p-5 pb-9 shadow-[var(--shadow-hover)] md:p-8 md:pb-12">
            <div className="grid items-center gap-6 md:grid-cols-[.95fr_1.05fr]">
              <div className="max-w-xl">
                <h1 className="text-[38px] font-bold leading-[1.05] text-white md:text-[56px]">
                  Construisez{" "}
                  <span className="text-primary">plus vite, moins cher</span> avec les
                  conteneurs modulaires
                </h1>
                <p className="mt-6 text-base text-white/85">
                  Une approche plus nette et professionnelle: texte clair d un cote,
                  photo hero propre de l autre.
                </p>
                <div className="mt-6 flex flex-wrap gap-4">
                  <a
                    href="#devis"
                    className="rounded-[12px] bg-primary px-6 py-3 text-sm font-semibold text-white shadow-[var(--shadow-soft)] transition hover:translate-y-[-1px] hover:shadow-[var(--shadow-hover)]"
                  >
                    Demander un devis
                  </a>
                  <a
                    href="#projets"
                    className="rounded-[12px] border border-white/45 px-6 py-3 text-sm font-semibold text-white transition hover:translate-y-[-1px] hover:bg-white/10"
                  >
                    Voir nos projets
                  </a>
                </div>
              </div>
              <div className="relative overflow-hidden rounded-[20px] border border-white/20">
                <Image
                  src="/image/hero-agds.png"
                  alt="Maison conteneur AGDS"
                  width={1200}
                  height={900}
                  className="h-[420px] w-full object-cover object-center"
                  priority
                />
                <div className="absolute right-4 top-4 rounded-full bg-white px-4 py-2 text-sm font-semibold text-dark shadow-[var(--shadow-soft)]">
                  Bamako, Missabougou (derriere l Hopital du Mali) 🇲🇱
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-[-40px] rounded-[20px] bg-dark p-8 shadow-[var(--shadow-hover)] md:mt-[-52px]">
            <div className="grid gap-6 md:grid-cols-4">
              {stats.map((stat, idx) => (
                <article key={stat.label} className="text-center md:text-left">
                  <p className="text-3xl font-bold text-white">
                    {stat.prefix}
                    {animatedStats[idx]}
                    {stat.suffix}
                  </p>
                  <p className="mt-2 text-sm text-white/80">{stat.label}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section id="solutions" className="section-app pt-2" {...fadeUp}>
        <div className="container-app">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[.18em] text-primary">
              Nos solutions
            </p>
            <h2 className="mt-3 text-[32px] font-semibold leading-tight text-text-primary md:text-[40px]">
              Des solutions adaptees a tous vos besoins
            </h2>
          </div>
          <motion.div
            className="mt-10 grid gap-6 md:grid-cols-3"
            initial="initial"
            whileInView="whileInView"
            variants={staggerGrid}
            viewport={{ once: true, amount: 0.2 }}
          >
            {services.map((service) => (
              <motion.article
                key={service.title}
                className="group overflow-hidden rounded-[16px] border border-border bg-white shadow-[var(--shadow-soft)] transition duration-300 hover:-translate-y-[5px] hover:shadow-[var(--shadow-hover)]"
                variants={fadeItem}
              >
                <Image
                  src={service.image}
                  alt={service.title}
                  width={600}
                  height={400}
                  className="h-[200px] w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                />
                <div className="p-5">
                  <h3 className="text-2xl font-semibold text-text-primary">{service.title}</h3>
                  <p className="mt-3 text-base text-text-secondary">{service.copy}</p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </motion.section>

      <motion.section className="section-app bg-dark" {...fadeUp}>
        <div className="container-app">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[.18em] text-primary">
              Pourquoi nous choisir
            </p>
            <h2 className="mt-3 text-[32px] font-semibold leading-tight text-white md:text-[40px]">
              L excellence modulaire au service de vos projets
            </h2>
          </div>
          <motion.div
            className="mt-10 grid gap-6 md:grid-cols-4"
            initial="initial"
            whileInView="whileInView"
            variants={staggerGrid}
            viewport={{ once: true, amount: 0.2 }}
          >
            {whyUs.map((item) => (
              <motion.article
                key={item.title}
                className="rounded-[16px] border border-white/15 bg-dark-secondary p-6 shadow-[var(--shadow-soft)]"
                variants={fadeItem}
              >
                <div className="mb-4 h-10 w-10 rounded-[12px] bg-primary/20 text-center text-2xl leading-10 text-primary">
                  +
                </div>
                <h3 className="text-2xl font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-base text-white/75">{item.copy}</p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </motion.section>

      <motion.section id="projets" className="section-app" {...fadeUp}>
        <div className="container-app">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[.18em] text-primary">
              Nos realisations
            </p>
            <h2 className="mt-3 text-[32px] font-semibold leading-tight text-text-primary md:text-[40px]">
              Decouvrez nos realisations
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-base text-text-secondary">
              AGDS realise des maisons et bureaux modulaires, des bases de vie, des
              amenagements sanitaires, ainsi que des structures metalliques type hangar.
            </p>
          </div>
          <motion.div
            className="mt-10 grid gap-6 md:grid-cols-3"
            initial="initial"
            whileInView="whileInView"
            variants={staggerGrid}
            viewport={{ once: true, amount: 0.2 }}
          >
            {projects.map((project, idx) => (
              <motion.article
                key={`${project.src}-${idx}`}
                className="group relative overflow-hidden rounded-[16px] shadow-[var(--shadow-soft)]"
                variants={fadeItem}
              >
                <Image
                  src={project.src}
                  alt={project.label}
                  width={700}
                  height={480}
                  className="h-[240px] w-full object-cover transition duration-500 group-hover:scale-[1.08]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/20 to-transparent opacity-85 transition group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="text-sm font-medium text-white">{project.label}</p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </motion.section>

      <motion.section id="processus" className="section-app" {...fadeUp}>
        <div className="container-app">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[.18em] text-primary">
              Process AGDS
            </p>
            <h2 className="mt-3 text-[32px] font-semibold leading-tight text-text-primary md:text-[40px]">
              Un processus simple et efficace
            </h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-4">
            {processSteps.map((item) => (
              <article
                key={item.step}
                className="rounded-[16px] border border-border bg-white p-6 text-center shadow-[var(--shadow-soft)] transition hover:-translate-y-[3px] hover:shadow-[var(--shadow-hover)]"
              >
                <p className="text-sm font-semibold text-primary">{item.step}</p>
                <h3 className="mt-3 text-2xl font-semibold text-text-primary">{item.title}</h3>
                <p className="mt-3 text-base text-text-secondary">{item.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section className="section-app bg-dark" {...fadeUp}>
        <div className="container-app">
          <div className="mx-auto max-w-[700px] rounded-[16px] border border-white/20 bg-dark-secondary p-8 text-center shadow-[var(--shadow-soft)]">
            <p className="text-xs font-semibold uppercase tracking-[.18em] text-primary">
              Ce que disent nos clients
            </p>
            <p className="mt-5 text-xl leading-relaxed text-white">
              AGDS a transforme notre vision en realite. Leur professionnalisme et
              la qualite du travail ont depasse nos attentes.
            </p>
            <div className="mt-6 flex items-center justify-center gap-3">
              <div className="h-12 w-12 rounded-full bg-white/20" />
              <div className="text-left">
                <p className="text-sm font-semibold text-white">Mamadou Traore</p>
                <p className="text-xs text-white/70">Entrepreneur, Bamako</p>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section id="contact" className="section-app pt-0" {...fadeUp}>
        <div className="container-app">
          <div className="overflow-hidden rounded-[16px] bg-[linear-gradient(120deg,#ff6a00_0%,#ff8f3a_55%,#ff6a00_100%)] shadow-[var(--shadow-hover)]">
            <div className="grid items-center gap-6 p-6 md:grid-cols-2 md:p-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[.18em] text-white/90">
                  Pret a demarrer votre projet ?
                </p>
                <h2 className="mt-3 text-[32px] font-semibold leading-tight text-white md:text-[40px]">
                  Contactez AGDS pour une etude rapide
                </h2>
                <div className="mt-6">
                  <a
                    href={whatsappHref}
                    className="inline-flex rounded-[12px] bg-white px-6 py-3 text-sm font-semibold text-dark transition hover:translate-y-[-1px]"
                  >
                    Demander sur WhatsApp
                  </a>
                </div>
              </div>
              <div className="relative overflow-hidden rounded-[16px] border border-white/30">
                <Image
                  src="/image/bureau_contenur6.jpeg"
                  alt="Realisation AGDS pour projet modulaire"
                  width={900}
                  height={600}
                  className="h-[260px] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section className="section-app pt-4" {...fadeUp}>
        <div className="container-app">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[.18em] text-primary">
              Articles & conseils
            </p>
            <h2 className="mt-3 text-[32px] font-semibold leading-tight text-text-primary md:text-[40px]">
              Nos derniers articles
            </h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {blogPosts.map((post) => (
              <article
                key={post.title}
                className="overflow-hidden rounded-[16px] border border-border bg-white shadow-[var(--shadow-soft)] transition hover:-translate-y-[3px] hover:shadow-[var(--shadow-hover)]"
              >
                <Image
                  src={post.image}
                  alt={post.title}
                  width={700}
                  height={420}
                  className="h-[200px] w-full object-cover"
                />
                <div className="p-4">
                  <h3 className="text-xl font-semibold text-text-primary">{post.title}</h3>
                  <p className="mt-2 text-base text-text-secondary">{post.copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section id="devis" className="section-app scroll-mt-24 pt-0" {...fadeUp}>
        <div className="container-app">
          <div className="grid gap-6 rounded-[16px] border border-border bg-white p-6 shadow-[var(--shadow-soft)] md:grid-cols-2 md:p-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[.18em] text-primary">
                Contact
              </p>
              <h2 className="mt-3 text-[32px] font-semibold leading-tight text-text-primary md:text-[40px]">
                Parlez-nous de votre projet
              </h2>
              <p className="mt-3 text-base text-text-secondary">
                Reponse rapide par telephone, email ou WhatsApp.
              </p>
              <p className="mt-2 text-sm font-medium text-text-primary">
                Bamako, Missabougou, derriere l Hopital du Mali.
              </p>
              <a
                href={whatsappHref}
                className="mt-5 inline-flex rounded-[12px] bg-dark px-5 py-3 text-sm font-semibold text-white transition hover:translate-y-[-1px]"
              >
                WhatsApp direct
              </a>
            </div>
            <form onSubmit={handleContactSubmit} className="grid gap-3">
              <input
                required
                placeholder="Nom"
                className="rounded-[12px] border border-border px-4 py-3 text-sm"
                value={contactForm.name}
                onChange={(event) =>
                  setContactForm((prev) => ({ ...prev, name: event.target.value }))
                }
              />
              <input
                required
                placeholder="Telephone"
                className="rounded-[12px] border border-border px-4 py-3 text-sm"
                value={contactForm.phone}
                onChange={(event) =>
                  setContactForm((prev) => ({ ...prev, phone: event.target.value }))
                }
              />
              <input
                type="email"
                placeholder="Email"
                className="rounded-[12px] border border-border px-4 py-3 text-sm"
                value={contactForm.email}
                onChange={(event) =>
                  setContactForm((prev) => ({ ...prev, email: event.target.value }))
                }
              />
              <input
                required
                placeholder="Type de projet"
                className="rounded-[12px] border border-border px-4 py-3 text-sm"
                value={contactForm.project}
                onChange={(event) =>
                  setContactForm((prev) => ({ ...prev, project: event.target.value }))
                }
              />
              <textarea
                required
                placeholder="Votre besoin"
                rows={4}
                className="rounded-[12px] border border-border px-4 py-3 text-sm"
                value={contactForm.message}
                onChange={(event) =>
                  setContactForm((prev) => ({ ...prev, message: event.target.value }))
                }
              />
              <button
                type="submit"
                disabled={isSubmitting}
                className="rounded-[12px] bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:translate-y-[-1px] disabled:opacity-60"
              >
                {isSubmitting ? "Envoi..." : "Envoyer la demande"}
              </button>
              {submitMessage && (
                <p className="text-sm text-text-secondary">{submitMessage}</p>
              )}
            </form>
          </div>
        </div>
      </motion.section>

    </SiteShell>
  );
}
