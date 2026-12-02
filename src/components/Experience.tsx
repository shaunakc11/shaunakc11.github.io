interface ExperienceProps {
  company: string;
  role: string;
  date: string;
  description: string;
  isLast?: boolean;
}

export const Experience: React.FC<ExperienceProps> = ({ company, role, date, description, isLast = false }) => {
  return (
    <div className="relative flex gap-4">
      <div className="relative flex w-5 flex-col items-center pt-1">
        <div className="relative z-10 flex h-5 w-5 items-center justify-center rounded-full border border-line bg-cell">
          <div className="experience-timeline-dot h-2 w-2 rounded-full bg-neutral-800" />
        </div>
        {!isLast && <div className="absolute left-1/2 top-6 h-full -translate-x-1/2 border-l border-line" />}
      </div>
      <div className="flex-1 pb-4">
        <div className="flex flex-col gap-1.5 border border-line bg-cell px-4 py-3.5">
          <div className="flex flex-col gap-0.5"><p className="text-[15px] font-medium text-ink">{role}</p><p className="text-[14px] text-muted">{company}</p></div>
          <div className="text-[13px] tabular-nums text-faint">{date}</div>
          {description ? <p className="text-[14px] leading-6 text-muted">{description}</p> : null}
        </div>
      </div>
    </div>
  );
};
