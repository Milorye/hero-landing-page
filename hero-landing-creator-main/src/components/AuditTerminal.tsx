import { motion } from "framer-motion";

const lines = [
  { text: "~ hello, welcome ♡", color: "text-accent" },
  { text: "Loading projects...", color: "text-muted-foreground" },
  { text: "Scanning 12 fintech ventures...", color: "text-muted-foreground" },
  { text: "", color: "" },
  { text: "  payments/mobile-wallet      ✦  live", color: "text-foreground" },
  { text: "  lending/micro-credit        ✦  live", color: "text-foreground" },
  { text: "  savings/goal-tracker        ✦  live", color: "text-foreground" },
  { text: "  transfers/cross-border      ◌  building", color: "text-muted-foreground" },
  { text: "", color: "" },
  { text: "✦ 3 projects live · 1 in progress", color: "text-accent" },
  { text: "  impacting 50k+ users across 4 markets", color: "text-muted-foreground" },
];

const AuditTerminal = () => {
  return (
    <div className="border border-border bg-card/60 rounded-lg shadow-[var(--shadow-card)] overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
        <div className="w-2.5 h-2.5 rounded-full bg-destructive/50" />
        <div className="w-2.5 h-2.5 rounded-full bg-accent/50" />
        <div className="w-2.5 h-2.5 rounded-full bg-primary/50" />
        <span className="ml-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          portfolio
        </span>
      </div>
      <div className="p-4 font-mono text-[11px] leading-relaxed">
        {lines.map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              delay: 0.6 + i * 0.08,
              duration: 0.3,
              ease: [0.16, 1, 0.3, 1],
            }}
            className={line.color}
          >
            {line.text || "\u00A0"}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default AuditTerminal;
