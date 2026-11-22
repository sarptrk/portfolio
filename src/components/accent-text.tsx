// Renders a sentence with one word in the accent blue (max one highlighted word per screen).
// The word to highlight comes from src/content, so this component holds no copy.
export function AccentText({ text, accent }: { text: string; accent: string }) {
  const index = text.lastIndexOf(accent);
  if (index === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, index)}
      <span className="text-accent">{accent}</span>
      {text.slice(index + accent.length)}
    </>
  );
}
