import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "./json-ld";
import { content, links, siteUrl, type Lang } from "./content";
import { MobileMenu } from "./mobile-menu";

const technologies = [".NET / C#", "React / Next.js", "Node.js", "TypeScript", "SQL Server", "Azure", "DevOps", "IA aplicada"];
const technologiesEn = [".NET / C#", "React / Next.js", "Node.js", "TypeScript", "SQL Server", "Azure", "DevOps", "Applied AI"];

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

function CompanyLogo({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 760 180" role="img" aria-label="GM Tech Solutions" focusable="false">
      <defs>
        <linearGradient id="gm-company-gradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#098CFF" />
          <stop offset=".5" stopColor="#3167F5" />
          <stop offset="1" stopColor="#7C24F4" />
        </linearGradient>
      </defs>
      <g transform="translate(5 8) scale(.9)" fill="none" stroke="url(#gm-company-gradient)" strokeWidth="25" strokeLinecap="square" strokeLinejoin="miter">
        <path d="M112 15H62C28 15 8 40 8 83s20 83 54 83h50V92H68" />
        <path d="M80 166V76l45 42 45-42v90" />
      </g>
      <text x="180" y="112" fill="#F8FAFC" fontFamily="Arial, Helvetica, sans-serif" fontSize="58" fontWeight="700" letterSpacing="-2">
        GM Tech Solutions
      </text>
    </svg>
  );
}

export function HomeView({ lang }: { lang: Lang }) {
  const c = content[lang];
  const cv = lang === "pt" ? links.cvPt : links.cvEn;
  const pageUrl = lang === "pt" ? `${siteUrl}/` : `${siteUrl}/en`;
  const demoHref = `mailto:${links.demoEmail}?subject=${encodeURIComponent(c.hemodinks.demoSubject)}`;

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "George Marcone",
    alternateName: "George Marcone Morais dos Santos",
    url: pageUrl,
    image: `${siteUrl}/george-marcone.jpg`,
    jobTitle: c.hero.role,
    description: c.description,
    address: { "@type": "PostalAddress", addressLocality: "Recife", addressRegion: "PE", addressCountry: "BR" },
    worksFor: [
      { "@type": "Organization", name: "i4Pro" },
      { "@type": "Organization", name: "GM Tech Solutions" },
    ],
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "UNIFG — Universidade dos Guararapes" },
      { "@type": "CollegeOrUniversity", name: "Uniminas EAD" },
    ],
    sameAs: [links.linkedin, links.github, links.youtube],
    knowsAbout: [".NET", "C#", "ASP.NET Core", "React", "Next.js", "Node.js", "TypeScript", "SQL Server", "Azure", "DevOps", "Docker", "Keycloak", "Clean Architecture", "Multi-tenancy", "LGPD"],
  };

  return (
    <main lang={c.htmlLang}>
      <JsonLd data={personJsonLd} />
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="GM Tech Solutions">
          <CompanyLogo className="brand-logo-full" />
        </a>
        <nav aria-label={lang === "pt" ? "Navegação principal" : "Main navigation"}>
          <a href="#sobre">{c.nav.about}</a>
          <a href="#experiencia">{c.nav.experience}</a>
          <a href="#projetos">{c.nav.projects}</a>
          <a href="#artigos">{c.nav.articles}</a>
          <a href="#competencias">{c.nav.skills}</a>
          <a href={cv} target="_blank" rel="noreferrer">{c.nav.cv}</a>
        </nav>
        <Link className="lang-switch" href={c.nav.switchHref} hrefLang={lang === "pt" ? "en" : "pt-BR"} aria-label={lang === "pt" ? "English version" : "Versão em português"}>
          {c.nav.switchLabel}
        </Link>
        <a className="contact-pill" href="#contato">{c.nav.contact} <Arrow /></a>
        <MobileMenu
          openLabel={lang === "pt" ? "Abrir menu" : "Open menu"}
          closeLabel={lang === "pt" ? "Fechar menu" : "Close menu"}
          items={[
            { href: "#sobre", label: c.nav.about },
            { href: "#experiencia", label: c.nav.experience },
            { href: "#projetos", label: c.nav.projects },
            { href: "#artigos", label: c.nav.articles },
            { href: "#competencias", label: c.nav.skills },
            { href: "#contato", label: c.nav.contact },
            { href: cv, label: c.nav.cv, external: true },
          ]}
        />
      </header>

      <section className="hero" id="inicio">
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />
        <div className="hero-copy">
          <p className="eyebrow"><span /> {c.hero.eyebrow}</p>
          <h1>George <span>Marcone</span></h1>
          <h2>{c.hero.role}</h2>
          <p className="hero-description">{c.hero.description}</p>
          <div className="tech-row" aria-label="Stack">
            {(lang === "pt" ? technologies : technologiesEn).map((technology) => <span key={technology}>{technology}</span>)}
          </div>
          <div className="hero-actions">
            <a className="button button-primary" href="#projetos">{c.hero.primary} <Arrow /></a>
            <a className="button button-secondary" href={`mailto:${links.email}`}>{c.hero.secondary} <Arrow /></a>
          </div>
        </div>

        <div className="hero-grid">
          <article className="feature-card feature-main">
            <div className="feature-icon drop">H</div>
            <p className="card-kicker">{c.hero.featured}</p>
            <h3>HemoDinks</h3>
            <p>{c.hero.featuredText}</p>
            <div className="mini-product" aria-hidden="true">
              <span className="mini-line long" /><span className="mini-line" />
              <div className="mini-chart"><i /><i /><i /><i /><i /></div>
            </div>
          </article>
          <article className="feature-card">
            <Image className="feature-brand-mark" src="/gm-tech-solutions-mark.svg" alt="" aria-hidden="true" width={54} height={54} />
            <p className="card-kicker">{c.hero.company}</p>
            <h3>GM Tech Solutions</h3>
            <p>{c.hero.companyText}</p>
            <div className="node-map" aria-hidden="true"><i /><i /><i /><i /></div>
          </article>
          <article className="feature-card compact-card">
            <div className="cloud-icon" aria-hidden="true">☁</div>
            <h3>{lang === "pt" ? "Arquitetura Cloud" : "Cloud Architecture"}</h3>
            <p>{c.hero.cloudText}</p>
          </article>
          <article className="feature-card compact-card years-card">
            <p className="big-number">+15</p>
            <h3>{c.hero.years}</h3>
            <p>{c.hero.yearsText}</p>
          </article>
        </div>
      </section>

      <section className="section about" id="sobre">
        <div className="section-heading">
          <p className="eyebrow"><span /> {c.about.eyebrow}</p>
          <h2>{c.about.title[0]}<em>{c.about.title[1]}</em></h2>
        </div>
        <div className="about-copy">
          {c.about.paragraphs.map((paragraph, index) => <p key={index} className={index === 0 ? "lead" : undefined}>{paragraph}</p>)}
        </div>
        <div className="metrics">
          {c.strengths.map((strength) => (
            <article key={strength.label}>
              <strong>{strength.number}</strong>
              <h3>{strength.label}</h3>
              <p>{strength.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section experience" id="experiencia">
        <div className="section-heading">
          <p className="eyebrow"><span /> {c.experienceHeading.eyebrow}</p>
          <h2>{c.experienceHeading.title[0]}<em>{c.experienceHeading.title[1]}</em></h2>
        </div>
        <div className="timeline">
          {c.experiences.map((experience) => (
            <article key={experience.company}>
              <time>{experience.period}</time>
              <div>
                <p className="company">{experience.company}</p>
                <h3>{experience.role}</h3>
                <p>{experience.text}</p>
                {experience.highlights && (
                  <ul className="experience-highlights">
                    {experience.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                  </ul>
                )}
                <div className="tag-list">{experience.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section projects" id="projetos">
        <div className="section-heading wide-heading">
          <div>
            <p className="eyebrow"><span /> {c.projectsHeading.eyebrow}</p>
            <h2>{c.projectsHeading.title[0]}<em>{c.projectsHeading.title[1]}</em></h2>
          </div>
          <p>{c.projectsHeading.text}</p>
        </div>

        <article className="project-spotlight">
          <div className="project-copy">
            <p className="project-index">{c.hemodinks.index}</p>
            <h3>HemoDinks</h3>
            <p className="project-summary">{c.hemodinks.summary}</p>
            <dl className="project-stats">
              {c.hemodinks.stats.map((stat) => (
                <div key={stat.label}><dt>{stat.label}</dt><dd>{stat.value}</dd></div>
              ))}
            </dl>
            <div className="project-groups">
              {c.hemodinks.groups.map((group) => (
                <div key={group.title}>
                  <h4>{group.title}</h4>
                  <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
                </div>
              ))}
            </div>
            <div className="tag-list">{c.hemodinks.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            <div className="project-actions">
              <a className="button button-primary" href={links.hemodinksPortfolio} target="_blank" rel="noreferrer">
                {c.hemodinks.portfolioButton} <Arrow />
              </a>
              <a className="button button-secondary" href={demoHref}>
                {c.hemodinks.demoButton} <Arrow />
              </a>
              <small>{c.hemodinks.note}</small>
            </div>
          </div>
          <div className="architecture-visual" aria-label="HemoDinks">
            <div className="architecture-top"><span>React</span><i /> <span>.NET API</span></div>
            <div className="architecture-core">
              <strong>H</strong>
              <p>HemoDinks Cloud</p>
              <small>{lang === "pt" ? "Segurança • Escala • Observabilidade" : "Security • Scale • Observability"}</small>
            </div>
            <div className="architecture-bottom">
              <span>Container Apps</span><span>Azure SQL</span><span>Blob Storage</span>
              <span>Functions</span><span>Service Bus</span><span>Full-Text Search</span>
              <span>Auth, MFA & Audit</span><span>Blue/Green</span><span>New Relic</span>
            </div>
          </div>
        </article>

        <div className="project-grid">
          {c.otherProjects.map((project) => (
            <article key={project.title}>
              <p className="project-index">{project.index}</p>
              <h3>{project.title}</h3>
              <p>{project.text}</p>
              <div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="section codex-feature" id="artigos">
        <div className="section-heading wide-heading">
          <div>
            <p className="eyebrow"><span /> {c.publicationsHeading.eyebrow}</p>
            <h2>{c.publicationsHeading.title[0]}<em>{c.publicationsHeading.title[1]}</em></h2>
          </div>
          <p>{c.publicationsHeading.text}</p>
        </div>
        <div className="article-grid publication-grid">
          {c.publications.map((publication) => (
            <article className="codex-feature-card" key={publication.href}>
              <p className="project-index">{publication.kicker}</p>
              <h3>{publication.title}</h3>
              <p>{publication.text}</p>
              <Link className="button button-primary" href={publication.href}>{c.readMore} <Arrow /></Link>
            </article>
          ))}
        </div>
      </section>

      <section className="section skills" id="competencias">
        <div className="section-heading wide-heading">
          <div>
            <p className="eyebrow"><span /> {c.skillsHeading.eyebrow}</p>
            <h2>{c.skillsHeading.title[0]}<em>{c.skillsHeading.title[1]}</em></h2>
          </div>
          <p>{c.skillsHeading.text}</p>
        </div>
        <div className="skill-grid">
          {c.skillGroups.map((group, index) => (
            <article key={group.title}>
              <span className="skill-index">{String(index + 1).padStart(2, "0")}</span>
              <h3>{group.title}</h3>
              <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </article>
          ))}
        </div>
        <div className="principles">
          <p>{c.principlesLabel}</p>
          <div>{c.principles.map((item) => <span key={item}>{item}</span>)}</div>
        </div>
      </section>

      <section className="section education">
        <div className="section-heading">
          <p className="eyebrow"><span /> {c.educationHeading.eyebrow}</p>
          <h2>{c.educationHeading.title[0]}<em>{c.educationHeading.title[1]}</em></h2>
        </div>
        <div className="education-grid">
          {c.education.map((item) => (
            <article key={item.title}><span>{item.period}</span><h3>{item.title}</h3><p>{item.school}</p></article>
          ))}
        </div>
      </section>

      <section className="contact-section" id="contato">
        <div className="contact-orb" aria-hidden="true">GM</div>
        <p className="eyebrow"><span /> {c.contact.eyebrow}</p>
        <h2>{c.contact.title[0]}<em>{c.contact.title[1]}</em></h2>
        <p>{c.contact.text}</p>
        <div className="contact-actions">
          <a className="button button-primary" href={`mailto:${links.email}`}>{c.contact.email} <Arrow /></a>
          <a className="button button-secondary" href={cv} target="_blank" rel="noreferrer">{c.contact.cv} <Arrow /></a>
        </div>
        <ul className="social-links">
          <li><a href={links.linkedin} target="_blank" rel="noreferrer me">LinkedIn <Arrow /></a></li>
          <li><a href={links.github} target="_blank" rel="noreferrer me">GitHub <Arrow /></a></li>
          <li><a href={links.youtube} target="_blank" rel="noreferrer me">YouTube <Arrow /></a></li>
        </ul>
      </section>

      <footer>
        <a className="brand footer-company-logo" href="#inicio" aria-label="GM Tech Solutions">
          <CompanyLogo className="brand-logo-full" />
        </a>
        <p>{c.footerLocation}</p>
        <nav className="footer-links" aria-label={lang === "pt" ? "Redes" : "Profiles"}>
          <a href={links.linkedin} target="_blank" rel="noreferrer me">LinkedIn</a>
          <a href={links.github} target="_blank" rel="noreferrer me">GitHub</a>
          <a href={links.youtube} target="_blank" rel="noreferrer me">YouTube</a>
        </nav>
        <p>© 2026 GM Tech Solutions</p>
      </footer>
    </main>
  );
}
