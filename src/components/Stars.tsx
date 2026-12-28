export function Stars({ value = 5 }: { value?: number }) {
  return (
    <span className="inline-flex gap-0.5 text-gold" aria-label={`${value} / 5`}>
      {Array.from({ length: 5 }, (_, index) => (
        <span key={index}>{index < Math.round(value) ? "★" : "☆"}</span>
      ))}
    </span>
  );
}
