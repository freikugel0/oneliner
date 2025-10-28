"use client";

import { Journal } from "@/generated/prisma";
import { formatFullDate, formatRelativeDate, formatTime } from "@/lib/utils";
import { useEffect, useState } from "react";
import {
  Button,
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
  Spinner,
  Textarea,
} from "../ui";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  createJournalSchema,
  UpdateJournalInput,
} from "@/schemas/journal.schema";
import { SaveIcon, TrashIcon } from "lucide-react";
import { axiosClient } from "@/api/client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export default function JournalItem({ journal }: { journal: Journal }) {
  const [editDialog, setEditDialog] = useState(false);
  const form = useForm({
    resolver: zodResolver(createJournalSchema.omit({ date: true })),
    mode: "onChange",
    defaultValues: {
      content: journal.content,
    },
  });

  const contentVal = form.watch("content") || "";
  const maxChars = 1000;

  const qc = useQueryClient();

  useEffect(() => {
    if (!editDialog) {
      setTimeout(() => {
        form.reset();
      }, 1000);
    }
  }, [editDialog]);

  const { mutate: deleteJournal, isPending: deleteJournalIsPending } =
    useMutation({
      mutationFn: ({ id }: { id: number }) =>
        axiosClient.delete(`/api/journals/${id}`).then((res) => res.data),
      onSuccess: async () => {
        toast.success("Journal deleted");
        form.reset();
        setEditDialog(false);

        qc.invalidateQueries({
          queryKey: ["journalsInfinite"],
          refetchType: "active",
        });
      },
    });

  const { mutate: updateJournal, isPending: updateJournalIsPending } =
    useMutation({
      mutationFn: ({
        id,
        payload,
      }: {
        id: number;
        payload: {
          content?: string;
        };
      }) =>
        axiosClient.put(`/api/journals/${id}`, payload).then((res) => res.data),
      onSuccess: async () => {
        toast.success("Journal updated");
        form.reset();
        setEditDialog(false);

        qc.invalidateQueries({
          queryKey: ["journalsInfinite"],
          refetchType: "active",
        });
      },
    });

  const onUpdateSubmit = (val: Omit<UpdateJournalInput, "date">) => {
    updateJournal({ id: journal.id, payload: val });
  };

  return (
    <>
      <button
        type="button"
        key={journal.id}
        className="bg-card rounded-2xl p-4 flex flex-col gap-2 hover:bg-card/50 hover:cursor-pointer transition-all w-full"
        onClick={() => setEditDialog(true)}
      >
        <div className="w-full flex items-center justify-between text-sm text-gray-500">
          <span>{formatRelativeDate(journal.date)}</span>
          <span>{formatTime(journal.date)}</span>
        </div>
        <p className="text-start">{journal.content}</p>
      </button>
      <Dialog open={editDialog} onOpenChange={setEditDialog}>
        <DialogContent className="sm:max-w-lg bg-card">
          <DialogHeader>
            <DialogTitle>
              <div className="flex flex-col gap-2">
                <h1 className="text-xl font-medium">
                  {formatFullDate(journal.date)}
                </h1>
                <span className="text-sm text-gray-500">
                  {formatTime(journal.date)}
                </span>
              </div>
            </DialogTitle>
          </DialogHeader>
          <span>Your entry</span>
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
          <DialogFooter className="w-full sm:justify-between">
            <div className="flex w-full gap-2">
              <Button
                type="button"
                variant={"secondary"}
                className="flex-1 justify-center"
                onClick={form.handleSubmit(onUpdateSubmit)}
              >
                {updateJournalIsPending ? (
                  <Spinner variant="ring" />
                ) : (
                  <SaveIcon className="mr-2 h-4 w-4" />
                )}
                Save Changes
              </Button>

              <Button
                type="button"
                size="icon"
                variant="ghost"
                className="shrink-0"
                title="Delete"
                onClick={() => deleteJournal({ id: journal.id })}
              >
                {deleteJournalIsPending ? (
                  <Spinner variant="ring" />
                ) : (
                  <TrashIcon className="h-4 w-4 text-destructive" />
                )}
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
