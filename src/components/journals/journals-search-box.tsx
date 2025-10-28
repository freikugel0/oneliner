"use client";

import { SearchIcon } from "lucide-react";
import InputStartIcon from "../input-start-icon";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDebounceCallback } from "@/hooks/useDebounce";
import { Spinner } from "../ui";
import { useTransition } from "react";

export default function JournalsSearchBox({
  initialValue,
}: {
  initialValue: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const update = useDebounceCallback((value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value.trim()) params.set("q", value.trim());
    else params.delete("q");
    startTransition(() => {
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    });
  }, 200);

  return (
    <div className="w-full flex justify-between items-center">
      <span className="text-xl">Your Journey</span>
      <div className="flex items-center gap-4">
        <InputStartIcon
          className="w-60"
          icon={
            isPending ? <Spinner variant="ring" /> : <SearchIcon size={16} />
          }
          placeholder="Search Entries"
          defaultValue={initialValue}
          onChange={(e) => update(e.target.value)}
        />
      </div>
    </div>
  );
}
