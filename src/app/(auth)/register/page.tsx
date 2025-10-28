import RegisterForm from "@/components/forms/register-form";
import { PenLineIcon } from "lucide-react";

export default function RegisterPage() {
  return (
    <div className="flex flex-col items-start gap-4">
      <div className="bg-card shadow-xl p-8 flex flex-col items-center w-md rounded-2xl gap-6">
        <div className="p-4 rounded-2xl bg-gray-200 dark:bg-secondary">
          <PenLineIcon size={22} />
        </div>
        <div className="flex flex-col items-center gap-2">
          <h1 className="text-2xl font-medium">Create account</h1>
          <span className="text-gray-700 dark:text-gray-300">
            Start your daily reflection journey
          </span>
        </div>
        <RegisterForm />
      </div>
    </div>
  );
}
