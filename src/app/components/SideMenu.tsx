import Link from "next/link";

const menuItems = [
  { href: "/main", label: "アイテム一覧" },
  { href: "/items/create", label: "アイテム登録" },
  { href: "/rooms", label: "部屋一覧" },
  { href: "/trash", label: "ゴミ箱" },
];

export default function SideMenu() {
  return (
    <aside className="w-48 shrink-0 border-r border-slate-200 bg-slate-50 min-h-screen">
      <nav className="flex flex-col gap-1 p-3">
        {menuItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-slate-200"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
