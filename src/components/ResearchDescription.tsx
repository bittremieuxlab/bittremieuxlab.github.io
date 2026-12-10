export default function ResearchDescription({ description }: { description: string }) {
  const parts = description.split(/(?<!\w)_([^_\r\n]+)_(?!\w)/);

  return <>{parts.map((part, index) => (index % 2 ? <em key={index}>{part}</em> : part))}</>;
}
