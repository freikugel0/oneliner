"use client";

import { formatFullDate } from "@/lib/utils";
import { CalendarIcon, SaveIcon } from "lucide-react";
import {
  Button,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
  ShinyButton,
  Spinner,
  Textarea,
} from "../ui";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CreateJournalInput,
  createJournalSchema,
} from "@/schemas/journal.schema";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { axiosClient } from "@/api/client";
import { toast } from "sonner";
import { useRef, useState } from "react";
import userPreferencesOptions from "@/api/queryOptions/settings";

export default function JournalForm() {
  const { data: settings } = useQuery(userPreferencesOptions(axiosClient));

  const form = useForm({
    resolver: zodResolver(createJournalSchema.omit({ date: true })),
    mode: "onChange",
    defaultValues: {
      content: "",
    },
  });

  const contentVal = form.watch("content") || "";
  const maxChars = 1000;

  const [isExpanding, setIsExpanding] = useState(false);
  const qc = useQueryClient();
  const abortRef = useRef<AbortController | null>(null);

  const handleExpandFetch = async () => {
    const sentence = (form.getValues("content") ?? "").toString().trim();
    if (!sentence) {
      toast.error("Write a sentence first");
      return;
    }

    const controller = new AbortController();
    abortRef.current = controller;

    setIsExpanding(true);

    try {
      const res = await fetch("/api/generation", {
        method: "POST",
        signal: controller.signal,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: sentence,
          style: settings?.aiStyle,
        }),
      });

      if (!res.ok || !res.body) {
        const msg = await res.text().catch(() => "");
        throw new Error(msg || "Failed to start stream");
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acc = "";

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        acc += decoder.decode(value, { stream: true });

        form.setValue("content", acc, {
          shouldDirty: true,
          shouldValidate: true,
        });
      }
    } catch (err: any) {
      if (err?.name !== "AbortError") {
        toast.error("Expansion failed");
        form.setValue("content", sentence);
      }
    } finally {
      setIsExpanding(false);
      abortRef.current = null;
    }
  };

  // const stopExpand = () => {
  //   if (abortRef.current) {
  //     abortRef.current.abort();
  //     abortRef.current = null;
  //     setIsExpanding(false);
  //   }
  // };

  const { mutate: createJournal, isPending: journalIsPending } = useMutation({
    mutationFn: (payload: { content: string }) =>
      axiosClient.post("/api/journals", payload).then((res) => res.data),
    onSuccess: async () => {
      toast.success("Journal created");
      form.reset();

      qc.invalidateQueries({
        queryKey: ["journalsInfinite"],
        refetchType: "active",
      });
    },
  });

  const onSubmit = (val: Omit<CreateJournalInput, "date">) => {
    createJournal(val);
  };

  return (
    <div className="flex flex-col gap-6 p-8 bg-card rounded-4xl">
      <div className="flex items-center gap-3">
        <CalendarIcon size={20} />
        {formatFullDate(new Date())}
      </div>
      <Form {...form}>
        <FormField
          control={form.control}
          name="content"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Textarea
                  className="min-h-24 rounded-xl"
                  placeholder="Describe your day in one meaningful sentence..."
                  {...field}
                ></Textarea>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </Form>
      <div className="w-full flex justify-between items-center">
        <div className="flex justify-between text-sm text-gray-500">
          {form.formState.errors.content ? (
            <span className="text-destructive">
              {contentVal.length}/{maxChars} characters
            </span>
          ) : (
            <span>
              {contentVal.length}/{maxChars} characters
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <ShinyButton className="font-sans" onClick={handleExpandFetch}>
            {isExpanding ? <Spinner variant="ring" /> : "Expand with AI"}
          </ShinyButton>
          <Button variant={"secondary"} onClick={form.handleSubmit(onSubmit)}>
            {journalIsPending ? (
              <Spinner variant="ring" />
            ) : (
              <SaveIcon size={20} />
            )}{" "}
            Save Entry
          </Button>
        </div>
      </div>
    </div>
  );
}
