"use client";

interface SectionLabelProps {
  number: string;
  label: string;
  variant?: "light" | "dark";
}

const SectionLabel = ({ number, label, variant = "light" }: SectionLabelProps) => {
  const isDark = variant === "dark";
  
  return (
    <div className="flex items-center gap-3 mb-6">
      {/* Red dot */}
      <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
      
      {/* Number */}
      <span className={`text-sm font-medium ${isDark ? "text-white/60" : "text-black/50"}`}>
        {number}
      </span>
      
      {/* Line */}
      <span className={`w-8 h-px ${isDark ? "bg-white/30" : "bg-black/20"}`} />
      
      {/* Label */}
      <span className={`text-sm font-medium uppercase tracking-wider ${isDark ? "text-white/60" : "text-black/50"}`}>
        {label}
      </span>
    </div>
  );
};

export default SectionLabel;
