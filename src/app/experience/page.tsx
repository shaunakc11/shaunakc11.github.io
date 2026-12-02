import { experiences } from "@/lib/experiences";
import { PageHeader } from "@/components/PageHeader";

export default function Page() {
  return (
    <div className="pb-12 pt-10 sm:pt-16">
      <PageHeader title="Experience" subtitle="A few places I've worked." />
      <ul>
        {experiences.map((exp, i) => (
          <li key={`${exp.company}-${i}`} className={i === 0 ? "pt-8" : "mt-8 border-t border-line pt-8"}>
            <h2 className="text-[16px] font-medium text-ink">{exp.company}</h2>
            <p className="mt-1 text-[14px] tabular-nums text-faint">
              {exp.role} · {exp.date.replace(" - ", " – ")}
            </p>
            {exp.description ? (
              <p className="mt-3 max-w-[62ch] text-[15px] leading-[1.7] text-muted">{exp.description}</p>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
