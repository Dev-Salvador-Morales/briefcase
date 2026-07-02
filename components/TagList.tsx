type TagListProps = {
  items: string[];
};

export default function TagList({ items }: TagListProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span key={item} className="minimal-tag">
          {item}
        </span>
      ))}
    </div>
  );
}
