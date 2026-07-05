interface DataPoint {
  label: string;
  before: number;
  after: number;
}

interface ResultsGraphProps {
  data?: DataPoint[];
}

const defaultData: DataPoint[] = [
  { label: 'Organic Traffic', before: 28, after: 100 },
  { label: 'Keyword Rankings', before: 35, after: 95 },
  { label: 'Conversions', before: 22, after: 88 },
];

export default function ResultsGraph({ data = defaultData }: ResultsGraphProps) {
  const maxVal = 100;

  return (
    <div className="my-12">
      <div className="flex items-center gap-6 mb-8 justify-center">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-brazil-blue/40" />
          <span className="font-sans text-sm text-muted">Before</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-brazil-green" />
          <span className="font-sans text-sm text-muted">After</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {data.map((item) => (
          <div key={item.label} className="text-center">
            <h4 className="font-serif text-lg font-semibold text-text-dark mb-4">{item.label}</h4>
            <div className="flex items-end justify-center gap-4 h-48">
              <div className="flex flex-col items-center gap-2">
                <div
                  className="w-16 bg-brazil-blue/40 rounded-t-lg transition-all duration-1000"
                  style={{ height: `${(item.before / maxVal) * 160}px` }}
                />
                <span className="font-sans text-xs text-muted">Before</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div
                  className="w-16 bg-brazil-green rounded-t-lg transition-all duration-1000 glow-green"
                  style={{ height: `${(item.after / maxVal) * 160}px` }}
                />
                <span className="font-sans text-xs text-brazil-green font-semibold">After</span>
              </div>
            </div>
            <p className="font-sans text-sm text-brazil-green font-bold mt-3">
              +{Math.round(((item.after - item.before) / item.before) * 100)}% improvement
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
