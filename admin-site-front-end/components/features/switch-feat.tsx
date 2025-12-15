"use client";

import { Switch } from "@/components/ui/switch";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";

export function SwitchFeat() {
  const { theme, setTheme } = useTheme();

  const isDark = theme === "dark";

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <div className="flex items-center space-x-3">
      {/* Ícone à esquerda */}
      <div className="transition-transform">
        {isDark ? (
          <Moon className="w-5 h-5 text-yellow-300" />
        ) : (
          <Sun className="w-5 h-5 text-yellow-500" />
        )}
      </div>

      {/* Switch */}
      <Switch
        checked={isDark}
        onCheckedChange={toggleTheme}
        className="cursor-pointer"
      />
    </div>
  );
}
