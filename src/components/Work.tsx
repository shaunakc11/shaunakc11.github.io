import Image from "next/image"
import Link from "next/link"

interface WorkProps {
  name: string
  description: string
  imageName: string
  link?: string
  // full path override, for when the preview isn't a png in /works
  imageSrc?: string
}

export const Work: React.FC<WorkProps> = ({ name, description, imageName, link, imageSrc }) => {
  const src = imageSrc || `/works/${imageName}.png`
  const isInternal = link?.startsWith("/")

  const content = (
    <div className="flex flex-col gap-1 p-4">
      <Image
        className="aspect-[16/9] w-full border border-line object-cover object-top"
        src={src}
        alt="work"
        height="400"
        width="720"
        unoptimized={src.endsWith(".gif")}
      />
      <span className="mt-2 text-[15px] font-semibold text-ink">{name}</span>
      <span className="text-[14.5px] leading-6 text-muted">{description}</span>
    </div>
  )

  return (
    <div className="group h-full w-full overflow-hidden bg-cell transition-colors hover:bg-cell-alt">
      {isInternal ? (
        <Link href={link!}>{content}</Link>
      ) : (
        <a href={link || ""} rel="noopener noreferrer" target="_blank">{content}</a>
      )}
    </div>
  )
}
