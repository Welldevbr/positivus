interface HeadingSectionProps {
  title: string;
  description?: string;
}

export function HeadingSection({ title, description }: HeadingSectionProps) {
  return (
    <div className="flex flex-col gap-6 lg:items-center lg:gap-10 lg:flex-row">
      <h2 className="text-[40px] w-fit leading-tight font-medium bg-primary px-2 rounded-lg">
        {title}
      </h2>
      {description && <p className="text-lg max-w-2xl">{description}</p>}
    </div>
  );
}
