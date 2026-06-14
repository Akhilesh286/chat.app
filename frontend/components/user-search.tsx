'use client';

import { Loader2, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { searchUsers } from "@/lib/api";
import { useChatStore } from "@/store/chatStore";
import { cn } from "@/lib/utils";
import type { SearchUserResult } from "@/types/chat";
import { Avatar } from "./avatar";
import { Input } from "./ui/input";

const SEARCH_DELAY_MS = 280;

export function UserSearch() {
  const startConversation = useChatStore((state) => state.startConversation);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchUserResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [startingUserId, setStartingUserId] = useState<string | null>(null);

  useEffect(() => {
    let isActive = true;
    const trimmedQuery = query.trim();

    if (!trimmedQuery) {
      setResults([]);
      setError(null);
      setLoading(false);
      return () => {
        isActive = false;
      };
    }

    const timer = window.setTimeout(async () => {
      if (!isActive) {
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const users = await searchUsers(trimmedQuery);
        if (isActive) {
          setResults(users);
        }
      } catch (searchError) {
        if (isActive) {
          setResults([]);
          setError(searchError instanceof Error ? searchError.message : "Unable to search users right now.");
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    }, SEARCH_DELAY_MS);

    return () => {
      isActive = false;
      window.clearTimeout(timer);
    };
  }, [query]);

  const hasQuery = query.trim().length > 0;
  const showEmptyState = hasQuery && !loading && !error && results.length === 0;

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
        {error ? (
          <p className="px-2 text-sm text-red-500" role="status">
            {error}
          </p>
        ) : null}
        {showEmptyState ? (
          <p className="px-2 text-sm text-secondary" role="status">
            No users found.
          </p>
        ) : null}
        {results.map((user) => (
          <button
            key={user.id}
            type="button"
            disabled={startingUserId === user.id}
            className={cn(
              "flex w-full items-center gap-3 rounded-2xl border border-border/70 bg-background/70 p-3 text-left transition hover:border-primary/40 hover:bg-background",
              startingUserId === user.id && "opacity-70"
            )}
            onClick={async () => {
              setStartingUserId(user.id);
              try {
                await startConversation(user.id);
                setQuery("");
                setResults([]);
                setError(null);
              } finally {
                setStartingUserId(null);
              }
            }}
          >
            <Avatar name={user.username} className="h-10 w-10" />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{user.username}</p>
              <p className="truncate text-xs text-secondary">{user.bio}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
