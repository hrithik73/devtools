"use client";

import { useMemo, useState, useEffect } from "react";
import JsonView from "@uiw/react-json-view";
import { darkTheme } from "@uiw/react-json-view/dark";

interface JSONVisualizerProps {
  data: unknown;
  searchTerm?: string;
}

export default function JSONVisualizer({
  data,
  searchTerm = "",
}: JSONVisualizerProps) {
  const [isDark, setIsDark] = useState(false);

  // Detect dark mode from document class
  useEffect(() => {
    const checkTheme = () => {
      setIsDark(document.documentElement.classList.contains("dark"));
    };

    // Check on mount
    checkTheme();

    // Watch for theme changes
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  // Filter data based on search term
  const filteredData = useMemo(() => {
    if (!searchTerm.trim()) {
      return data;
    }

    const searchLower = searchTerm.toLowerCase();

    const filterObject = (obj: unknown): unknown => {
      if (obj === null || obj === undefined) {
        return obj;
      }

      if (typeof obj === "string") {
        return obj.toLowerCase().includes(searchLower) ? obj : null;
      }

      if (typeof obj === "number" || typeof obj === "boolean") {
        return String(obj).toLowerCase().includes(searchLower) ? obj : null;
      }

      if (Array.isArray(obj)) {
        const filtered = obj
          .map((item) => filterObject(item))
          .filter((item) => item !== null);
        return filtered.length > 0 ? filtered : null;
      }

      if (typeof obj === "object") {
        const filtered: Record<string, unknown> = {};
        let hasMatch = false;

        for (const [key, value] of Object.entries(obj)) {
          const keyMatches = key.toLowerCase().includes(searchLower);
          const filteredValue = filterObject(value);

          if (keyMatches || filteredValue !== null) {
            filtered[key] = filteredValue !== null ? filteredValue : value;
            hasMatch = true;
          }
        }

        return hasMatch ? filtered : null;
      }

      return obj;
    };

    return filterObject(data);
  }, [data, searchTerm]);

  if (filteredData === null || filteredData === undefined) {
    return (
      <div className="flex items-center justify-center h-full text-muted-foreground/60 text-sm">
        No matches found for "{searchTerm}"
      </div>
    );
  }

  return (
    <div className="overflow-auto flex-1 h-full scrollbar-thin scrollbar-thumb-border scrollbar-track-transparent">
      <div className="p-6 json-view-wrapper">
        <div className="space-y-1">
          <JsonView
            key={isDark ? "dark" : "light"}
            value={filteredData}
            displayDataTypes={false}
            displayObjectSize={true}
            enableClipboard={true}
            collapsed={1}
            highlightUpdates={false}
            style={{
              backgroundColor: "transparent",
              fontFamily: "var(--font-mono), monospace",
              ...(isDark ? darkTheme : {}),
            }}
          />
        </div>
      </div>
    </div>
  );
}
