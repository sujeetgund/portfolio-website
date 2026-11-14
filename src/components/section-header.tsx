export function SectionHeader({ title, description }: { title: string; description?: string }) {
  return (
    <div className="mb-8">
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#1a1a1a] leading-tight m-0">
        {title}
      </h2>
      {description && <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#757575] max-w-prose m-0">{description}</p>}
    </div>
  );
}
