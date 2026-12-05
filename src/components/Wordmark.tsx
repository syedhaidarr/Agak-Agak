export function Wordmark({ small = false }: { small?: boolean }) {
  return (
    <h1 className="wordmark" style={small ? { fontSize: 20 } : { fontSize: 30 }}>
      Agak<span className="word-squiggle">·</span>Agak
    </h1>
  );
}
