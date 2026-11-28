import WorksShowcase from "@/components/home/WorksShowcase";

export default function WorkArtifacts() {
  return (
    <div className="flex w-full flex-col items-center">
      <WorksShowcase />


      <section className="mt-24 w-full max-w-2xl rounded-xl border border-[#171717]/20 bg-[#f9ebe0] p-8 text-[#171717] shadow-2xl">
        <h2 className="font-[family-name:var(--font-hand)] text-3xl text-[#e35342] mb-5">
          Tools &amp; Craft
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 font-[family-name:var(--font-mono)] text-sm">
          {[
            "Python",
            "PyTorch",
            "TypeScript",
            "Next.js",
            "React.js",
            "FastAPI",
            "LangChain",
            "LangGraph",
            "Supabase",
            "PostgreSQL",
            "Tailwind CSS",
            "Docker",
          ].map((tech) => (
            <div
              key={tech}
              className="rounded border border-[#171717]/15 bg-[#f5e1cd] px-3 py-2"
            >
              {tech}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
