"use client";

import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Moon, Sun, X, Search, Code2, Sparkles } from "lucide-react";
import JSONVisualizer from "@/components/json-visualizer";

export default function Home() {
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const [visualData, setVisualData] = useState<unknown>(null);
  const [isDark, setIsDark] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    // Check localStorage and system preference on mount
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;

    if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
      setIsDark(true);
      document.documentElement.classList.add("dark");
    } else {
      setIsDark(false);
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = () => {
    const newDarkState = !isDark;
    setIsDark(newDarkState);

    if (newDarkState) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  const handleVisualize = () => {
    try {
      setError("");
      const parsed = JSON.parse(input);
      setVisualData(parsed);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Invalid JSON");
      setVisualData(null);
    }
  };

  const handleFormat = () => {
    try {
      setError("");
      const parsed = JSON.parse(input);
      const formatted = JSON.stringify(parsed, null, 2);
      setInput(formatted);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Invalid JSON");
    }
  };

  const handleClear = () => {
    setInput("");
    setError("");
    setVisualData(null);
    setSearchTerm("");
  };

  return (
    <main className="h-screen w-screen bg-background flex flex-col overflow-hidden">
      {/* Header */}
      <header className="px-6 py-4 border-b border-border/50 backdrop-blur-sm bg-background/80">
        <div className="flex items-center justify-between max-w-[1920px] mx-auto">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Code2 size={20} className="text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-foreground tracking-tight">
                JSON Visualizer
              </h1>
              <p className="text-xs text-muted-foreground/80 mt-0.5">
                Parse, format, and explore JSON data
              </p>
            </div>
          </div>
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-lg hover:bg-muted/50 transition-all duration-200 group"
            aria-label="Toggle dark mode"
          >
            {isDark ? (
              <Sun
                size={18}
                className="text-foreground/70 group-hover:text-foreground transition-colors"
              />
            ) : (
              <Moon
                size={18}
                className="text-foreground/70 group-hover:text-foreground transition-colors"
              />
            )}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-1 gap-6 p-6 overflow-hidden max-w-[1920px] mx-auto w-full">
        {/* Input Section */}
        <div className="flex flex-col flex-1 min-w-0">
          <Card className="p-6 flex flex-col flex-1 overflow-hidden border-border/50 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <label className="text-sm font-medium text-foreground/90">
                Input
              </label>
              <div className="flex items-center gap-2">
                <Button
                  onClick={handleFormat}
                  size="sm"
                  variant="outline"
                  className="h-8 px-3 text-xs font-medium border-border/50 hover:bg-muted/50"
                >
                  <Sparkles size={14} className="mr-1.5" />
                  Format
                </Button>
                <Button
                  onClick={handleVisualize}
                  size="sm"
                  className="h-8 px-3 text-xs font-medium bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  Visualize
                </Button>
              </div>
            </div>
            <div className="flex-1 relative">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder='Paste your JSON here...\n\nExample:\n{\n  "name": "John",\n  "age": 30\n}'
                className="w-full h-full p-4 bg-muted/30 text-foreground font-mono text-sm rounded-lg border border-border/50 resize-none focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all duration-200 overflow-auto leading-relaxed"
                style={{ tabSize: 2 }}
              />
            </div>
            {error && (
              <div className="mt-4 p-3 bg-destructive/5 border border-destructive/20 rounded-lg text-destructive text-xs font-mono overflow-auto">
                <div className="font-semibold mb-1">Error:</div>
                {error}
              </div>
            )}
            {!error && !input && (
              <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground/60">
                <div className="h-px flex-1 bg-border/50" />
                <span>or use keyboard shortcuts</span>
                <div className="h-px flex-1 bg-border/50" />
              </div>
            )}
          </Card>
        </div>

        {/* Output Section */}
        <div className="flex flex-col flex-1 min-w-0">
          <Card className="p-6 flex flex-col flex-1 overflow-hidden border-border/50 shadow-sm bg-muted/20">
            <div className="flex items-center justify-between mb-4">
              <label className="text-sm font-medium text-foreground/90">
                Output
              </label>
              <div className="flex items-center gap-2 flex-1 max-w-sm ml-4">
                <div className="relative flex-1">
                  <Search
                    size={14}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground/50"
                  />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search..."
                    className="w-full pl-9 pr-8 py-2 bg-background/50 text-foreground text-xs rounded-lg border border-border/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all duration-200"
                  />
                  {searchTerm && (
                    <button
                      onClick={() => setSearchTerm("")}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-1 hover:bg-muted/50 rounded transition-colors"
                      aria-label="Clear search"
                    >
                      <X size={12} className="text-muted-foreground/60" />
                    </button>
                  )}
                </div>
                {visualData !== null && (
                  <Button
                    onClick={handleClear}
                    size="sm"
                    variant="ghost"
                    className="h-8 px-2 text-xs text-muted-foreground hover:text-foreground"
                  >
                    Clear
                  </Button>
                )}
              </div>
            </div>
            <div className="flex-1 min-h-0">
              {visualData ? (
                <JSONVisualizer data={visualData} searchTerm={searchTerm} />
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center px-8">
                  <div className="p-4 rounded-full bg-muted/50 mb-4">
                    <Code2 size={24} className="text-muted-foreground/40" />
                  </div>
                  <p className="text-sm font-medium text-foreground/60 mb-1">
                    No data to display
                  </p>
                  <p className="text-xs text-muted-foreground/60 max-w-xs">
                    Paste your JSON in the input field and click "Visualize" to
                    see the formatted output
                  </p>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </main>
  );
}
