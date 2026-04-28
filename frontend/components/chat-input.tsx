"use client";

import { SendHorizontal } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";

export function ChatInput({
  onSend,
  onTyping
}: {
  onSend: (value: string) => Promise<void>;
  onTyping?: (value: string) => void;
}) {
  const [value, setValue] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const resizeTextarea = () => {
    const textarea = textareaRef.current;
    if (!textarea) {
      return;
    }

    textarea.style.height = "0px";
    textarea.style.height = `${Math.min(textarea.scrollHeight, 160)}px`;
  };

  const clearComposer = () => {
    setValue("");
    requestAnimationFrame(() => {
      const textarea = textareaRef.current;
      if (textarea) {
        textarea.style.height = "0px";
      }
      resizeTextarea();
    });
  };

  return (
    <form
      className="border-t border-border px-3 py-2.5"
      onSubmit={async (event) => {
        event.preventDefault();
        if (!value.trim()) {
          return;
        }

        const nextValue = value;
        clearComposer();
        await onSend(nextValue);
      }}
    >
      <div className="flex items-end gap-3">
        <Textarea
          ref={textareaRef}
          value={value}
          onChange={(event) => {
            const nextValue = event.target.value;
            setValue(nextValue);
            onTyping?.(nextValue);
            resizeTextarea();
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              void (async () => {
                if (!value.trim()) {
                  return;
                }

                const nextValue = value;
                clearComposer();
                await onSend(nextValue);
              })();
            }
          }}
          placeholder="Write a message..."
          rows={1}
          className="max-h-40 min-h-[40px] resize-none py-2"
        />
        <Button type="submit" size="icon" className="h-10 w-10 rounded-lg">
          <SendHorizontal className="h-4 w-4" />
        </Button>
      </div>
    </form>
  );
}
