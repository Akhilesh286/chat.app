"use client";

import { Camera } from "lucide-react";
import { useEffect, useState } from "react";
import { useChatStore } from "@/store/chatStore";
import { Avatar } from "./avatar";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";

export function ProfileForm() {
  const currentUser = useChatStore((state) => state.currentUser);
  const updateProfile = useChatStore((state) => state.updateProfile);
  const [username, setUsername] = useState(currentUser?.username ?? "");
  const [bio, setBio] = useState(currentUser?.bio ?? "");
  const [preview, setPreview] = useState<string | undefined>(currentUser?.avatar);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setUsername(currentUser?.username ?? "");
    setBio(currentUser?.bio ?? "");
    setPreview(currentUser?.avatar);
  }, [currentUser]);

  return (
    <form
      className="space-y-5"
      onSubmit={async (event) => {
        event.preventDefault();
        setSaving(true);
        await updateProfile({ username, bio, avatar: preview });
        setSaving(false);
      }}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <Avatar name={username || currentUser?.username || "You"} src={preview} className="h-18 w-18 rounded-xl text-xl" />
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-border bg-sidebar px-3 py-2.5 text-sm font-medium transition hover:bg-background">
          <Camera className="h-4 w-4" />
          Avatar preview
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (!file) {
                return;
              }

              const reader = new FileReader();
              reader.onload = () => setPreview(typeof reader.result === "string" ? reader.result : undefined);
              reader.readAsDataURL(file);
            }}
          />
        </label>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold">Username</label>
        <Input value={username} onChange={(event) => setUsername(event.target.value)} placeholder="Your username" />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold">Bio</label>
        <Textarea value={bio} onChange={(event) => setBio(event.target.value)} placeholder="A short profile bio" />
      </div>

      <Button type="submit" className="min-w-32" disabled={saving}>
        {saving ? "Saving..." : "Save profile"}
      </Button>
    </form>
  );
}
