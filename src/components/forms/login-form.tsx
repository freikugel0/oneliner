"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "@/schemas/auth.schema";
import { signIn } from "next-auth/react";
import {
  Button,
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Input,
} from "../ui";
import InputPassword from "../input-password";
import Link from "next/link";
import { SiGoogle } from "react-icons/si";

export default function LoginForm() {
  const form = useForm({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  return (
    <Form {...form}>
      <div className="flex flex-col gap-4 w-full">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input
                  type="email"
                  placeholder="your@email.com"
                  autoComplete="off"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <InputPassword
                  placeholder="●●●●●●"
                  autoComplete="off"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button
          className="hover:cursor-pointer"
          onClick={() => signIn("google", { redirectTo: "/dashboard" })}
        >
          <SiGoogle /> Continue with Google
        </Button>
        <div className="grid grid-cols-2 gap-2">
          <Button
            variant={"outline"}
            className="bg-gray-200 dark:bg-secondary"
            asChild
          >
            <Link href="/">Back</Link>
          </Button>
          <Button variant={"outline"} className="bg-gray-200 dark:bg-secondary">
            Submit
          </Button>
        </div>
      </div>
      <span className="text-center text-sm">
        Doesn't have an account yet?{" "}
        <Link href="/register" className="hover:underline transition-all">
          Register
        </Link>
      </span>
    </Form>
  );
}
