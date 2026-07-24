type SectionHeaderProps = {
  title: string;
  subtitle: string;
};

export default function SectionHeader({
  title,
  subtitle,
}: SectionHeaderProps) {
  return (
    <div className="mb-16 text-center">
      <span className="rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-600">
        {title}
      </span>

      <h2 className="mt-6 text-3xl font-bold text-gray-900 md:text-4xl">
        {subtitle}
      </h2>
    </div>
  );
}