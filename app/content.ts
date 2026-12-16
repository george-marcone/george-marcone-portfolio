export type Lang = "pt" | "en";

export const siteUrl = "https://george-portifolio.gestao-saude.tec.br";

export const links = {
  email: "gmarcone@gmail.com",
  demoEmail: "gmtechsolutions@outlook.com.br",
  linkedin: "https://www.linkedin.com/in/george-marcone-morais-dos-santos-71466527/",
  github: "https://github.com/george-marcone",
  youtube: "https://www.youtube.com/channel/UCuiM52on-qd_7W7xDUkb8yA",
  hemodinksPortfolio: "https://portfolio-hemodinks.gestao-saude.tec.br/",
  cvPt: "/curriculo-george-marcone.pdf",
  cvEn: "/cv-george-marcone-en.pdf",
};

type Experience = {
  period: string;
  company: string;
  role: string;
  text: string;
  highlights?: string[];
  tags: string[];
};

type Group = { title: string; items: string[] };

type Publication = { kicker: string; title: string; text: string; href: string };

type Content = {
  lang: Lang;
  htmlLang: string;
  title: string;
  description: string;
  nav: { about: string; experience: string; projects: string; articles: string; skills: string; contact: string; cv: string; switchLabel: string; switchHref: string };
  hero: {
    eyebrow: string;
    role: string;
    description: string;
    primary: string;
    secondary: string;
    featured: string;
    featuredText: string;
    company: string;
    companyText: string;
    cloudText: string;
    years: string;
    yearsText: string;
  };
  about: { eyebrow: string; title: [string, string]; paragraphs: string[] };
  strengths: { number: string; label: string; detail: string }[];
  experienceHeading: { eyebrow: string; title: [string, string] };
  experiences: Experience[];
  projectsHeading: { eyebrow: string; title: [string, string]; text: string };
  hemodinks: {
    index: string;
    summary: string;
    stats: { value: string; label: string }[];
    groups: Group[];
    tags: string[];
    portfolioButton: string;
    demoButton: string;
    demoSubject: string;
    note: string;
  };
  otherProjects: { index: string; title: string; text: string; tags: string[] }[];
  publicationsHeading: { eyebrow: string; title: [string, string]; text: string };
  publications: Publication[];
  readMore: string;
  skillsHeading: { eyebrow: string; title: [string, string]; text: string };
  skillGroups: Group[];
  principlesLabel: string;
  principles: string[];
  educationHeading: { eyebrow: string; title: [string, string] };
  education: { period: string; title: string; school: string }[];
  contact: { eyebrow: string; title: [string, string]; text: string; email: string; cv: string };
  footerLocation: string;
};

const sharedTags = {
  hemodinks: [".NET 10", "React", "Azure SQL", "Multi-tenant", "MFA", "LGPD", "PWA", "Web Push", "Full-Text Search", "Service Bus", "Clean Architecture", "CQRS", "Blue/Green", "OWASP ZAP", "New Relic", "Playwright", "Docker", "Claude Code", "Codex"],
};

export const content: Record<Lang, Content> = {
  pt: {
    lang: "pt",
    htmlLang: "pt-BR",
    title: "George Marcone | Líder técnico | Especialista em Sistemas da empresa i4Pro",
    description:
      "Portfólio de George Marcone: mais de 15 anos em engenharia de software, arquitetura, liderança técnica, .NET, React, Azure, DevOps e IA aplicada, incluindo o SaaS HemoDinks.",
    nav: { about: "Sobre", experience: "Experiência", projects: "Projetos", articles: "Artigos", skills: "Competências", contact: "Contato", cv: "Currículo", switchLabel: "EN", switchHref: "/en" },
    hero: {
      eyebrow: "Arquitetura • Desenvolvimento • Nuvem",
      role: "Líder técnico | Especialista em Sistemas da empresa i4Pro",
      description: "Mais de 15 anos construindo sistemas críticos, produtos digitais, plataformas SaaS e arquiteturas escaláveis.",
      primary: "Conheça meus projetos",
      secondary: "Fale comigo",
      featured: "Produto em destaque",
      featuredText: "SaaS multiclínica em produção para gestão, faturamento, controladoria, observabilidade e segurança operacional.",
      company: "Empresa",
      companyText: "Produtos digitais, engenharia, arquitetura e soluções cloud.",
      cloudText: "Azure • Containers • Serverless • Blue/Green",
      years: "anos",
      yearsText: "Experiência em tecnologia",
    },
    about: {
      eyebrow: "Sobre mim",
      title: ["Engenharia com visão de ", "produto e negócio."],
      paragraphs: [
        "Sou Líder técnico e Especialista em Sistemas na i4Pro, com mais de 15 anos de experiência em desenvolvimento, arquitetura, modernização e sustentação de sistemas corporativos nos setores de saúde, educação, governo e serviços digitais.",
        "Minha atuação combina liderança técnica, desenvolvimento full stack, arquitetura de software, cloud computing, DevOps, segurança e visão de negócio. Trabalho com .NET, C#, Node.js, TypeScript, React, Vue.js, SQL Server e Azure, aplicando Clean Architecture, SOLID, DDD, CQRS e boas práticas de engenharia. Na i4Pro, atuo em uma plataforma corporativa de gestão de comissões para o mercado de seguros e, pela GM Tech Solutions, desenvolvo e evoluo o HemoDinks, plataforma SaaS multiclínica já em produção.",
        "Atuo da descoberta à produção: transformo problemas complexos em soluções seguras, sustentáveis e preparadas para crescer, com proximidade do código, gestão de recursos em nuvem e capacidade de orientar pessoas e decisões.",
        "Aplico inteligência artificial de forma pragmática em especificação, arquitetura, implementação, testes e documentação, com ChatGPT, Codex, Claude Code e GitHub Copilot, agentes especializados configurados por AGENTS.md e CLAUDE.md e revisão humana em todas as entregas.",
      ],
    },
    strengths: [
      { number: "15+", label: "anos em tecnologia", detail: "Da engenharia de software à liderança e arquitetura." },
      { number: "8", label: "profissionais liderados", detail: "Mentoria, decisões técnicas e evolução de equipes." },
      { number: "4", label: "setores de atuação", detail: "Saúde, educação, governo e serviços digitais." },
    ],
    experienceHeading: { eyebrow: "Trajetória", title: ["Experiência que une ", "execução e liderança."] },
    experiences: [
      {
        period: "set. 2026 — atual",
        company: "i4Pro • Projeto CMI",
        role: "Líder Técnico | Especialista em Sistemas | .NET & React",
        text: "Alocado no projeto CMI (Comissão de Intermediação) de uma seguradora, plataforma corporativa de gestão, envio e aprovação de notas fiscais de comissões de corretores. Atuação full stack no desenvolvimento, evolução e sustentação da solução, abrangendo arquitetura de aplicações, integrações, segurança, regras de negócio e infraestrutura.",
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
        text: "Arquitetura, desenvolvimento, implantação e evolução contínua do HemoDinks, SaaS multiclínica em produção para gestão administrativa e controladoria de cirurgias: autenticação com MFA e isolamento de dados por clínica, LGPD, administração e custos da Azure, CI/CD com Blue/Green, segurança automatizada no pipeline, observabilidade e orquestração de agentes Codex e Claude Code orientada a riscos.",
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
    ],
    projectsHeading: {
      eyebrow: "Projetos selecionados",
      title: ["Soluções que conectam ", "tecnologia e impacto."],
      text: "Projetos em saúde, educação, governo e serviços digitais — da arquitetura à operação em produção.",
    },
    hemodinks: {
      index: "01 / PRODUTO SAAS",
      summary: "Plataforma SaaS multiclínica em produção para gestão e controladoria de cirurgias, com faturamento, agenda, relatórios, auditoria e isolamento dos dados de cada clínica — instalável como aplicativo e otimizada para celular.",
      stats: [
        { value: "1.700+", label: "testes automatizados na API" },
        { value: "800+", label: "testes automatizados no front" },
        { value: "900+", label: "pull requests revisados" },
        { value: "−50%", label: "tempo da suíte de testes (30 → 15 min)" },
      ],
      groups: [
        {
          title: "Segurança e LGPD",
          items: [
            "Login unificado com JWT, sessões, perfis, troca controlada de clínica e MFA (TOTP) para perfis administrativos",
            "Isolamento automático de dados por clínica em consultas, gravações, relacionamentos e arquivos",
            "CPF protegido em repouso e fora dos logs, trilha de auditoria de pacientes com retenção de 5 anos e exclusão lógica com motivo",
          ],
        },
        {
          title: "Produto",
          items: [
            "Controladoria e faturamento com glosas, recursos, repasses, recebimentos e indicadores de gestão",
            "Painel com cirurgias do dia, indicadores, alertas do INMET e notícias; agenda vinculada ao paciente com Web Push",
            "PWA instalável, layouts mobile, busca rápida (Ctrl+K), relatórios em PDF/XLSX e Full-Text Search",
          ],
        },
        {
          title: "Cloud e custos",
          items: [
            "Azure Container Apps, Functions, Azure SQL, Blob Storage e Service Bus dimensionados por custo e performance",
            "Blue/Green com revisão candidata sem tráfego, smoke tests, rollback e migrations desacopladas do deploy",
            "Início e parada da API por janela de uso com Azure Automation e Runbooks",
          ],
        },
        {
          title: "Qualidade e operação",
          items: [
            "Testes unitários, de integração e E2E com Playwright; OWASP ZAP, Dependabot e gate de dependências no CI",
            "Observabilidade com New Relic: SLOs, alertas e dashboards versionados no repositório",
            "Runbooks de recuperação, rotação de chaves e contingência; banco com identidade de privilégio mínimo",
          ],
        },
        {
          title: "IA na engenharia",
          items: [
            "Agentes Codex e Claude Code com AGENTS.md, CLAUDE.md e especialistas por área",
            "Delegação proporcional à complexidade e ao risco, sempre com revisão humana e rastreabilidade em issues e PRs",
          ],
        },
      ],
      tags: sharedTags.hemodinks,
      portfolioButton: "Ver portfólio do produto",
      demoButton: "Solicitar demonstração",
      demoSubject: "Solicitação de demonstração do HemoDinks",
      note: "Apresentação comercial do produto • Demonstração sob agendamento: gmtechsolutions@outlook.com.br",
    },
    otherProjects: [
      { index: "02 / SEBRAE-SP", title: "Mapa de Oportunidades V2", text: "Modernização de plataforma com dados do IBGE, geolocalização, autenticação, PDFs e automação de comunicação.", tags: ["Node.js", "Vue.js", "Laravel", "GCP"] },
      { index: "03 / EVENTO", title: "Feira do Empreendedor", text: "Backend para evento de grande porte com antifraude, integrações de SMS, e-mail, reCAPTCHA e migração de dados.", tags: ["Node.js", "Express", "APIs", "Automação"] },
      { index: "04 / SAÚDE", title: "Sistemas hospitalares críticos", text: "Evolução, sustentação e modernização de prontuários e plataformas de gestão utilizadas no Brasil e exterior.", tags: [".NET", "Oracle", "AWS", "AngularJS", "High Availability"] },
    ],
    publicationsHeading: {
      eyebrow: "Artigos e estudos de caso",
      title: ["Insights de ", "arquitetura e IA."],
      text: "Conteúdo técnico baseado na evolução do HemoDinks e nos desafios reais de engenharia.",
    },
    publications: [
      { kicker: "ESTUDO DE CASO / SEGURANÇA / LGPD", title: "Isolamento multiclínica e LGPD em um SaaS de saúde", text: "Como a clínica de cada requisição é resolvida, imposta no banco e auditada, e como dados sensíveis são protegidos.", href: "/estudos-de-caso/isolamento-multiclinica-lgpd" },
      { kicker: "ESTUDO DE CASO / DEVOPS / AZURE", title: "Blue/Green com custo sob controle no Azure", text: "Revisão candidata sem tráfego, migrations antes da promoção, rollback e API que liga e desliga por janela de uso.", href: "/estudos-de-caso/blue-green-azure-container-apps" },
      { kicker: "ESTUDO DE CASO / QUALIDADE / .NET", title: "Suíte de testes de 30,5 para 15,5 minutos", text: "Três mudanças medidas, sem tocar em código de produção, em uma suíte de quase 1.700 testes.", href: "/estudos-de-caso/suite-de-testes-mais-rapida" },
      { kicker: "ARTIGO TÉCNICO / CLAUDE CODE", title: "Orquestração de agentes com Claude Code", text: "CLAUDE.md, subagentes especializados, hooks, permissões e worktrees para delegar com segurança.", href: "/artigos/orquestracao-agentes-claude-code" },
      { kicker: "ARTIGO TÉCNICO / CODEX", title: "Orquestração inteligente de agentes Codex", text: "AGENTS.md, delegação por risco, agentes especializados e qualidade de software na prática.", href: "/artigos/orquestracao-agentes-codex" },
    ],
    readMore: "Ler",
    skillsHeading: { eyebrow: "Competências", title: ["Stack ampla. ", "Fundamentos sólidos."], text: "Escolho tecnologias a partir do problema, dos requisitos não funcionais e do contexto do negócio." },
    skillGroups: [
      { title: "Backend & APIs", items: ["C# / ASP.NET Core", "EF Core", "APIs REST", "Node.js / TypeScript", "NestJS / Express", "PHP / Laravel", "RabbitMQ / Service Bus", "Hangfire", "Integrações com ERP"] },
      { title: "Frontend", items: ["React", "Next.js", "Vue.js / Nuxt", "TypeScript", "PWA / Web Push", "AngularJS", "HTML5 / CSS"] },
      { title: "Cloud & DevOps", items: ["Azure Container Apps / Functions", "Azure SQL / Blob Storage", "Blue/Green e rollback", "GitHub Actions / CI/CD", "Docker", "Portainer / Traefik / Harbor", "Azure Automation", "AWS / GCP", "Gestão de custos em nuvem"] },
      { title: "Arquitetura & Dados", items: ["Clean Architecture", "DDD / CQRS", "Multi-tenancy", "Microsserviços", "Event-Driven", "SQL Server", "PostgreSQL", "Oracle", "MongoDB"] },
      { title: "IA aplicada à engenharia", items: ["Claude Code", "Codex", "ChatGPT", "GitHub Copilot", "AGENTS.md / CLAUDE.md", "Subagentes, hooks e permissões", "Spec-driven Development"] },
      { title: "Segurança, Qualidade & Observabilidade", items: ["Keycloak / OAuth2", "JWT / MFA", "LGPD", "Auditoria", "OWASP ZAP", "Playwright", "Testes automatizados", "New Relic / OpenTelemetry", "Grafana"] },
    ],
    principlesLabel: "Princípios que orientam meu trabalho",
    principles: ["Clean Architecture", "SOLID", "DDD", "CQRS", "Multi-tenancy", "Observabilidade", "Testes automatizados", "Segurança", "LGPD", "CI/CD", "Blue/Green Deployment", "IA aplicada à engenharia"],
    educationHeading: { eyebrow: "Formação", title: ["Aprendizado ", "contínuo."] },
    education: [
      { period: "Conclusão: dez. 2016", title: "Bacharelado em Ciência da Computação", school: "UNIFG — Universidade dos Guararapes" },
      { period: "2024", title: "Pós-graduação em Inteligência Artificial", school: "Uniminas EAD" },
      { period: "2024", title: "Pós-graduação em Cloud Computing", school: "Uniminas EAD" },
      { period: "2024", title: "Pós-graduação em Desenvolvimento Web", school: "Uniminas EAD" },
      { period: "2023", title: "Pós-graduação em Arquitetura de Software", school: "Uniminas EAD" },
    ],
    contact: {
      eyebrow: "Vamos conversar",
      title: ["Quer construir algo ", "relevante e escalável?"],
      text: "Aberto a conversas sobre liderança técnica, arquitetura de software, modernização de sistemas e projetos com a GM Tech Solutions.",
      email: "Enviar um e-mail",
      cv: "Baixar currículo (PDF)",
    },
    footerLocation: "George Marcone • Recife, Pernambuco, Brasil",
  },
  en: {
    lang: "en",
    htmlLang: "en",
    title: "George Marcone | Technical Lead | Systems Specialist at i4Pro",
    description:
      "Portfolio of George Marcone: 15+ years in software engineering, architecture and technical leadership with .NET, React, Azure, DevOps and applied AI, including the HemoDinks SaaS.",
    nav: { about: "About", experience: "Experience", projects: "Projects", articles: "Articles", skills: "Skills", contact: "Contact", cv: "Résumé", switchLabel: "PT", switchHref: "/" },
    hero: {
      eyebrow: "Architecture • Development • Cloud",
      role: "Technical Lead | Systems Specialist at i4Pro",
      description: "15+ years building critical systems, digital products, SaaS platforms and scalable architectures.",
      primary: "See my projects",
      secondary: "Get in touch",
      featured: "Featured product",
      featuredText: "Multi-clinic SaaS in production for management, billing, financial control, observability and operational security.",
      company: "Company",
      companyText: "Digital products, engineering, architecture and cloud solutions.",
      cloudText: "Azure • Containers • Serverless • Blue/Green",
      years: "years",
      yearsText: "In technology",
    },
    about: {
      eyebrow: "About me",
      title: ["Engineering with a ", "product and business mindset."],
      paragraphs: [
        "I am a Technical Lead and Systems Specialist at i4Pro, with 15+ years of experience developing, architecting, modernizing and maintaining enterprise systems in healthcare, education, government and digital services.",
        "My work combines technical leadership, full stack development, software architecture, cloud computing, DevOps, security and business vision. I work with .NET, C#, Node.js, TypeScript, React, Vue.js, SQL Server and Azure, applying Clean Architecture, SOLID, DDD, CQRS and sound engineering practices. At i4Pro I work on an enterprise commission management platform for the insurance market, and through GM Tech Solutions I build and evolve HemoDinks, a multi-clinic SaaS platform already in production.",
        "I work from discovery to production, turning complex problems into secure, sustainable solutions ready to grow, staying close to the code, managing cloud resources and guiding people and decisions.",
        "I apply AI pragmatically to specification, architecture, implementation, testing and documentation, using ChatGPT, Codex, Claude Code and GitHub Copilot, specialized agents configured through AGENTS.md and CLAUDE.md, and human review on every delivery.",
      ],
    },
    strengths: [
      { number: "15+", label: "years in technology", detail: "From software engineering to leadership and architecture." },
      { number: "8", label: "engineers led", detail: "Mentoring, technical decisions and team growth." },
      { number: "4", label: "industries", detail: "Healthcare, education, government and digital services." },
    ],
    experienceHeading: { eyebrow: "Career", title: ["Experience that combines ", "execution and leadership."] },
    experiences: [
      {
        period: "Sep 2026 — present",
        company: "i4Pro • CMI project",
        role: "Technical Lead | Systems Specialist | .NET & React",
        text: "Assigned to the CMI (Intermediation Commission) project of an insurance company, an enterprise platform for managing, submitting and approving brokers' commission invoices. Full stack work on development, evolution and support, covering application architecture, integrations, security, business rules and infrastructure.",
        highlights: [
          ".NET/C# backend: REST APIs, complex business rules and hierarchical approval, rejection and reversal workflows",
          "React frontend: interface evolution, functional improvements, fixes and API integration",
          "Security: Keycloak, OAuth2 and Identity Brokering, with roles, permissions and per-brokerage access control",
          "Enterprise integrations between web apps, .NET APIs, middleware and ERP systems",
          "SQL Server: scripts, automated migrations, validations and data structure maintenance",
          "Containerized environments with Docker, Portainer, Traefik, RabbitMQ, Harbor, Keycloak and Hangfire",
          "UAT fixes, exception handling, release, branch and pull request management, and deployment automation",
        ],
        tags: ["C#", "ASP.NET Core", "React", "JavaScript", "SQL Server", "Keycloak", "OAuth2", "RabbitMQ", "Hangfire", "Docker", "Portainer", "Traefik", "Harbor", "CI/CD"],
      },
      {
        period: "Feb 2026 — present",
        company: "GM Tech Solutions",
        role: "Founder & Lead Software Engineer",
        text: "Architecture, development, deployment and continuous evolution of HemoDinks, a multi-clinic SaaS in production for surgical administration and financial control: MFA authentication and per-clinic data isolation, LGPD compliance, Azure administration and cost control, Blue/Green CI/CD, automated security in the pipeline, observability and risk-based orchestration of Codex and Claude Code agents.",
        tags: [".NET 10", "React", "Azure", "Multi-tenant", "LGPD", "New Relic", "Playwright", "AI-assisted Engineering"],
      },
      {
        period: "Aug 2022 — Jan 2026",
        company: "CAST • Sebrae-SP",
        role: "Senior Software Engineer & Technical Lead",
        text: "Technical lead of a five-person team on strategic projects for Sebrae-SP, owning architecture decisions, code reviews, mentoring and development standards. Modernized platforms used by thousands of people, from architecture definition to production support.",
        highlights: [
          "Mapa de Oportunidades V2: modernization with IBGE census data, JWT, geolocation, PDFs and email automation",
          "Feira do Empreendedor 2025: Node.js backend with anti-fraud checks, SMS, email, reCAPTCHA and data migration",
          "SIP (Positive Inclusion System): DDD and REST architecture, backend, frontend and automated tests",
          "Course scheduling, QR code generator and pricing calculator for entrepreneurs",
        ],
        tags: ["Node.js", "TypeScript", "Vue.js", "React", ".NET", "PHP / Laravel", "GCP", "Azure", "DDD"],
      },
      {
        period: "2021 — 2022",
        company: "Pulsati • Digital Republic • Indra",
        role: "Tech Lead & Senior Software Engineer",
        text: "Technical lead of eight engineers supporting critical hospital systems and the Electronic Patient Record (Pulsati); senior backend engineer on payments integrated with iFood and on institutional communication for Fundação Bradesco (Digital Republic); full stack development with CQRS, microservices and JWT for UFRPE university systems (Indra).",
        tags: ["C#", ".NET", "SQL Server", "PostgreSQL", "Vue.js", "Redis", "Java / Oracle", "CQRS", "Azure", "AWS"],
      },
      {
        period: "2011 — 2021",
        company: "MV Sistemas",
        role: "Software Developer, Systems Analyst & Tech Lead",
        text: "Nearly a decade evolving hospital platforms in Brazil and abroad: technical leadership, migration from Flex to HTML5 and AngularJS, performance tuning, data migration tooling for client onboarding and support of critical on-premises and AWS environments.",
        tags: ["C#", ".NET", "Healthcare", "Oracle / PL-SQL", "AWS", "AngularJS"],
      },
      {
        period: "2008 — 2011",
        company: "Procenge • ITEP",
        role: "Software Developer",
        text: "Early career building mission-critical government systems and web applications that automated operational processes.",
        tags: ["VB.NET", "PHP", "MySQL", "Oracle", "SQL Server"],
      },
    ],
    projectsHeading: {
      eyebrow: "Selected projects",
      title: ["Solutions that connect ", "technology and impact."],
      text: "Projects in healthcare, education, government and digital services — from architecture to production.",
    },
    hemodinks: {
      index: "01 / SAAS PRODUCT",
      summary: "Multi-clinic SaaS in production for surgical management and financial control, with billing, scheduling, reports, auditing and isolated data for each clinic — installable as an app and optimized for mobile.",
      stats: [
        { value: "1,700+", label: "automated API tests" },
        { value: "800+", label: "automated frontend tests" },
        { value: "900+", label: "reviewed pull requests" },
        { value: "−50%", label: "test suite runtime (30 → 15 min)" },
      ],
      groups: [
        {
          title: "Security and LGPD",
          items: [
            "Unified login with JWT, sessions, roles, controlled clinic switching and TOTP MFA for administrative roles",
            "Automatic per-clinic data isolation across queries, writes, relationships and files",
            "National ID (CPF) encrypted at rest and kept out of logs, patient audit trail with 5-year retention and soft deletion with reason",
          ],
        },
        {
          title: "Product",
          items: [
            "Financial control and billing with denials, appeals, physician payouts, receivables and management KPIs",
            "Dashboard with today's surgeries, KPIs, weather alerts and news; patient-linked calendar with Web Push",
            "Installable PWA, mobile layouts, quick search (Ctrl+K), PDF/XLSX reports and Full-Text Search",
          ],
        },
        {
          title: "Cloud and cost",
          items: [
            "Azure Container Apps, Functions, Azure SQL, Blob Storage and Service Bus sized for cost and performance",
            "Blue/Green with a no-traffic candidate revision, smoke tests, rollback and migrations decoupled from deployment",
            "API started and stopped by usage window with Azure Automation runbooks",
          ],
        },
        {
          title: "Quality and operations",
          items: [
            "Unit, integration and Playwright E2E tests; OWASP ZAP, Dependabot and dependency gates in CI",
            "New Relic observability: SLOs, alerts and dashboards versioned in the repository",
            "Recovery, key rotation and contingency runbooks; least-privilege database identity",
          ],
        },
        {
          title: "AI in engineering",
          items: [
            "Codex and Claude Code agents with AGENTS.md, CLAUDE.md and domain specialists",
            "Delegation proportional to complexity and risk, always with human review and traceability in issues and PRs",
          ],
        },
      ],
      tags: sharedTags.hemodinks,
      portfolioButton: "View product portfolio",
      demoButton: "Request a demo",
      demoSubject: "HemoDinks demo request",
      note: "Product presentation (Portuguese) • Demo by appointment: gmtechsolutions@outlook.com.br",
    },
    otherProjects: [
      { index: "02 / SEBRAE-SP", title: "Mapa de Oportunidades V2", text: "Platform modernization with census data, geolocation, authentication, PDFs and communication automation.", tags: ["Node.js", "Vue.js", "Laravel", "GCP"] },
      { index: "03 / EVENT", title: "Feira do Empreendedor", text: "Backend for a large-scale event with anti-fraud checks, SMS, email and reCAPTCHA integrations and data migration.", tags: ["Node.js", "Express", "APIs", "Automation"] },
      { index: "04 / HEALTHCARE", title: "Critical hospital systems", text: "Evolution, support and modernization of patient records and management platforms used in Brazil and abroad.", tags: [".NET", "Oracle", "AWS", "AngularJS", "High Availability"] },
    ],
    publicationsHeading: {
      eyebrow: "Articles and case studies",
      title: ["Insights on ", "architecture and AI."],
      text: "Technical writing based on the evolution of HemoDinks and real engineering challenges (in Portuguese).",
    },
    publications: [
      { kicker: "CASE STUDY / SECURITY / LGPD", title: "Multi-clinic isolation and LGPD in a healthcare SaaS", text: "How each request's clinic is resolved, enforced in the database and audited, and how sensitive data is protected.", href: "/estudos-de-caso/isolamento-multiclinica-lgpd" },
      { kicker: "CASE STUDY / DEVOPS / AZURE", title: "Blue/Green with controlled cost on Azure", text: "No-traffic candidate revision, migrations before promotion, rollback and an API that starts and stops by usage window.", href: "/estudos-de-caso/blue-green-azure-container-apps" },
      { kicker: "CASE STUDY / QUALITY / .NET", title: "Test suite from 30.5 to 15.5 minutes", text: "Three measured changes, without touching production code, in a suite of almost 1,700 tests.", href: "/estudos-de-caso/suite-de-testes-mais-rapida" },
      { kicker: "ARTICLE / CLAUDE CODE", title: "Agent orchestration with Claude Code", text: "CLAUDE.md, specialized subagents, hooks, permissions and worktrees for safe delegation.", href: "/artigos/orquestracao-agentes-claude-code" },
      { kicker: "ARTICLE / CODEX", title: "Orchestrating Codex agents", text: "AGENTS.md, risk-based delegation, specialized agents and software quality in practice.", href: "/artigos/orquestracao-agentes-codex" },
    ],
    readMore: "Read",
    skillsHeading: { eyebrow: "Skills", title: ["Broad stack. ", "Solid fundamentals."], text: "I choose technologies based on the problem, the non-functional requirements and the business context." },
    skillGroups: [
      { title: "Backend & APIs", items: ["C# / ASP.NET Core", "EF Core", "REST APIs", "Node.js / TypeScript", "NestJS / Express", "PHP / Laravel", "RabbitMQ / Service Bus", "Hangfire", "ERP integrations"] },
      { title: "Frontend", items: ["React", "Next.js", "Vue.js / Nuxt", "TypeScript", "PWA / Web Push", "AngularJS", "HTML5 / CSS"] },
      { title: "Cloud & DevOps", items: ["Azure Container Apps / Functions", "Azure SQL / Blob Storage", "Blue/Green and rollback", "GitHub Actions / CI/CD", "Docker", "Portainer / Traefik / Harbor", "Azure Automation", "AWS / GCP", "Cloud cost management"] },
      { title: "Architecture & Data", items: ["Clean Architecture", "DDD / CQRS", "Multi-tenancy", "Microservices", "Event-Driven", "SQL Server", "PostgreSQL", "Oracle", "MongoDB"] },
      { title: "AI-assisted engineering", items: ["Claude Code", "Codex", "ChatGPT", "GitHub Copilot", "AGENTS.md / CLAUDE.md", "Subagents, hooks and permissions", "Spec-driven Development"] },
      { title: "Security, Quality & Observability", items: ["Keycloak / OAuth2", "JWT / MFA", "LGPD (Brazilian GDPR)", "Auditing", "OWASP ZAP", "Playwright", "Automated testing", "New Relic / OpenTelemetry", "Grafana"] },
    ],
    principlesLabel: "Principles that guide my work",
    principles: ["Clean Architecture", "SOLID", "DDD", "CQRS", "Multi-tenancy", "Observability", "Automated testing", "Security", "LGPD", "CI/CD", "Blue/Green Deployment", "AI-assisted engineering"],
    educationHeading: { eyebrow: "Education", title: ["Continuous ", "learning."] },
    education: [
      { period: "Completed Dec 2016", title: "B.Sc. in Computer Science", school: "UNIFG — Universidade dos Guararapes" },
      { period: "2024", title: "Postgraduate degree in Artificial Intelligence", school: "Uniminas EAD" },
      { period: "2024", title: "Postgraduate degree in Cloud Computing", school: "Uniminas EAD" },
      { period: "2024", title: "Postgraduate degree in Web Development", school: "Uniminas EAD" },
      { period: "2023", title: "Postgraduate degree in Software Architecture", school: "Uniminas EAD" },
    ],
    contact: {
      eyebrow: "Let's talk",
      title: ["Want to build something ", "relevant and scalable?"],
      text: "Open to conversations about technical leadership, software architecture, system modernization and projects with GM Tech Solutions.",
      email: "Send an email",
      cv: "Download résumé (PDF)",
    },
    footerLocation: "George Marcone • Recife, Pernambuco, Brazil",
  },
};
