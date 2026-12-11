import { CaseStudyPage, caseStudyMetadata, type CaseStudy } from "../case-study";

const study: CaseStudy = {
  slug: "suite-de-testes-mais-rapida",
  seoTitle: "Suíte de testes .NET de 30,5 para 15,5 minutos | George Marcone",
  description:
    "Estudo de caso do HemoDinks: como reduzir pela metade o tempo de uma suíte de quase 1.700 testes .NET com xUnit e SQL Server, sem alterar código de produção.",
  date: "2026-12-11",
  dateLabel: "11 DEZ 2026",
  kicker: "ESTUDO DE CASO · QUALIDADE · .NET",
  title: ["Suíte de testes de ", "30,5 para 15,5 minutos"],
  subtitle:
    "Uma suíte lenta faz a equipe rodar menos testes. Três mudanças medidas, sem tocar no código de produção, cortaram o tempo pela metade.",
  tags: [".NET 10", "xUnit", "SQL Server", "Testes de integração", "CI", "Performance"],
  context: [
    "A API do HemoDinks tem quase 1.700 testes automatizados, entre unitários, de integração com a API em memória e de integração com SQL Server real, incluindo Full-Text Search e o replay completo das migrations.",
    "A suíte completa levava 30,5 minutos em uma máquina de 12 núcleos. Na prática, isso empurrava a validação para o CI e alongava cada ciclo de revisão. O objetivo era reduzir o tempo sem enfraquecer nenhum teste.",
  ],
  numbers: [
    { value: "30m27s", label: "tempo inicial da suíte" },
    { value: "27m01s", label: "após reaproveitar o hash da senha no seed" },
    { value: "15m32s", label: "com GC de servidor e paralelismo 2x" },
    { value: "0", label: "falhas e testes ignorados ao final" },
  ],
  sections: [
    {
      title: "Medir antes de mudar",
      paragraphs: [
        "O primeiro passo foi descobrir onde o tempo ia. A subida de cada factory da API em memória era desproporcional, e o uso de CPU durante a execução paralela ficava abaixo do esperado. Eram dois problemas diferentes.",
      ],
    },
    {
      title: "O seed calculava 50 hashes caros por factory",
      paragraphs: [
        "Os usuários de teste eram criados com o hasher de senha real, PBKDF2 com 600 mil iterações. Eram cerca de 50 hashes por factory, mais da metade do tempo de subida.",
        "A correção calcula o hash da senha inicial uma única vez por processo, com o mesmo hasher real, e o reaproveita no seed. Login, troca e verificação de senha continuam usando o hasher real, e as iterações em produção não mudaram. Só isso tirou 3,5 minutos.",
      ],
    },
    {
      title: "Pausas de coleta travavam o paralelismo",
      paragraphs: [
        "Com várias APIs em memória no mesmo processo, as pausas do coletor de lixo em modo estação seguravam as classes que rodavam em paralelo, e a CPU ficava ociosa. O projeto de testes passou a usar GC de servidor, e o xUnit passou a usar o dobro de threads por núcleo.",
        "Um teste garante que o GC de servidor continua ligado, para a otimização não se perder numa mudança futura de configuração.",
      ],
    },
    {
      title: "Paralelismo maior expôs disputa no SQL Server",
      paragraphs: [
        "Com mais threads, várias classes passaram a criar e migrar bancos ao mesmo tempo no SQL Server do CI, e algumas estouravam o timeout padrão de 30 segundos. As 27 classes que usam SQL Server foram colocadas numa coleção serial: em série entre si, em paralelo com o resto da suíte. O timeout de conexão de teste foi centralizado em 120 segundos.",
      ],
      list: [
        "Nenhuma linha de código de produção alterada",
        "Nenhum teste removido, ignorado ou enfraquecido",
        "Runbook de contingência atualizado com o novo tempo de referência",
      ],
    },
  ],
  conclusionTitle: "Teste rápido é teste que a equipe roda.",
  conclusion: [
    "Metade do tempo significa validar a suíte completa localmente antes de abrir o Pull Request, e não só esperar o CI. O ganho veio de medir, separar causas e corrigir cada uma com uma salvaguarda, e não de cortar cobertura.",
  ],
};

export const metadata = caseStudyMetadata(study);

export default function Page() {
  return <CaseStudyPage study={study} />;
}
