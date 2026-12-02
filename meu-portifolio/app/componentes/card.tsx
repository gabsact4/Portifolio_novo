import { FaArrowUpRightFromSquare, FaGithub } from "react-icons/fa6";

interface Projeto {
  numero: string;
  nome: string;
  categoria: string;
  descricao: string;
  tecnologias: string[];
  github: string;
}

const projetos: Projeto[] = [
  {
    numero: "01",
    nome: "Data Panic",
    categoria: "Monitoramento e alertas",
    descricao:
      "Plataforma para monitoramento de estações meteorológicas, processamento de telemetria e emissão de alertas de risco em tempo real.",
    tecnologias: ["NestJS", "TypeScript", "PostgreSQL", "MQTT", "Docker"],
    github: "https://github.com/Kernel-Panic-FatecSjc/KP-4DSM-API.git",
  },
  {
    numero: "02",
    nome: "Sistema de Controle de Horas",
    categoria: "Plataforma corporativa",
    descricao:
      "Sistema para registrar, aprovar e acompanhar horas, atividades e projetos, com serviços integrados e interface web.",
    tecnologias: ["Java", "Spring Boot", "Next.js", "MySQL", "Docker"],
    github: "https://github.com/Kernel-Panic-FatecSjc/KP-3DSM-API-FRONTEND.git",
  },
  {
    numero: "03",
    nome: "CRM Newe — Chronos",
    categoria: "Gestão de relacionamento",
    descricao:
      "Aplicação para centralizar informações de clientes, treinamentos, vendas e operações em um único fluxo de trabalho.",
    tecnologias: ["TypeScript", "React", "Node.js", "Express", "MySQL"],
    github: "https://github.com/Team-Chronos/API-DSM-2SEMESTRE-2025.git",
  },
  {
    numero: "04",
    nome: "Análise de Mercado — Chronos",
    categoria: "Dados e inteligência de mercado",
    descricao:
      "Ferramenta de análise de tendências de mercado com processamento de dados e visualização de indicadores.",
    tecnologias: ["Python", "Flask", "Pandas", "NumPy", "MySQL"],
    github: "https://github.com/Team-Chronos/API-DSM-1SEMESTRE-2025.git",
  },
  {
    numero: "05",
    nome: "Projeto Embraer",
    categoria: "Projeto acadêmico",
    descricao:
      "Projeto acadêmico em equipe para analisar requisitos e propor uma solução para um desafio apresentado pela Embraer.",
    tecnologias: ["TypeScript", "React", "Node.js", "MySQL", "Prisma"],
    github: "https://github.com/gabsact4/AV3.git",
  },
  {
    numero: "06",
    nome: "Resort Hospedagem",
    categoria: "Reservas e hospedagem",
    descricao:
      "Sistema de gerenciamento de hospedagens e reservas, desenvolvido como aplicação web integrada a uma API.",
    tecnologias: ["TypeScript", "React", "Node.js", "Express", "MySQL"],
    github: "https://github.com/gabsact4/TP-II-AV5.git",
  },
  {
    numero: "07",
    nome: "Ollamo",
    categoria: "Inteligência artificial",
    descricao:
      "Assistente conversacional integrado ao Telegram com execução local de modelos por meio do Ollama.",
    tecnologias: ["Python", "Ollama", "Telegram API"],
    github: "https://github.com/anajrubim/Atividade_IHC.git",
  },
  {
    numero: "08",
    nome: "Mercadinho NoSQL",
    categoria: "Dados e persistência",
    descricao:
      "Estudo prático de bancos não relacionais com diferentes modelos de armazenamento aplicados a um sistema de mercado.",
    tecnologias: ["Python", "MongoDB", "Redis", "Cassandra", "Neo4j"],
    github: "https://github.com/gabsact4/Banco_Nao_Relacional.git",
  },
];

export default function ProjectsGrid() {
  return (
    <section id="projetos" className="bg-[#12140f] px-6 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-5 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 font-mono text-sm text-[#8ee08a]">PORTFÓLIO / 2024—2026</p>
            <h2 className="text-3xl font-semibold tracking-tight text-[#f2f4ef] md:text-5xl">
              Projetos selecionados
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-[#aab7a4] md:text-base">
            Sistemas, APIs e produtos desenvolvidos em equipe e em projetos acadêmicos.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {projetos.map((projeto) => (
            <article
              key={projeto.numero}
              className="group flex min-h-[310px] flex-col rounded-xl border border-[#30362c] bg-[#191d17] p-6 transition duration-200 hover:-translate-y-1 hover:border-[#6ca568] hover:bg-[#1d221b] md:p-7"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="font-mono text-sm text-[#7b8977]">{projeto.numero}</span>
                <span className="rounded-full border border-[#394438] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#aab7a4]">
                  {projeto.categoria}
                </span>
              </div>

              <h3 className="mb-3 text-xl font-semibold tracking-tight text-[#f2f4ef] md:text-2xl">
                {projeto.nome}
              </h3>
              <p className="mb-6 text-sm leading-6 text-[#aab7a4]">{projeto.descricao}</p>

              <ul className="mb-7 mt-auto flex flex-wrap gap-2" aria-label="Tecnologias">
                {projeto.tecnologias.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md bg-[#252c23] px-2.5 py-1.5 font-mono text-[11px] text-[#c1cbbb]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <a
                href={projeto.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2 border-t border-[#30362c] pt-4 text-sm font-medium text-[#8ee08a] transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8ee08a]"
              >
                <FaGithub aria-hidden="true" />
                Ver repositório
                <FaArrowUpRightFromSquare className="text-xs opacity-70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
