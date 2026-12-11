import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "../json-ld";
import { siteUrl } from "../content";
import "../artigos/orquestracao-agentes-codex/artigo.css";
import "./case-study.css";

export type CaseStudy = {
  slug: string;
  seoTitle: string;
  description: string;
  date: string;
  dateLabel: string;
  kicker: string;
  title: [string, string];
  subtitle: string;
  tags: string[];
  context: string[];
  numbers?: { value: string; label: string }[];
  sections: { title: string; paragraphs: string[]; list?: string[] }[];
  conclusionTitle: string;
  conclusion: string[];
};

export function caseStudyMetadata(study: CaseStudy): Metadata {
  const path = `/estudos-de-caso/${study.slug}`;
  return {
    title: study.seoTitle,
    description: study.description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      locale: "pt_BR",
      url: path,
      siteName: "George Marcone",
      title: study.seoTitle,
      description: study.description,
      publishedTime: study.date,
      authors: ["George Marcone"],
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: study.seoTitle }],
    },
    twitter: { card: "summary_large_image", title: study.seoTitle, description: study.description, images: ["/og-image.png"] },
  };
}

export function CaseStudyPage({ study }: { study: CaseStudy }) {
  const path = `/estudos-de-caso/${study.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: `${study.title[0]}${study.title[1]}`,
    description: study.description,
    datePublished: study.date,
    inLanguage: "pt-BR",
    url: `${siteUrl}${path}`,
    image: `${siteUrl}/og-image.png`,
    author: { "@type": "Person", name: "George Marcone", url: `${siteUrl}/` },
    publisher: { "@type": "Organization", name: "GM Tech Solutions" },
    about: { "@type": "SoftwareApplication", name: "HemoDinks", applicationCategory: "BusinessApplication" },
  };

  return (
    <main className="codex-article">
      <JsonLd data={jsonLd} />
      <header className="codex-topbar">
        <Link href="/" aria-label="Voltar ao portfólio">← George Marcone</Link>
        <a href="#conclusao">Conclusão ↓</a>
      </header>
      <article>
        <header className="codex-cover">
          <p className="codex-kicker">{study.kicker} · {study.dateLabel}</p>
          <h1>{study.title[0]}<span>{study.title[1]}</span></h1>
          <p className="codex-subtitle">{study.subtitle}</p>
          <p className="codex-byline">George Marcone · Líder técnico | Especialista em Sistemas</p>
          <div className="codex-tags">{study.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        </header>
        <section className="codex-intro">
          {study.context.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        </section>
        {study.numbers && (
          <section className="codex-panel">
            <h2>Em números</h2>
            <div className="codex-pillars case-numbers">
              {study.numbers.map((number) => (
                <div key={number.label}><strong>{number.value}</strong><p>{number.label}</p></div>
              ))}
            </div>
          </section>
        )}
        {study.sections.map((section, index) => (
          <section key={section.title}>
            <h2>{index + 1}. {section.title}</h2>
            {section.paragraphs.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
            {section.list && <ul className="case-list">{section.list.map((item) => <li key={item}>{item}</li>)}</ul>}
          </section>
        ))}
        <section id="conclusao" className="codex-conclusion">
          <p className="codex-kicker">CONCLUSÃO</p>
          <h2>{study.conclusionTitle}</h2>
          {study.conclusion.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        </section>
        <footer className="codex-footer">
          <p>George Marcone · GM Tech Solutions</p>
          <Link href="/#artigos">← Outros artigos e estudos de caso</Link>
        </footer>
      </article>
    </main>
  );
}
