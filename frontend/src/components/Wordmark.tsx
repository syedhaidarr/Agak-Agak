export function Wordmark({ small = false }: { small?: boolean }) {
  return (
    <h1 className="wordmark" style={small ? { fontSize: 18 } : { fontSize: 26 }}>
      Agak<span className="word-squiggle">·</span>Agak
    </h1>
  );
}
