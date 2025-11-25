export default function About() {
  const tools = [
    'Python', 'SQL', 'R', 'React', 'Laravel',
    'Kafka', 'Spark', 'Power BI', 'Tableau', 'Hadoop / Hive'
  ];

  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="card animate-fade-in">
          <h2 className="text-3xl font-bold mb-6">About Me</h2>
          <div className="space-y-6 text-gray-400 leading-relaxed">
            <p>
              Hi, I'm <span className="text-emerald-400 font-semibold">Gitau Waiganjo</span>,
              a software developer and data engineer from Kenya.
            </p>
            <div>
              <p className="mb-4">My primary tools of choice include:</p>
              <div className="flex flex-wrap gap-3">
                {tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-4 py-2 bg-gray-900/50 border border-gray-800 rounded-lg text-sm hover:border-emerald-500/50 hover:bg-gray-900/80 transition-all duration-300"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
            <p>
              Beyond coding, I enjoy design, data visualization, system architecture,
              and building solutions that create measurable impact.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
