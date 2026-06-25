interface Props {
  title: string;
  subtitle?: string;
}

export default function PageHeader({
  title,
  subtitle,
}: Props) {
  return (
    <div className="mb-8">
      <div className="inline-flex px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-xs mb-3">
        SBI Multi-Agent AI System
      </div>

      <h1 className="text-3xl font-bold text-white">
        {title}
      </h1>

      {subtitle && (
        <p className="text-slate-400 mt-2">
          {subtitle}
        </p>
      )}
    </div>
  );
}