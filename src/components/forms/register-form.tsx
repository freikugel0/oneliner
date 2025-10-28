"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "@/schemas/auth.schema";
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
import { signIn } from "next-auth/react";
import { SiGoogle } from "react-icons/si";

export default function RegisterForm() {
  const form = useForm({
    resolver: zodResolver(registerSchema),
    mode: "onChange",
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
    },
  });

  return (
    <Form {...form}>
      <div className="flex flex-col gap-4 w-full">
        <FormField
          control={form.control}
          name="fullName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input
                  type="text"
                  placeholder="Your full name"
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
        <FormField
          control={form.control}
          name="repeatPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Confirm Password</FormLabel>
              <FormControl>
                <InputPassword
                  placeholder="Repeat your password"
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
        Already have an account?{" "}
        <Link href="/login" className="hover:underline transition-all">
          Login
        </Link>
      </span>
    </Form>
  );
}
