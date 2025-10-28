"use client";

import {
  DotIcon,
  HomeIcon,
  LogOutIcon,
  PencilLineIcon,
  SettingsIcon,
} from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Button,
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "./ui";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn, getInitials } from "@/lib/utils";
import { useSession } from "next-auth/react";
import { useState } from "react";
import { signOut } from "next-auth/react";
import { useQueryClient } from "@tanstack/react-query";

const navItems = [
  { icon: HomeIcon, href: "/dashboard" },
  { icon: SettingsIcon, href: "/settings" },
];

export default function Navbar() {
  const pathName = usePathname();
  const { data: session } = useSession();

  const qc = useQueryClient();
  const [userPopover, setUserPopover] = useState(false);

  return (
    <div className="z-50 sticky top-0 bg-card/80 backdrop-blur-md flex w-full justify-center items-center">
      <div className="w-3xl flex justify-between items-center px-6 py-4">
        <Link href="/">
          <div className="flex items-center gap-2">
            <PencilLineIcon size={20} />
            <span className="font-medium">oneliner.</span>
          </div>
        </Link>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-4">
            {navItems.map((nav, i) => {
              const isActive = pathName === nav.href;

              return (
                <div
                  key={i}
                  className={cn("p-2 rounded-xl", isActive && "bg-secondary")}
                >
                  <Link href={nav.href}>
                    <nav.icon size={20} />
                  </Link>
                </div>
              );
            })}
          </div>
          <DotIcon />
          <Popover open={userPopover} onOpenChange={setUserPopover}>
            <PopoverTrigger>
              <Avatar>
                <AvatarImage
                  src={session?.user?.image || undefined}
                  alt={session?.user?.name || undefined}
                />
                <AvatarFallback>
                  {getInitials(session?.user?.name || "")}
                </AvatarFallback>
              </Avatar>
            </PopoverTrigger>
            <PopoverContent className="max-w-32 p-0">
              <div className="flex flex-col">
                <Button
                  variant={"ghost"}
                  className="w-full px-4 py-2"
                  onClick={() => {
                    qc.removeQueries({
                      queryKey: ["journalsInfinite"],
                    });
                    setUserPopover(false);
                    signOut({
                      redirectTo: "/",
                    });
                  }}
                >
                  <LogOutIcon />
                  Logout
                </Button>
              </div>
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </div>
  );
}
