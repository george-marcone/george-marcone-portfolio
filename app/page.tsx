import Image from "next/image";
import { JsonLd } from "./json-ld";

const technologies = [".NET / C#", "React / Next.js", "Node.js", "TypeScript", "SQL Server", "Azure", "DevOps", "IA aplicada"];

const strengths = [
  {
    number: "15+",
    label: "anos em tecnologia",
    detail: "Da engenharia de software à liderança e arquitetura.",
  },
  {
    number: "8",
    label: "profissionais liderados",
    detail: "Mentoria, decisões técnicas e evolução de equipes.",
  },
  {
    number: "4",
    label: "setores de atuação",
    detail: "Saúde, educação, governo e serviços digitais.",
  },
];

type Experience = {
  period: string;
  company: string;
  role: string;
  text: string;
  highlights?: string[];
  tags: string[];
};

const experiences: Experience[] = [
  {
    period: "set. 2026 — atual",
    company: "i4Pro • Projeto CMI (Prudential)",
    role: "Especialista em Sistemas | Full Stack .NET & React | DevOps",
    text: "Alocado no projeto CMI (Comissão de Intermediação) da Prudential, plataforma corporativa de gestão, envio e aprovação de notas fiscais de comissões de corretores. Atuação full stack no desenvolvimento, evolução e sustentação da solução, abrangendo arquitetura de aplicações, integrações, segurança, regras de negócio e infraestrutura.",
    highlights: [
      "Backend .NET/C#: APIs REST, regras de negócio complexas e fluxos de aprovação hierárquica, rejeição e estorno de notas fiscais",
      "Frontend React: evolução de interfaces, melhorias funcionais, correções e integração com as APIs",
      "Segurança: Keycloak, OAuth2 e Identity Brokering, com perfis, permissões e controle de acesso por corretora",
      "Integrações corporativas entre aplicações web, APIs .NET, Middleware e sistemas ERP",
      "SQL Server: scripts, migrações automatizadas, validações e manutenção de estruturas de dados",
      "Ambientes containerizados com Docker, Portainer, Traefik, RabbitMQ, Harbor, Keycloak e Hangfire",
      "Correções de UAT, tratamento de exceções, gestão de releases, branches, Pull Requests e automação de deploys",
    ],
    tags: ["C#", "ASP.NET Core", "React", "JavaScript", "SQL Server", "Keycloak", "OAuth2", "RabbitMQ", "Hangfire", "Docker", "Portainer", "Traefik", "Harbor", "CI/CD"],
  },
  {
    period: "fev. 2026 — atual",
    company: "GM Tech Solutions",
    role: "Founder & Lead Software Engineer",
    text: "Arquitetura, desenvolvimento, implantação e evolução contínua do HemoDinks, SaaS multiclínica em produção para gestão administrativa e controladoria de cirurgias: autenticação com MFA e isolamento de dados por clínica, LGPD, administração e custos da Azure, CI/CD com Blue/Green, segurança automatizada no pipeline, observabilidade com New Relic e orquestração de agentes Codex e Claude Code orientada a riscos.",
    tags: [".NET 10", "React", "Azure", "Multi-tenant", "LGPD", "New Relic", "Playwright", "AI-assisted Engineering"],
  },
  {
    period: "ago. 2022 — jan. 2026",
    company: "CAST • Sebrae-SP",
    role: "Senior Software Engineer & Technical Lead",
    text: "Liderança técnica de uma equipe de cinco profissionais em projetos estratégicos para o Sebrae-SP, com decisões arquiteturais, code reviews, mentoria e padrões de desenvolvimento. Modernização de plataformas utilizadas por milhares de pessoas, da definição da arquitetura à sustentação em produção.",
    highlights: [
      "Mapa de Oportunidades V2: modernização com dados do IBGE (Censo), JWT, geolocalização, PDFs e automação de e-mails",
      "Feira do Empreendedor 2025: backend Node.js com antifraude, SMS, e-mail, reCAPTCHA e migração de dados",
      "SIP — Sistema de Inclusão Positiva: arquitetura com DDD e APIs REST, backend, frontend e testes automatizados",
      "Agenda de Cursos, Gerador de QR Code e Calculadora de Preços para o Empreendedor",
    ],
    tags: ["Node.js", "TypeScript", "Vue.js", "React", ".NET", "PHP / Laravel", "GCP", "Azure", "DDD"],
  },
  {
    period: "2021 — 2022",
    company: "Pulsati • Digital Republic • Indra",
    role: "Tech Lead & Senior Software Engineer",
    text: "Liderança técnica de oito profissionais na sustentação de sistemas hospitalares críticos e do Prontuário Eletrônico do Paciente (Pulsati); backend sênior em pagamentos integrados ao iFood e em comunicação institucional para a Fundação Bradesco (Digital Republic); desenvolvimento full stack com CQRS, microsserviços e JWT para sistemas da UFRPE (Indra).",
    tags: ["C#", ".NET", "SQL Server", "PostgreSQL", "Vue.js", "Redis", "Java / Oracle", "CQRS", "Azure", "AWS"],
  },
  {
    period: "2011 — 2021",
    company: "MV Sistemas",
    role: "Software Developer, Systems Analyst & Tech Lead",
    text: "Quase uma década evoluindo plataformas hospitalares no Brasil e no exterior, com liderança técnica, migração de Flex para HTML5 e AngularJS, otimização de performance, automação de migração de dados para onboarding de clientes e sustentação de ambientes críticos On-Premises e AWS.",
    tags: ["C#", ".NET", "Healthcare", "Oracle / PL-SQL", "AWS", "AngularJS"],
  },
  {
    period: "2008 — 2011",
    company: "Procenge • ITEP",
    role: "Software Developer",
    text: "Início da carreira construindo sistemas governamentais de missão crítica e soluções web para automatização de processos operacionais.",
    tags: ["VB.NET", "PHP", "MySQL", "Oracle", "SQL Server"],
  },
];

const skillGroups = [
  {
    index: "01",
    title: "Backend & APIs",
    items: ["ASP.NET Core / C#", "EF Core", "APIs REST", "Hangfire", "RabbitMQ", "Integrações com Middleware e ERP", "Node.js", "TypeScript", "Express", "Fastify", "NestJS", "PHP / Laravel", "Python"],
  },
  {
    index: "02",
    title: "Frontend",
    items: ["React", "Next.js", "Vue.js", "Nuxt", "AngularJS", "PWA / Web Push", "HTML5", "CSS"],
  },
  {
    index: "03",
    title: "Cloud, DevOps & Operação",
    items: ["Azure Container Apps", "Azure Functions", "Azure SQL", "Blob Storage", "Service Bus", "Gerenciamento de recursos e custos Azure", "Azure Automation / Runbooks e agendamentos", "Blue/Green Deployment e rollback", "GHCR / versionamento e retenção de imagens", "Migrations desacopladas do deploy", "AWS", "GCP", "Docker / Containers", "Portainer", "Traefik", "Harbor", "GitHub Actions", "GitHub Projects / Boards", "Burn-up / acompanhamento de entregas", "CI/CD"],
  },
  {
    index: "04",
    title: "Arquitetura, Design Patterns & Dados",
    items: ["Clean Architecture", "SOLID", "CQRS", "DDD", "MVC", "MVVM", "Multi-tenancy", "Microsserviços", "Event-Driven Systems", "Container-based Architecture", "Full-Text Search", "SQL Server", "PostgreSQL", "Oracle", "MySQL", "MongoDB", "Cassandra"],
  },
  {
    index: "05",
    title: "IA aplicada à engenharia",
    items: ["ChatGPT", "Codex", "Claude Code", "GitHub Copilot", "Spec-driven Development", "Prompt Engineering", "Fluxos agênticos", "Codex AGENTS.md / agentes especializados", "Claude Code CLAUDE.md / subagentes, hooks e permissões", "Orquestração e delegação por complexidade e risco"],
  },
  {
    index: "06",
    title: "Observabilidade, Segurança & Qualidade",
    items: ["OpenTelemetry", "New Relic", "Grafana", "Logs e monitoramento de erros", "SLOs e alertas", "JWT", "MFA / TOTP", "Keycloak", "OAuth2 / Identity Brokering", "Controle de acesso por perfil e organização", "Gestão de sessões e contexto de clínica", "Rate Limiting", "Auditoria", "Idempotência", "LGPD e tratamento de dados sensíveis", "OWASP ZAP", "Dependabot / auditoria de dependências", "Testes automatizados", "Playwright"],
  },
];

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "George Marcone",
  url: "https://george-portifolio.gestao-saude.tec.br/",
  image: "https://george-portifolio.gestao-saude.tec.br/og-image.png",
  jobTitle: "Senior Software Engineer, Tech Lead & Software Architect",
  description:
    "Engenheiro de software, líder técnico e arquiteto com mais de 15 anos de experiência em sistemas corporativos, SaaS, cloud, DevOps e IA aplicada.",
  address: { "@type": "PostalAddress", addressLocality: "Recife", addressRegion: "PE", addressCountry: "BR" },
  worksFor: [
    { "@type": "Organization", name: "i4Pro" },
    { "@type": "Organization", name: "GM Tech Solutions" },
  ],
  sameAs: [
    "https://www.linkedin.com/in/george-marcone-morais-dos-santos-71466527/",
    "https://github.com/george-marcone",
  ],
  knowsAbout: [".NET", "C#", "ASP.NET Core", "React", "Next.js", "Node.js", "TypeScript", "SQL Server", "Azure", "DevOps", "Docker", "Keycloak", "Clean Architecture", "Arquitetura de Software", "IA aplicada à engenharia"],
};

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

function CompanyLogo({ className }: { className: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 760 180"
      role="img"
      aria-label="GM Tech Solutions"
      focusable="false"
    >
      <defs>
        <linearGradient id="gm-company-gradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#098CFF" />
          <stop offset=".5" stopColor="#3167F5" />
          <stop offset="1" stopColor="#7C24F4" />
        </linearGradient>
      </defs>
      <g
        transform="translate(5 8) scale(.9)"
        fill="none"
        stroke="url(#gm-company-gradient)"
        strokeWidth="25"
        strokeLinecap="square"
        strokeLinejoin="miter"
      >
        <path d="M112 15H62C28 15 8 40 8 83s20 83 54 83h50V92H68" />
        <path d="M80 166V76l45 42 45-42v90" />
      </g>
      <text
        x="180"
        y="112"
        fill="#F8FAFC"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="58"
        fontWeight="700"
        letterSpacing="-2"
      >
        GM Tech Solutions
      </text>
    </svg>
  );
}

export default function Home() {
  return (
    <main>
      <JsonLd data={personJsonLd} />
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="GM Tech Solutions — início">
          <CompanyLogo className="brand-logo-full" />
        </a>
        <nav aria-label="Navegação principal">
          <a href="#sobre">Sobre</a>
          <a href="#experiencia">Experiência</a>
          <a href="#projetos">Projetos</a>
          <a href="#competencias">Competências</a>
          <a href="#artigos">Artigos</a>
        </nav>
        <a className="contact-pill" href="#contato">Contato <Arrow /></a>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />
        <div className="hero-copy">
          <p className="eyebrow"><span /> Arquitetura • Desenvolvimento • Nuvem</p>
          <h1>George <span>Marcone</span></h1>
          <h2>Senior Software Engineer, Tech Lead & Software Architect</h2>
          <p className="hero-description">
            Mais de 15 anos construindo sistemas críticos, produtos digitais, plataformas SaaS e arquiteturas escaláveis.
          </p>
          <div className="tech-row" aria-label="Principais tecnologias">
            {technologies.map((technology) => <span key={technology}>{technology}</span>)}
          </div>
          <div className="hero-actions">
            <a className="button button-primary" href="#projetos">Conheça meus projetos <Arrow /></a>
            <a className="button button-secondary" href="mailto:gmarcone@gmail.com">Fale comigo <Arrow /></a>
          </div>
        </div>

        <div className="hero-grid" aria-label="Destaques profissionais">
          <article className="feature-card feature-main">
            <div className="feature-icon drop">H</div>
            <p className="card-kicker">Produto em destaque</p>
            <h3>HemoDinks</h3>
            <p>SaaS multiclínica em produção para gestão, faturamento, controladoria, observabilidade e segurança operacional.</p>
            <div className="mini-product" aria-hidden="true">
              <span className="mini-line long" /><span className="mini-line" />
              <div className="mini-chart"><i /><i /><i /><i /><i /></div>
            </div>
          </article>
          <article className="feature-card">
            <Image className="feature-brand-mark" src="/gm-tech-solutions-mark.svg" alt="" aria-hidden="true" width={54} height={54} />
            <p className="card-kicker">Empresa</p>
            <h3>GM Tech Solutions</h3>
            <p>Produtos digitais, engenharia, arquitetura e soluções cloud.</p>
            <div className="node-map" aria-hidden="true"><i /><i /><i /><i /></div>
          </article>
          <article className="feature-card compact-card">
            <div className="cloud-icon" aria-hidden="true">☁</div>
            <h3>Arquitetura Cloud</h3>
            <p>Azure • Containers • Serverless • Blue/Green</p>
          </article>
          <article className="feature-card compact-card years-card">
            <p className="big-number">+15</p>
            <h3>anos</h3>
            <p>Experiência em tecnologia</p>
          </article>
        </div>
      </section>

      <section className="section about" id="sobre">
        <div className="section-heading">
          <p className="eyebrow"><span /> Sobre mim</p>
          <h2>Engenharia com visão de <em>produto e negócio.</em></h2>
        </div>
        <div className="about-copy">
          <p className="lead">
            Sou Senior Software Engineer, Tech Lead e Software Architect, com mais de 15 anos de experiência em desenvolvimento, arquitetura, modernização e sustentação de sistemas corporativos nos setores de saúde, educação, governo e serviços digitais.
          </p>
          <p>
            Minha atuação combina liderança técnica, desenvolvimento full stack, arquitetura de software, cloud computing, DevOps, segurança e visão de negócio. Trabalho com .NET, C#, Node.js, TypeScript, React, Vue.js, SQL Server e Azure, aplicando Clean Architecture, SOLID, DDD, CQRS e boas práticas de engenharia. Atualmente sou Especialista em Sistemas na i4Pro, no projeto CMI da Prudential, e, pela GM Tech Solutions, desenvolvo e evoluo o HemoDinks, plataforma SaaS multiclínica já em produção.
          </p>
          <p>
            Atuo da descoberta à produção: transformo problemas complexos em soluções seguras, sustentáveis e preparadas para crescer. Minha trajetória combina profundidade técnica, proximidade com o código, arquitetura de software, gestão de recursos em nuvem e capacidade de orientar pessoas e decisões.
          </p>
          <p>
            Aplico inteligência artificial de forma pragmática em descoberta, especificação, arquitetura, implementação, refatoração, testes e documentação. Utilizo ChatGPT, Codex, Claude Code e GitHub Copilot, estruturando agentes especializados com AGENTS.md e CLAUDE.md e diretrizes de delegação conforme complexidade, dependências e risco, mantendo revisão humana, rastreabilidade e foco em qualidade. Pesquiso continuamente tecnologias e práticas para minha atualização profissional e para evoluir o HemoDinks já lançado em produção.
          </p>
        </div>
        <div className="metrics">
          {strengths.map((strength) => (
            <article key={strength.label}>
              <strong>{strength.number}</strong>
              <h3>{strength.label}</h3>
              <p>{strength.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section projects" id="projetos">
        <div className="section-heading wide-heading">
          <div>
            <p className="eyebrow"><span /> Projetos selecionados</p>
            <h2>Soluções que conectam <em>tecnologia e impacto.</em></h2>
          </div>
          <p>Projetos em saúde, educação, governo e serviços digitais — da arquitetura à operação em produção.</p>
        </div>

        <article className="project-spotlight">
          <div className="project-copy">
            <p className="project-index">01 / PRODUTO SAAS</p>
            <h3>HemoDinks</h3>
            <p className="project-summary">Plataforma SaaS multiclínica em produção para gestão e controladoria de cirurgias, com faturamento, agenda, relatórios analíticos, auditoria, observabilidade, segurança e isolamento dos dados de cada clínica — instalável como aplicativo e otimizada para celular.</p>
            <ul>
              <li>SaaS multiclínica em produção com onboarding de clínicas, planos, módulos, equipes e configuração por tenant</li>
              <li>Login unificado com API .NET 10, JWT, sessões e cookies de segurança, perfis de acesso, troca controlada de contexto multiclínica e verificação em duas etapas (MFA TOTP com QR Code) para perfis administrativos</li>
              <li>Isolamento automático de dados por clínica nas consultas, gravações e arquivos, com blobs privados segregados por clínica</li>
              <li>LGPD aplicada: CPF protegido em repouso e removido dos logs, rotação de chaves, aviso de privacidade versionado e trilha de auditoria de acesso e alteração de dados de pacientes com retenção de 5 anos</li>
              <li>Exclusões lógicas (inativação e cancelamento com motivo) em pacientes, atendimentos e arquivos, preservando histórico e rastreabilidade</li>
              <li>Controladoria e faturamento com itens, glosas, recursos, repasses, recebimentos e indicadores de gestão da clínica</li>
              <li>Painel inicial com indicadores de cirurgias, gráfico mensal, bloco “Hoje”, pendências, previsão e alertas meteorológicos do INMET e notícias locais e de saúde</li>
              <li>Agenda vinculada ao paciente, contagem diária de solicitações de cirurgia, feriados do mês e notificações Web Push nos dispositivos, sem dados sensíveis no aviso</li>
              <li>PWA instalável, layouts mobile compactos em todas as telas principais, busca rápida (Ctrl+K), filtros salvos e captura de foto pela câmera para anexos</li>
              <li>Relatórios com filtros combinados e exportação em PDF e XLSX; pesquisa inteligente com Full-Text Search em pacientes e catálogos</li>
              <li>Proteções no backend com validação de sessão, revogação de credenciais, rate limiting, idempotência, validação de tamanho dos campos e políticas de autorização</li>
              <li>Segurança no pipeline: varredura OWASP ZAP contra API descartável, Dependabot e gate de npm audit, correção contínua de CVEs do .NET e da imagem Docker</li>
              <li>Banco com identidade de runtime de privilégio mínimo separada da identidade de migrations, verificação de integridade de restore e runbooks de recuperação e de rotação de chaves</li>
              <li>Azure Container Apps, Functions, Azure SQL, Blob Storage e Service Bus, com análise de consumo, dimensionamento e decisões de arquitetura voltadas a custo, disponibilidade e performance</li>
              <li>Automação com Azure Automation e Runbooks para início e parada da API conforme janelas de uso</li>
              <li>Blue/Green Deployment com revisões e distribuição de tráfego, rollback e migrations desacopladas do deploy; ciclo de vida de imagens no GHCR</li>
              <li>Observabilidade com New Relic: APM, SLOs, alertas e dashboards versionados no repositório, separação de cold start da API e do SQL serverless e captura sanitizada de erros do frontend</li>
              <li>Testes unitários, de integração e E2E com Playwright, incluindo detecção de conteúdo cortado e rolagem horizontal; tutoriais guiados e narrados gravados com Playwright</li>
              <li>GitHub Projects com backlog, boards, burn-up, issues, Pull Requests e GitHub Actions</li>
              <li>Agentes Codex e Claude Code com AGENTS.md, CLAUDE.md e agentes especializados para análise, delegação e execução proporcional à complexidade, aos riscos e às dependências</li>
            </ul>
            <div className="tag-list">
              {[".NET 10", "React", "Azure SQL", "Multi-tenant", "MFA", "LGPD", "PWA", "Web Push", "Full-Text Search", "Service Bus", "CQRS", "Clean Architecture", "Blue/Green", "OWASP ZAP", "New Relic", "Playwright", "GHCR", "Azure Automation", "Codex Agents", "Claude Code", "Docker"].map((tag) => <span key={tag}>{tag}</span>)}
            </div>
            <div className="project-actions">
              <a
                className="button button-primary"
                href="https://hemodinks-homologacao.gestao-saude.tec.br/"
                target="_blank"
                rel="noreferrer"
              >
                Acessar demonstração <Arrow />
              </a>
              <a
                className="button button-secondary"
                href="https://portfolio-hemodinks.gestao-saude.tec.br/"
                target="_blank"
                rel="noreferrer"
              >
                Ver portfólio do produto <Arrow />
              </a>
              <small>Demonstração em homologação • Apresentação comercial do produto</small>
            </div>
          </div>
          <div className="architecture-visual" aria-label="Arquitetura resumida do HemoDinks">
            <div className="architecture-top"><span>React</span><i /> <span>.NET API</span></div>
            <div className="architecture-core">
              <strong>H</strong>
              <p>HemoDinks Cloud</p>
              <small>Segurança • Escala • Observabilidade</small>
            </div>
            <div className="architecture-bottom">
              <span>Container Apps</span><span>Azure SQL</span><span>Blob Storage</span>
              <span>Functions</span><span>Service Bus</span><span>Full-Text Search</span>
              <span>Auth, MFA & Auditoria</span><span>Blue/Green</span><span>New Relic</span>
            </div>
          </div>
        </article>

        <div className="project-grid">
          <article>
            <p className="project-index">02 / SEBRAE-SP</p>
            <h3>Mapa de Oportunidades V2</h3>
            <p>Modernização de plataforma com dados do IBGE, geolocalização, autenticação, PDFs e automação de comunicação.</p>
            <div className="tag-list"><span>Node.js</span><span>Vue.js</span><span>Laravel</span><span>GCP</span></div>
          </article>
          <article>
            <p className="project-index">03 / EVENTO</p>
            <h3>Feira do Empreendedor</h3>
            <p>Backend para evento de grande porte com antifraude, integrações de SMS, e-mail, reCAPTCHA e migração de dados.</p>
            <div className="tag-list"><span>Node.js</span><span>Express</span><span>APIs</span><span>Automação</span></div>
          </article>
          <article>
            <p className="project-index">04 / SAÚDE</p>
            <h3>Sistemas hospitalares críticos</h3>
            <p>Evolução, sustentação e modernização de prontuários e plataformas de gestão utilizadas no Brasil e exterior.</p>
            <div className="tag-list"><span>.NET</span><span>Oracle</span><span>AWS</span><span>AngularJS</span><span>High Availability</span></div>
          </article>
        </div>
      </section>

      <section className="section codex-feature" id="artigos">
        <div className="section-heading wide-heading">
          <div><p className="eyebrow"><span /> Artigos e engenharia aplicada</p><h2>Insights de <em>arquitetura e IA.</em></h2></div>
          <p>Conteúdo técnico fundamentado na evolução do HemoDinks e nos desafios reais de engenharia.</p>
        </div>
        <div className="article-grid">
          <article className="codex-feature-card">
            <p className="project-index">ARTIGO TÉCNICO / CLAUDE CODE / 2026</p>
            <h3>Orquestração de agentes com Claude Code</h3>
            <p>CLAUDE.md, subagentes especializados, hooks, permissões e worktrees para delegar com segurança.</p>
            <a className="button button-primary" href="/artigos/orquestracao-agentes-claude-code">Ler artigo completo <Arrow /></a>
          </article>
          <article className="codex-feature-card">
            <p className="project-index">ARTIGO TÉCNICO / CODEX / 2026</p>
            <h3>Orquestração inteligente de agentes Codex</h3>
            <p>AGENTS.md, delegação por risco, agentes especializados e qualidade de software na prática.</p>
            <a className="button button-primary" href="/artigos/orquestracao-agentes-codex">Ler artigo completo <Arrow /></a>
          </article>
        </div>
      </section>

      <section className="section experience" id="experiencia">
        <div className="section-heading">
          <p className="eyebrow"><span /> Trajetória</p>
          <h2>Experiência que une <em>execução e liderança.</em></h2>
        </div>
        <div className="timeline">
          {experiences.map((experience) => (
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

      <section className="section skills" id="competencias">
        <div className="section-heading wide-heading">
          <div>
            <p className="eyebrow"><span /> Competências</p>
            <h2>Stack ampla. <em>Fundamentos sólidos.</em></h2>
          </div>
          <p>Escolho tecnologias a partir do problema, dos requisitos não funcionais e do contexto do negócio.</p>
        </div>
        <div className="skill-grid">
          {skillGroups.map((group) => (
            <article key={group.title}>
              <span className="skill-index">{group.index}</span>
              <h3>{group.title}</h3>
              <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </article>
          ))}
        </div>
        <div className="principles">
          <p>Princípios que orientam meu trabalho</p>
          <div>{["Clean Architecture", "SOLID", "DDD", "CQRS", "MVC", "MVVM", "Event-Driven Systems", "Multi-tenancy", "Observabilidade", "Testes automatizados", "Segurança", "LGPD", "CI/CD", "Blue/Green Deployment", "IA aplicada à engenharia"].map((item) => <span key={item}>{item}</span>)}</div>
        </div>
      </section>

      <section className="section education">
        <div className="section-heading">
          <p className="eyebrow"><span /> Formação</p>
          <h2>Aprendizado <em>contínuo.</em></h2>
        </div>
        <div className="education-grid">
          <article><span>2024</span><h3>Pós-graduação em Inteligência Artificial</h3><p>Uniminas EAD</p></article>
          <article><span>2024</span><h3>Pós-graduação em Cloud Computing</h3><p>Uniminas EAD</p></article>
          <article><span>2024</span><h3>Pós-graduação em Desenvolvimento Web</h3><p>Uniminas EAD</p></article>
          <article><span>2023</span><h3>Pós-graduação em Arquitetura de Software</h3><p>Uniminas EAD</p></article>
        </div>
      </section>

      <section className="contact-section" id="contato">
        <div className="contact-orb" aria-hidden="true">GM</div>
        <p className="eyebrow"><span /> Vamos conversar</p>
        <h2>Quer construir algo <em>relevante e escalável?</em></h2>
        <p>Estou disponível para oportunidades como Senior Software Engineer, Backend Specialist, Tech Lead e Software Architect.</p>
        <div className="contact-actions">
          <a className="button button-primary" href="mailto:gmarcone@gmail.com">Enviar um e-mail <Arrow /></a>
          <a className="button button-secondary" href="https://www.linkedin.com/in/george-marcone-morais-dos-santos-71466527/" target="_blank" rel="noreferrer">LinkedIn <Arrow /></a>
        </div>
      </section>

      <footer>
        <a className="brand footer-company-logo" href="#inicio" aria-label="GM Tech Solutions — início">
          <CompanyLogo className="brand-logo-full" />
        </a>
        <p>George Marcone • Recife, Pernambuco, Brasil</p>
        <p>© 2026 GM Tech Solutions</p>
      </footer>
    </main>
  );
}
