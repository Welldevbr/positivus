interface HeadingSectionProps {
  title: string;
  description?: string;
}

export function HeadingSection({ title, description }: HeadingSectionProps) {
  return (
    <div className="flex items-center gap-10">
      <h2 className="text-[40px] leading-tight font-medium bg-primary px-2 rounded-lg">
        {title}
      </h2>
      {description && <p className="text-lg max-w-2xl">{description}</p>}
    </div>
  );
}
