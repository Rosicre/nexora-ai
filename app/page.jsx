const features = [
  {
    title: "Agentes de IA",
    description:
      "Assistentes inteligentes que ajudam sua equipe a transformar informação em ação.",
  },
  {
    title: "Automação de processos",
    description:
      "Menos tarefas repetitivas e fluxos de trabalho mais eficientes para o negócio.",
  },
  {
    title: "Análise de dados",
    description:
      "Indicadores e insights para acompanhar resultados e decidir com confiança.",
  },
];

export default function Home() {
  return (
    <main>
      <header>
        <div className="mark" aria-hidden="true">
          N
        </div>
        <div className="brand">
          nexora<span> ia</span>
        </div>
      </header>
      <section aria-labelledby="headline">
        <div className="eyebrow">Gestão empresarial inteligente</div>
        <h1 id="headline">
          Mais clareza para decidir.
          <br />
          <span>Mais inteligência para agir.</span>
        </h1>
        <p className="intro">
          A Nexora IA conecta agentes inteligentes, automação e análise de dados
          para otimizar processos e apoiar decisões estratégicas na sua empresa.
        </p>
      </section>
      <section className="features" aria-label="Recursos da Nexora IA">
        {features.map(({ title, description }) => (
          <article className="feature" key={title}>
            <strong>{title}</strong>
            <p>{description}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
