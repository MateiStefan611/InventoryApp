import { UserButton } from "@stackframe/stack";
import { BarChart3, Package, Plus, Settings } from "lucide-react";
import Link from "next/link";

export default function Sidebar({
  currentPath = "/dashboard",
}: {
  currentPath: string;
}) {
  const navigation = [
    { name: "Dashboard", href: "/dashboard", icon: BarChart3 },
    { name: "Inventory", href: "/inventory", icon: Package },
    { name: "Add Product", href: "/add-product", icon: Plus },
    { name: "Settings", href: "/settings", icon: Settings },
  ];

  return (
    <div className="fixed lef-0 top-0 bg-linear-to-br from-purple-700 to-yellow-400 text-white w-64 min-h-screen p-6 z-10">
      <div className="mb-8 ">
        <div className="flex items-center space-x-2 mb-4 ">
          <BarChart3 className="w-7 h-7" />
          <span className="text-lg - font-semibold">Inventory Clerk</span>
        </div>
      </div>
      <nav className="space-y-1 ">
        <div className="text-sm font-semibold uppercase">Inventory</div>
        {navigation.map((item, key) => {
            const IconComponent = item.icon
            const isActive = currentPath == item.href
          return (
            <Link
              href={item.href}
              key={key}
              className={`flex items-center space-x-3 px-5 py-2 rounded-lg ${isActive ? "bg-gradient-to-b from-purple-500 to-amber-600" : "hover:bg-purple-400"}`}
            >
              <IconComponent className="w-5 h-5"/>
              <span className="text-sm">{item.name}</span>
            </Link>
          );
        })}
      </nav>
      <div className="absolute bottom-0 left-0 right-0 p-6 ">
            <div className="flex items-center justify-between">
                <UserButton showUserInfo/>
            </div>
      </div>
    </div>
  );
}
