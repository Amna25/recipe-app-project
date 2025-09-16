import Link from "next/link";

export default function Sidebar({ active }) {
  const categories = [
    { name: "All recipes", href: "/" },
    { name: "Baking", href: "/baking" },
    { name: "Frying", href: "/frying" },
    { name: "Cooking", href: "/cooking" },
  ];
  return (
    <aside className="bg-white rounded-lg shadow p-6 w-56 flex flex-col gap-4">
      {categories.map((cat) => (
        <Link
          key={cat.name}
          href={cat.href}
          className={`block py-2 px-4 rounded font-semibold text-lg transition-all border-l-4 ${
            active === cat.name ? "border-blue-600 bg-blue-50 text-blue-700" : "border-transparent text-gray-700 hover:bg-gray-100"
          }`}
        >
          {cat.name}
        </Link>
      ))}
    </aside>
  );
}
