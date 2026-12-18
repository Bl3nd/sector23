"use client";

import { Loader2 } from "lucide-react";
import { useId, useRef, useState, useTransition } from "react";

import {
  Combobox,
  ComboboxArrow,
  ComboboxClear,
  ComboboxControlGroup,
  ComboboxIcon,
  ComboboxInput,
  ComboboxInputGroup,
  ComboboxInputGroupActions,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxList,
  ComboboxPopup,
  ComboboxPortal,
  ComboboxPositioner,
  ComboboxStatus,
  ComboboxTrigger,
} from "@/registry/sector23/ui/combobox";
import { Label } from "@/registry/sector23/ui/label";

interface User {
  id: string;
  name: string;
  username: string;
  role: string;
}

const directory: User[] = [
  { id: "1", name: "Ada Lovelace", username: "ada", role: "Engineering" },
  { id: "2", name: "Alan Turing", username: "aturing", role: "Research" },
  { id: "3", name: "Grace Hopper", username: "ghopper", role: "Engineering" },
  { id: "4", name: "Margaret Hamilton", username: "mhamilton", role: "Systems" },
  { id: "5", name: "Linus Torvalds", username: "ltorvalds", role: "Kernel" },
  { id: "6", name: "Katherine Johnson", username: "kjohnson", role: "Analytics" },
  { id: "7", name: "Tim Berners-Lee", username: "tbl", role: "Architecture" },
  { id: "8", name: "Barbara Liskov", username: "bliskov", role: "Design" },
];

async function searchUsers(query: string, signal: AbortSignal): Promise<User[]> {
  await new Promise<void>((resolve, reject) => {
    const timer = setTimeout(resolve, 400);
    signal.addEventListener(
      "abort",
      () => {
        clearTimeout(timer);
        reject(new DOMException("Aborted", "AbortError"));
      },
      { once: true },
    );
  });

  const normalized = query.trim().toLowerCase();
  return directory.filter(
    (user) =>
      user.name.toLowerCase().includes(normalized) ||
      user.username.toLowerCase().includes(normalized) ||
      user.role.toLowerCase().includes(normalized),
  );
}

export function ComboboxAsyncSearch() {
  const id = useId();
  const [searchResults, setSearchResults] = useState<User[]>([]);
  const [selectedValue, setSelectedValue] = useState<User | null>(null);
  const [searchValue, setSearchValue] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const abortControllerRef = useRef<AbortController | null>(null);

  const items =
    selectedValue && !searchResults.some((user) => user.id === selectedValue.id)
      ? [selectedValue, ...searchResults]
      : searchResults;

  function getStatus() {
    if (isPending) {
      return (
        <>
          <Loader2 className="size-3.5 animate-spin" />
          <span>Searching...</span>
        </>
      );
    }

    if (error) {
      return error;
    }

    if (searchValue.trim() === "") {
      return "Start typing to search users...";
    }

    if (searchResults.length === 0) {
      return `No users found for "${searchValue}".`;
    }

    return null;
  }

  return (
    <Combobox<User>
      items={items}
      filter={null}
      value={selectedValue}
      onValueChange={(nextValue) => {
        setSelectedValue(nextValue);
      }}
      itemToStringLabel={(user) => user.name}
      isItemEqualToValue={(item, value) => item.id === value.id}
      onInputValueChange={(nextSearchValue, { reason }) => {
        setSearchValue(nextSearchValue);

        abortControllerRef.current?.abort();

        if (nextSearchValue.trim() === "") {
          setSearchResults([]);
          setError(null);
          return;
        }

        if (reason === "item-press") {
          return;
        }

        const controller = new AbortController();
        abortControllerRef.current = controller;

        startTransition(async () => {
          setError(null);

          try {
            const results = await searchUsers(nextSearchValue, controller.signal);

            if (controller.signal.aborted) {
              return;
            }

            setSearchResults(results);
          } catch (err) {
            if (err instanceof DOMException && err.name === "AbortError") {
              return;
            }

            setError("Failed to fetch users. Please try again.");
            setSearchResults([]);
          }
        });
      }}
    >
      <ComboboxControlGroup className="w-64">
        <Label htmlFor={id}>Assign user</Label>
        <ComboboxInputGroup>
          <ComboboxInput id={id} placeholder="Search users..." />
          <ComboboxInputGroupActions>
            <ComboboxClear aria-label="Clear selection" />
            <ComboboxTrigger aria-label="Open popup">
              <ComboboxIcon />
            </ComboboxTrigger>
          </ComboboxInputGroupActions>
        </ComboboxInputGroup>
      </ComboboxControlGroup>
      <ComboboxPortal>
        <ComboboxPositioner>
          <ComboboxPopup>
            <ComboboxArrow />
            <ComboboxStatus>{getStatus()}</ComboboxStatus>
            <ComboboxList>
              {(user: User) => (
                <ComboboxItem key={user.id} value={user} className="py-1.5">
                  <div className="flex flex-col">
                    <span>{user.name}</span>
                    <span className="text-xs text-muted-foreground">
                      @{user.username} · {user.role}
                    </span>
                  </div>
                  <ComboboxItemIndicator />
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxPopup>
        </ComboboxPositioner>
      </ComboboxPortal>
    </Combobox>
  );
}
