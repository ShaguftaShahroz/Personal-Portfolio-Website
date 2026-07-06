import Link from "next/link";

const categories = [
  { label: "Engineering", href: "/work" },
  { label: "Travel", href: "/travel" },
  { label: "Journal", href: "/journal" },
  { label: "Systems", href: "/journal" },
  { label: "GenAI", href: "/journal" },
  { label: "Life", href: "/instagram" },
];

type Props = {
  title?: string;
  className?: string;
};

export default function CategoryBrowse({
  title = "Browse by room",
  className = "",
}: Props) {
  return (
    <aside className={`category-browse ${className}`}>
      <h2 className="section-label mb-4">{title}</h2>
      <ul className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <li key={cat.label}>
            <Link href={cat.href} className="category-pill">
              {cat.label}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
