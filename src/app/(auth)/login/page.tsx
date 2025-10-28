import LoginForm from "@/components/forms/login-form";
import { PenLineIcon } from "lucide-react";

export default function LoginPage() {
  return (
    <div className="flex flex-col items-start gap-4">
      <div className="bg-card shadow-xl p-8 flex flex-col items-center w-md rounded-2xl gap-6">
        <div className="p-4 rounded-2xl bg-gray-200 dark:bg-secondary">
          <PenLineIcon size={22} />
        </div>
        <div className="flex flex-col items-center gap-2">
          <h1 className="text-2xl font-medium">Welcome back</h1>
          <span className="text-gray-700 dark:text-gray-300">
            Sign in to continue your journal
          </span>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}
