"use client";

import {
  BrushIcon,
  ChevronRightIcon,
  LogOutIcon,
  ShieldIcon,
  SparklesIcon,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Spinner,
} from "@/components/ui";
import { STYLE_KEYS } from "@/lib/openai/presets";
import { getInitials } from "@/lib/utils";
import { signOut, useSession } from "next-auth/react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import userPreferencesOptions from "@/api/queryOptions/settings";
import { axiosClient } from "@/api/client";
import { patchSettings, PatchSettingsInput } from "@/api/fetchers/settings";
import { toast } from "sonner";
import { useState } from "react";

export default function SettingsMenu() {
  const [confirmDeleteAll, setConfirmDeleteAll] = useState(false);

  const { data: session } = useSession();
  const { data } = useQuery(userPreferencesOptions(axiosClient));
  const qc = useQueryClient();

  const { mutate: updateSettings, isPending } = useMutation({
    mutationFn: (input: PatchSettingsInput) =>
      patchSettings(axiosClient, input),
    onSuccess: async () => {
      toast.success("Settings updated");

      qc.invalidateQueries({
        queryKey: ["me", "settings"],
        refetchType: "active",
      });
    },
  });

  return (
    <>
      <div className="w-3xl flex flex-col gap-6 px-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-medium">Settings</h1>
          <span className="text-gray-700 dark:text-gray-300">
            Manage your account and preferences
          </span>
        </div>
        <div className="bg-card p-6 flex items-center gap-4 rounded-3xl">
          <div className="p-4 bg-secondary rounded-xl">
            <Avatar>
              <AvatarImage
                src={session?.user?.image || undefined}
                alt={session?.user?.name || undefined}
              />
              <AvatarFallback>
                {getInitials(session?.user?.name || "")}
              </AvatarFallback>
            </Avatar>
          </div>
          <div className="flex flex-col">
            <span>{session?.user?.name}</span>
            <span className="text-gray-500">{session?.user?.email}</span>
          </div>
        </div>
        <div className="bg-card p-6 flex flex-col gap-4 rounded-3xl">
          <div className="pb-4 flex items-center gap-2 border-b">
            <BrushIcon />
            Appearances
          </div>
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between w-full hover:cursor-pointer">
              <div className="flex flex-col items-start">
                <span>App Theme</span>
                <span className="text-gray-500">Choose your style</span>
              </div>
              <ThemeToggle />
            </div>
          </div>
        </div>
        <div className="bg-card p-6 flex flex-col gap-4 rounded-3xl">
          <div className="pb-4 flex justify-between items-center gap-2 border-b">
            <div className="flex items-center gap-2">
              <SparklesIcon />
              AI Assistance
            </div>
            {isPending && <Spinner variant="ring" />}
          </div>
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2 w-full">
              <span>Writing Style</span>
              <div className="grid grid-cols-2 gap-2">
                {STYLE_KEYS.map((style) => (
                  <Button
                    key={style}
                    variant={style === data?.aiStyle ? "default" : "secondary"}
                    type="button"
                    className="hover:cursor-pointer"
                    onClick={() =>
                      updateSettings({
                        aiStyle: style,
                      })
                    }
                  >
                    {style}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="bg-card p-6 flex flex-col gap-4 rounded-3xl">
          <div className="pb-4 flex items-center gap-2 border-b">
            <ShieldIcon />
            Data & Privacy
          </div>
          <div className="flex flex-col gap-4">
            <button
              type="button"
              className="flex items-center justify-between w-full hover:cursor-pointer opacity-50"
            >
              {/* TODO: Implement download all your journal entries */}
              <div className="flex flex-col items-start">
                <span>Export Data</span>
                <span className="text-gray-500">
                  Download all your journal entries
                </span>
              </div>
              <span>Available in the next update</span>
            </button>
            <button
              type="button"
              onClick={() => setConfirmDeleteAll(true)}
              className="flex items-center justify-between w-full hover:cursor-pointer text-destructive"
            >
              <div className="flex flex-col items-start">
                <span>Delete All Data</span>
                <span>Permanently delete all entries</span>
              </div>
              <ChevronRightIcon />
            </button>
          </div>
        </div>
        <div className="bg-card p-6 flex flex-col gap-4 rounded-3xl">
          <button
            onClick={() => signOut()}
            type="button"
            className="flex items-center justify-between w-full hover:cursor-pointer text-destructive"
          >
            <div className="flex items-center gap-4">
              <LogOutIcon />
              <span>Sign Out</span>
            </div>
            <ChevronRightIcon />
          </button>
        </div>
      </div>
      <Dialog open={confirmDeleteAll} onOpenChange={setConfirmDeleteAll}>
        <DialogContent className="sm:max-w-lg bg-card">
          <DialogHeader>
            <DialogTitle>Are you absolutely sure?</DialogTitle>
            <DialogDescription>
              This action cannot be undone. This will permanently delete all of
              your journal entries.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant={"ghost"}
              onClick={() => setConfirmDeleteAll(false)}
            >
              Cancel
            </Button>
            <Button variant={"destructive"}>Confirm</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
