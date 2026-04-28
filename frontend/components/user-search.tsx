"use client";

import { Loader2, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { searchUsers } from "@/lib/api";
import { cn } from "@/lib/utils";
import type { SearchUserResult } from "@/types/chat";
import { Avatar } from "./avatar";
import { Input } from "./ui/input";

export function UserSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchUserResult[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(async () => {
      if (!query.trim()) {
        setResults([]);
        return;
      }

      setLoading(true);
      const users = await searchUsers(query);
      setResults(users);
      setLoading(false);
    }, 280);

    return () => window.clearTimeout(timer);
  }, [query]);

  return (
    <div className="space-y-3">
      <div className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-secondary" />
        <Input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search people"
          className="pl-11"
        />
      </div>
      <div className="space-y-2">
        {loading ? (
          <div className="flex items-center gap-2 px-2 text-sm text-secondary">
            <Loader2 className="h-4 w-4 animate-spin" />
            Searching...
          </div>
        ) : null}
        {results.map((user) => (
          <div key={user.id} className={cn("flex items-center gap-3 rounded-2xl border border-border/70 bg-background/70 p-3")}>
            <Avatar name={user.username} className="h-10 w-10" />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{user.username}</p>
              <p className="truncate text-xs text-secondary">{user.bio}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
