import { CaseStudyPage, caseStudyMetadata, type CaseStudy } from "../case-study";

const study: CaseStudy = {
  slug: "blue-green-azure-container-apps",
  seoTitle: "Blue/Green com custo sob controle no Azure Container Apps | George Marcone",
  description:
    "Estudo de caso do HemoDinks: deploy Blue/Green no Azure Container Apps com revisão candidata sem tráfego, migrations antes da promoção, rollback, GitHub Actions com OIDC e API que liga e desliga por janela de uso.",
  date: "2026-12-11",
  dateLabel: "11 DEZ 2026",
  kicker: "ESTUDO DE CASO · DEVOPS · AZURE",
  title: ["Blue/Green com ", "custo sob controle no Azure"],
  subtitle:
    "Publicar sem derrubar quem está usando, voltar atrás em minutos e não pagar por uma API ligada de madrugada: como o pipeline do HemoDinks equilibra disponibilidade e custo.",
  tags: ["Azure Container Apps", "Blue/Green", "GitHub Actions", "OIDC", "EF Core Migrations", "Azure Automation"],
  context: [
    "O HemoDinks é mantido por uma equipe enxuta, com orçamento definido para nuvem. Isso cria duas exigências que parecem opostas: o deploy precisa ser seguro o bastante para não interromper as clínicas, e a infraestrutura precisa ser barata o bastante para o produto se sustentar.",
    "A API roda no Azure Container Apps, os workers em Azure Functions, os dados em Azure SQL serverless e as imagens no GitHub Container Registry. O pipeline fica no GitHub Actions.",
  ],
  sections: [
    {
      title: "Um commit, um artefato",
      paragraphs: [
        "Cada commit da main passa uma única vez por restore em modo travado, build, testes (incluindo SQL Server real) e validação das migrations. Dali saem a imagem da API e o bundle de migrations, ambos marcados com o SHA do commit. O que é testado é exatamente o que vai para produção.",
        "As Actions de terceiros ficam fixadas por SHA completo, e um teste bloqueia tag ou branch no lugar do SHA. O Dependabot propõe as atualizações semanalmente.",
      ],
    },
    {
      title: "Aprovação e credenciais sem segredo fixo",
      paragraphs: [
        "Os jobs que tocam produção exigem aprovação no Environment de produção e se autenticam na Azure por OIDC, sem senha guardada no repositório. Deploy, migration e rollback compartilham o mesmo grupo de concorrência, então duas operações nunca disputam o mesmo ambiente.",
      ],
    },
    {
      title: "Migrations antes, candidata sem tráfego",
      paragraphs: [
        "As migrations rodam antes da nova versão subir, em um job próprio com novas tentativas. Se falharem, o deploy para ali. A regra que torna isso seguro é escrever migrations aditivas, compatíveis com a versão anterior da API.",
        "A nova versão sobe como revisão candidata, sem tráfego. Ela só é promovida depois de confirmar o SHA declarado, responder aos health checks de liveness e readiness e passar pelo preflight do proxy. Segredos como as chaves de proteção do CPF entram sempre por referência a secret, nunca copiados em texto.",
      ],
      list: [
        "Promoção troca o tráfego para a candidata somente após o smoke test",
        "Rollback é um workflow manual que devolve o tráfego à revisão anterior em minutos",
        "O rollback não desfaz schema; por isso as migrations são aditivas",
      ],
    },
    {
      title: "Custo como requisito de arquitetura",
      paragraphs: [
        "A API liga e desliga conforme a janela de uso das clínicas, com Azure Automation e Runbooks agendados. O banco serverless pausa quando ocioso. Para não confundir economia com lentidão, as métricas de latência no New Relic separam o cold start da API e o do SQL serverless do tempo normal de resposta.",
        "A retenção de imagens no GHCR é auditada e limpa por workflow próprio, e cada funcionalidade nova passa pela pergunta: isso gera custo recorrente? Se gera, fica fora até haver orçamento.",
      ],
    },
    {
      title: "Quando o GitHub Actions cai",
      paragraphs: [
        "Existe um runbook de contingência com a validação local equivalente ao CI, além de runbooks de recuperação de backup, ensaio de restauração e rotação de chaves. O pipeline é confiável, mas a operação não depende de ele estar no ar.",
      ],
    },
  ],
  conclusionTitle: "Segurança no deploy e custo baixo não são opostos.",
  conclusion: [
    "Artefato por commit, aprovação com OIDC, migrations aditivas antes da troca, candidata sem tráfego, rollback rápido e uma API que só fica ligada quando alguém está usando: com essas decisões, uma equipe pequena consegue publicar com frequência em um sistema de saúde sem abrir mão do orçamento.",
  ],
};

export const metadata = caseStudyMetadata(study);

export default function Page() {
  return <CaseStudyPage study={study} />;
}
