"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { axiosClient } from "@/api/client";
import { useRef, useEffect } from "react";
import { Button, Spinner } from "../ui";
import infiniteQueryJournalOptions from "@/api/queryOptions/journals";
import JournalItem from "./journal-item";

export default function JournalsInfiniteClient({
  search = "",
}: {
  search?: string;
}) {
  const { data, fetchNextPage, error, hasNextPage, isFetchingNextPage } =
    useInfiniteQuery(infiniteQueryJournalOptions(axiosClient, search));

  return (
    <div className="space-y-3">
      <ul className="space-y-2">
        {error ? (
          <div className="w-full flex justify-center">
            <span className="mx-auto text-gray-500">
              Error while fetching journals
            </span>
          </div>
        ) : (
          data &&
          data.pages
            .flatMap((p) => p.data)
            .map((j) => <JournalItem key={j.id} journal={j} />)
        )}
      </ul>

      <div className="flex justify-center p-4">
        <LoadMore
          disabled={!hasNextPage || isFetchingNextPage}
          onClick={() => fetchNextPage()}
          isFetching={isFetchingNextPage}
          hasNext={!!hasNextPage}
        />
      </div>
    </div>
  );
}

function LoadMore({
  disabled,
  onClick,
  isFetching,
  hasNext,
}: {
  disabled: boolean;
  onClick: () => void;
  isFetching: boolean;
  hasNext: boolean;
}) {
  const ref = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!ref.current || !hasNext || disabled) return;
    const el = ref.current;
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) onClick();
    });
    io.observe(el);
    return () => io.disconnect();
  }, [onClick, hasNext, disabled]);

  return (
    <Button
      type="button"
      variant={"outline"}
      ref={ref}
      onClick={onClick}
      disabled={disabled}
    >
      {isFetching ? (
        <Spinner variant="ring" />
      ) : hasNext ? (
        "Load more"
      ) : (
        "No more"
      )}
    </Button>
  );
}
