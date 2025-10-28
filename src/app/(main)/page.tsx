import Particles from "@/components/particles";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui";
import {
  CalendarIcon,
  HeartIcon,
  PenLineIcon,
  SparklesIcon,
} from "lucide-react";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="flex justify-center p-10 w-full relative">
      <div className="fixed insert-0 w-screen h-screen -z-10">
        <Particles
          particleColors={["#ffffff", "#ffffff"]}
          particleCount={200}
          particleSpread={10}
          speed={0.1}
          particleBaseSize={100}
          moveParticlesOnHover={true}
          alphaParticles={false}
          disableRotation={false}
        />
      </div>
      <div className="fixed top-6 right-6 z-10">
        <ThemeToggle />
      </div>
      <div className="w-2xl flex flex-col items-center gap-8">
        <div className="p-4 rounded-2xl bg-card">
          <PenLineIcon size={28} />
        </div>
        <div className="flex flex-col gap-6">
          <div className="font-light flex flex-col gap-1 text-6xl text-center">
            <h1 className="bg-gradient-to-br from-gray-800 via-gray-600 to-gray-400 dark:from-white dark:via-gray-300 dark:to-gray-500 bg-clip-text text-transparent">
              Capture your day
            </h1>
            <h1 className="bg-gradient-to-br from-gray-800 via-gray-600 to-gray-400 dark:from-white dark:via-gray-300 dark:to-gray-500 bg-clip-text text-transparent">
              in one sentence.
            </h1>
          </div>
          <p className="text-center text-xl text-gray-700 dark:text-gray-300">
            A minimal, elegant journal that helps you reflect on each day with
            just one meaningful sentence.
          </p>
        </div>
        <div className="flex items-center gap-2 p-2">
          <Button
            variant={"secondary"}
            size={"lg"}
            className="rounded-xl"
            asChild
          >
            <Link href="/register">Start Writing</Link>
          </Button>
          <Button
            variant={"outline"}
            size={"lg"}
            className="rounded-xl"
            asChild
          >
            <Link href="/login">Sign In</Link>
          </Button>
        </div>
        <div className="p-2 grid sm:grid-cols-3 gap-6">
          <div className="flex flex-col items-center gap-2 p-6 rounded-2xl backdrop-blur-lg bg-gray-200/10 dark:bg-gray-800/10 border">
            <div className="p-4 rounded-2xl bg-card">
              <SparklesIcon size={20} />
            </div>{" "}
            <span>Simple & Focused</span>
            <span className="text-center text-sm text-gray-700 dark:text-gray-300">
              No distractions. Just you and your thoughts, one sentence at a
              time.
            </span>
          </div>
          <div className="flex flex-col items-center gap-2 p-6 rounded-2xl backdrop-blur-lg bg-gray-200/10 dark:bg-gray-800/10 border">
            <div className="p-4 rounded-2xl bg-card">
              <CalendarIcon size={20} />
            </div>{" "}
            <span>Daily Reflection</span>
            <span className="text-center text-sm text-gray-700 dark:text-gray-300">
              Build a meaningful habit of daily reflection and mindfulness.
            </span>
          </div>
          <div className="flex flex-col items-center gap-2 p-6 rounded-2xl backdrop-blur-lg bg-gray-200/10 dark:bg-gray-800/10 border">
            <div className="p-4 rounded-2xl bg-card">
              <HeartIcon size={20} />
            </div>{" "}
            <span>Beautiful Design</span>
            <span className="text-center text-sm text-gray-700 dark:text-gray-300">
              Crafted with care, inspired by Apple's design principles.
            </span>
          </div>
        </div>
        <span className="p-6 text-sm text-gray-700 dark:text-gray-300">
          Made with care for mindful reflection
        </span>
      </div>
    </div>
  );
}
