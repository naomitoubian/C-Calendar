"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function BottomNav() {
  const pathname = usePathname();

  // Hide nav on welcome and onboarding paths
  if (pathname === "/welcome" || pathname?.startsWith("/onboarding")) {
    return null;
  }

  const navItems = [
    {
      name: "Dashboard",
      href: "/dashboard",
      icon: "calendar_month",
    },
    {
      name: "Toolkit",
      href: "/toolkit",
      icon: "psychology",
    },
    {
      name: "Insights",
      href: "/insights",
      icon: "monitoring",
    },
    {
      name: "Settings",
      href: "/settings",
      icon: "settings",
    },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-slate-200 pb-safe shadow-[0_-10px_40px_-10px_rgba(0,0,0,0.05)]">
      <div className="flex justify-around items-center px-2 py-3 max-w-lg mx-auto w-full relative">
        {navItems.map((item, index) => {
          const isActive = pathname?.startsWith(item.href);
          
          // Add FAB spacing if we want to insert one later
          // if (index === 2) {
          //   return <div key="spacer" className="w-16" />;
          // }

          return (
            <Link
              key={item.name}
              href={item.href}
              className="flex flex-col items-center justify-center gap-1 w-16 group"
            >
              <div
                className={`w-12 h-8 rounded-full flex items-center justify-center transition-colors ${
                  isActive
                    ? "bg-[var(--primary-accent)]/10 text-[var(--primary-accent)]"
                    : "text-slate-400 group-hover:text-[var(--primary-accent)]"
                }`}
              >
                <span
                  className={`material-symbols-outlined text-[24px] ${
                    isActive ? "font-bold" : ""
                  }`}
                >
                  {item.icon}
                </span>
              </div>
              <span
                className={`text-[10px] transition-colors ${
                  isActive
                    ? "font-semibold text-[var(--primary-accent)]"
                    : "font-medium text-slate-400 group-hover:text-[var(--primary-accent)]"
                }`}
              >
                {item.name}
              </span>
            </Link>
          );
        })}
      </div>
      <div className="h-4 w-full bg-white"></div>
    </div>
  );
}
