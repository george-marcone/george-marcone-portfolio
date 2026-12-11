import { CaseStudyPage, caseStudyMetadata, type CaseStudy } from "../case-study";

const study: CaseStudy = {
  slug: "isolamento-multiclinica-lgpd",
  seoTitle: "Isolamento multiclínica e LGPD em um SaaS de saúde | George Marcone",
  description:
    "Estudo de caso do HemoDinks: como a clínica de cada requisição é resolvida, imposta no banco com EF Core e auditada, e como CPF e dados de pacientes são protegidos conforme a LGPD.",
  date: "2026-12-11",
  dateLabel: "11 DEZ 2026",
  kicker: "ESTUDO DE CASO · SEGURANÇA · LGPD",
  title: ["Isolamento multiclínica e ", "LGPD em um SaaS de saúde"],
  subtitle:
    "Em um sistema que várias clínicas usam ao mesmo tempo, o dado de uma clínica nunca pode aparecer para outra. Veja como isso é garantido em camadas no HemoDinks.",
  tags: ["Multi-tenancy", ".NET 10", "EF Core", "LGPD", "Auditoria", "MFA"],
  context: [
    "O HemoDinks é uma plataforma SaaS multiclínica em produção para gestão e controladoria de cirurgias. Cada clínica tem seus pacientes, equipes, agenda, faturamento e arquivos, e um mesmo usuário pode atuar em mais de uma clínica.",
    "Em saúde, um vazamento entre clínicas não é só um bug: é um incidente de dados sensíveis. Por isso o isolamento não depende de cada desenvolvedor lembrar de filtrar uma consulta. Ele é imposto pela arquitetura, verificado por testes e registrado em auditoria.",
  ],
  sections: [
    {
      title: "A clínica vem da sessão, não da requisição",
      paragraphs: [
        "A clínica ativa é resolvida a partir da identidade autenticada. Um middleware confirma que o usuário existe, está ativo e tem vínculo com aquela clínica antes de qualquer regra de negócio rodar. Valores enviados pelo cliente, como cabeçalhos ou campos no corpo, não têm autoridade para trocar a clínica.",
        "A troca de clínica é uma operação explícita e controlada, disponível só para quem tem vínculo com mais de uma. Perfis administrativos ainda passam por verificação em duas etapas (MFA com TOTP).",
      ],
    },
    {
      title: "O banco aplica o filtro sozinho",
      paragraphs: [
        "Toda entidade que pertence a uma clínica implementa uma interface comum. No EF Core, essa interface recebe um filtro global de consulta, então leituras e listagens já saem restritas à clínica ativa sem código extra nos handlers.",
        "Gravar exige o mesmo cuidado. Antes de salvar, o contexto confere se a entidade e seus relacionamentos pertencem à clínica ativa. Chaves compostas ligam pacientes e usuários à sua clínica, de modo que uma referência cruzada falha no próprio banco.",
      ],
      list: [
        "Recurso de outra clínica responde 404, igual a um ID inexistente: não revela que o registro existe",
        "Operações de plataforma (sessões, identidade) usam um contexto de dados separado e deliberado",
        "Arquivos privados ficam em blobs com prefixo da clínica e só são entregues após checar o escopo do paciente",
      ],
    },
    {
      title: "Uma matriz de auditoria, não uma impressão",
      paragraphs: [
        "O isolamento foi auditado por família de recursos (usuários, pacientes, grupos médicos, agenda, faturamento, arquivos e exportações). Para cada uma, a matriz registra o que acontece quando a clínica B tenta ler, criar, editar, excluir ou exportar dados da clínica A, com o teste automatizado que comprova o resultado.",
        "Esses cenários rodam no CI. Uma regressão de isolamento quebra o build antes de chegar à produção.",
      ],
    },
    {
      title: "LGPD na prática",
      paragraphs: [
        "O CPF é criptografado em repouso com certificado e consultado por um hash com chave própria, o que permite buscar sem guardar o número em texto aberto. Ele também nunca aparece em logs, e as chaves têm um procedimento de rotação ensaiado.",
        "Os acessos e alterações em dados de pacientes geram uma trilha de auditoria por clínica: quem fez, qual ação, em qual recurso, o resultado e o IP truncado. A trilha nunca grava nome, CPF, conteúdo clínico ou o payload da requisição, e a retenção de 5 anos está declarada no aviso de privacidade.",
        "Excluir paciente, atendimento ou arquivo virou operação lógica com motivo. O histórico continua íntegro para auditoria, e inativar um paciente também desliga o acesso do titular.",
      ],
    },
    {
      title: "O que mudou na operação",
      paragraphs: [
        "Com o isolamento na infraestrutura de dados, uma funcionalidade nova já nasce isolada. A revisão de código se concentra na regra de negócio, e a auditoria deixa de ser um evento pontual para virar um conjunto de testes que roda a cada Pull Request.",
      ],
    },
  ],
  conclusionTitle: "Isolamento é arquitetura, não disciplina individual.",
  conclusion: [
    "Resolver a clínica pela sessão, filtrar no banco, validar na gravação, testar cada família de recursos e auditar sem expor dados sensíveis: cada camada cobre a falha possível da anterior. É isso que permite a um SaaS de saúde crescer em número de clínicas sem crescer em risco.",
  ],
};

export const metadata = caseStudyMetadata(study);

export default function Page() {
  return <CaseStudyPage study={study} />;
}
