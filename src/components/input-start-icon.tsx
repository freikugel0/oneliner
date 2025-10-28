import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type InputStartIconProps = {
  icon: React.ReactNode;
} & React.ComponentProps<typeof Input>;

const InputStartIcon = ({ icon, ...props }: InputStartIconProps) => {
  return (
    <div className="space-y-2">
      <div className="relative">
        <div className="text-muted-foreground pointer-events-none absolute inset-y-0 left-0 flex items-center justify-center pl-3 peer-disabled:opacity-50">
          {icon}
        </div>
        <Input {...props} className={cn("peer pl-9", props.className)} />
      </div>
    </div>
  );
};

export default InputStartIcon;
