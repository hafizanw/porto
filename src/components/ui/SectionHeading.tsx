interface SectionHeadingProps {
  id: string;
  children: string;
}

export default function SectionHeading({ id, children }: SectionHeadingProps) {
  return (
    <h2
      id={id}
      className="text-[clamp(2rem,3.7vw,3.25rem)] leading-[1.1] font-semibold tracking-[-0.05em] text-balance"
    >
      {children}
    </h2>
  );
}
