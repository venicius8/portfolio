interface TechComponentProps {
  stacks: string[];
  color: string;
  title: string;
}

export default function TechComponent({
  stacks,
  color = "bg-neutral-900 text-white border-neutral-800",
  title,
}: TechComponentProps) {
  return (
    <section
      className={`rounded-2xl border p-6 shadow-sm my-4 transition-colors ${color}`}
    >
      <div className="mb-4 flex items-center justify-between gap-2">
        <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
        <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-medium opacity-80">
          {stacks.length} {stacks.length === 1 ? "tech" : "techs"}
        </span>
      </div>

      <ul className="flex flex-wrap gap-2">
        {stacks.map((tech) => (
          <li
            key={tech}
            className="rounded-lg border border-current/15 bg-current/5 px-3 py-1.5 text-sm font-medium transition-transform duration-150 hover:-translate-y-0.5"
          >
            {tech}
          </li>
        ))}
      </ul>
    </section>
  );
}
