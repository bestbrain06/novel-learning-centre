type Props = { children: string; light?: boolean };

export default function SectionLabel({ children, light = false }: Props) {
  return (
    <p
      className={`mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] ${
        light ? "text-gold" : "text-teal"
      }`}
    >
      <span className="h-0.5 w-7 bg-gold" />
      {children}
    </p>
  );
}
