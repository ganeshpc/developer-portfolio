function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-[#F7F8FB] p-4">
      {children}
    </div>
  );
}

function Node({
  label,
  tone,
}: {
  label: string;
  tone: "blue" | "green" | "amber" | "slate";
}) {
  const tones = {
    blue: "bg-[#E8F1FF] text-[#1D4ED8]",
    green: "bg-[#E7F6EE] text-[#047857]",
    amber: "bg-[#FFF4E5] text-[#C2410C]",
    slate: "bg-white text-[#334155]",
  };

  return (
    <span
      className={`rounded-lg px-2.5 py-1.5 text-[11px] font-medium shadow-[0_1px_0_rgba(15,23,42,0.04)] ${tones[tone]}`}
    >
      {label}
    </span>
  );
}

export function ProjectArt({ slug }: { slug: string }) {
  if (slug === "ai-incident-investigation-platform") {
    return (
      <Frame>
        <div className="flex items-center gap-2">
          <div className="flex flex-col gap-1.5">
            <Node label="Logs" tone="slate" />
            <Node label="Job history" tone="slate" />
            <Node label="Releases" tone="slate" />
          </div>
          <span className="text-[#94A3B8]" aria-hidden>
            →
          </span>
          <Node label="LLM agent" tone="blue" />
          <span className="text-[#94A3B8]" aria-hidden>
            →
          </span>
          <Node label="Cited report" tone="green" />
        </div>
      </Frame>
    );
  }

  if (slug === "deployer") {
    return (
      <Frame>
        <div className="grid w-full max-w-[280px] grid-cols-2 gap-2">
          <Node label="Web app" tone="slate" />
          <Node label="API" tone="blue" />
          <Node label="Kafka" tone="amber" />
          <Node label="Build" tone="green" />
        </div>
      </Frame>
    );
  }

  return (
    <Frame>
      <svg viewBox="0 0 300 150" className="h-full w-full" aria-hidden>
        <rect x="18" y="48" width="72" height="36" rx="8" fill="#E8F1FF" />
        <rect x="114" y="18" width="72" height="36" rx="8" fill="#E7F6EE" />
        <rect x="114" y="78" width="72" height="36" rx="8" fill="#FFF4E5" />
        <rect x="210" y="48" width="72" height="36" rx="8" fill="#EEF2FF" />
        <path
          d="M90 66 H114 M186 36 H198 V66 H210 M186 96 H198 V66"
          stroke="#94A3B8"
          strokeWidth="1.5"
          fill="none"
        />
        <text x="54" y="70" textAnchor="middle" fontSize="11" fill="#1D4ED8" fontFamily="ui-sans-serif, system-ui">
          Engine
        </text>
        <text x="150" y="40" textAnchor="middle" fontSize="11" fill="#047857" fontFamily="ui-sans-serif, system-ui">
          Postgres
        </text>
        <text x="150" y="100" textAnchor="middle" fontSize="11" fill="#C2410C" fontFamily="ui-sans-serif, system-ui">
          Kafka
        </text>
        <text x="246" y="70" textAnchor="middle" fontSize="11" fill="#3730A3" fontFamily="ui-sans-serif, system-ui">
          Worker
        </text>
      </svg>
    </Frame>
  );
}
