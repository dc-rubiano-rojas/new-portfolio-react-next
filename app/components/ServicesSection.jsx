const SERVICES = [
  { title: "Web Applications & MVPs", description: "Turn a product idea into a usable web application with React, Next.js, and APIs designed around your users." },
  { title: "AI Agents & Workflow Automation", description: "Connect conversational agents and LLMs with your business tools to support tasks, contextual responses, and automated workflows." },
  { title: "Backend, AWS & Production Support", description: "Build APIs and cloud services, investigate bugs, and improve existing systems with Node.js, Python, and AWS." },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 px-6 bg-[#0b0b0b] scroll-mt-24">
      <p className="text-cyan-300 text-sm font-semibold mb-3">FOR TEAMS AND BUSINESSES</p>
      <h2 className="text-white text-3xl sm:text-4xl font-bold mb-5">How I Can Help</h2>
      <p className="text-gray-300 max-w-2xl mb-10">From a new feature to an existing production system, I work across the frontend, backend, and cloud to move your project forward.</p>
      <div className="grid md:grid-cols-3 gap-6">
        {SERVICES.map((service) => (
          <article key={service.title} className="rounded-2xl border border-gray-700 bg-[#141414] p-6">
            <h3 className="text-white text-xl font-semibold mb-3">{service.title}</h3>
            <p className="text-gray-300 leading-relaxed">{service.description}</p>
          </article>
        ))}
      </div>
      <div className="mt-10 flex flex-col sm:flex-row gap-5 sm:items-center">
        <a href="#contact" className="rounded-full bg-gradient-to-r from-purple-600 to-blue-600 px-7 py-3 text-white font-semibold text-center">Tell Me About Your Project</a>
        <p className="text-gray-400 text-sm">Hiring? Explore my experience and selected work below.</p>
      </div>
    </section>
  );
}
