import { ThemeToggle } from "@/components/theme-toggle";

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex justify-center items-center w-full h-screen relative">
      <div className="fixed top-6 right-6 z-10">
        <ThemeToggle />
      </div>
      {children}
    </div>
  );
}
