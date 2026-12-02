
interface BlogProps {
  title: string;
  description: string;
  date: string;
  slug: string;
  clamp?: boolean;
  isLast?: boolean;
}

export const Blog: React.FC<BlogProps> = ({ title, description, date, slug, clamp }) => {
  return (
    <div className="-mt-px">
      <div>
        <div className="flex flex-col gap-1.5 border border-line bg-cell px-4 py-3.5 transition-colors hover:bg-cell-alt">
          <p className="text-[15px] font-medium text-ink">{title}</p>
          <div className="flex gap-3 text-[13px] tabular-nums text-faint"><span>{date}</span></div>
          <p className={`text-[14px] leading-6 text-muted ${clamp ? "line-clamp-2" : ""}`}>{description}</p>
        </div>
      </div>
    </div>
  );
};
