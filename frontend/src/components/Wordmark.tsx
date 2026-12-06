export function Wordmark({ small = false }: { small?: boolean }) {
  return (
    <h1 className="wordmark" style={small ? { fontSize: 18 } : { fontSize: 24 }}>
      agak<span className="word-squiggle">·</span>agak
    </h1>
  );
}
