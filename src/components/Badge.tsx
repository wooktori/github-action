import clsx from "clsx";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "primary" | "success" | "warning" | "danger" | "info";
  size?: "xs" | "sm" | "md";
  outlined?: boolean;
  rounded?: boolean;
  withDot?: boolean;
}

export default function Badge({
  children,
  variant = "primary",
  size = "sm",
  outlined = false,
  rounded = false,
  withDot = false,
}: BadgeProps) {
  const badgeClass = clsx(
    "inline-flex items-center font-medium ",
    {
      "text-xs px-1.5 py-0.5": size === "xs",
      "text-sm px-2.5 py-0.5": size === "sm",
      "text-base px-3 py-1": size === "md",
    },

    {
      rounded: !rounded,
      "rounded-full": rounded,
    },

    {
      "bg-blue-500 text-white": variant === "primary" && !outlined,
      "bg-green-200 text-green-500": variant === "success" && !outlined,
      "bg-yellow-200 text-yellow-500": variant === "warning" && !outlined,
      "bg-red-200 text-red-500": variant === "danger" && !outlined,
      "bg-sky-200 text-sky-500": variant === "info" && !outlined,

      "bg-transparent border": outlined,
      "border-blue-500 text-white": variant === "primary" && outlined,
      "border-green-200 text-green-500": variant === "success" && outlined,
      "border-yellow-200 text-yellow-500": variant === "warning" && outlined,
      "border-red-200 text-red-500": variant === "danger" && outlined,
      "border-sky-200 text-sky-500": variant === "info" && outlined,
    },
  );

  const dotColorClasses = {
    "bg-blue-500": variant === "primary",
    "bg-green-500": variant === "success",
    "bg-yellow-500": variant === "warning",
    "bg-red-500": variant === "danger",
    "bg-blue-400": variant === "info",
  };
  return (
    <span className={badgeClass}>
      {withDot && (
        <span
          className={clsx("mr-1.5 h-2 w-2 rounded-full", dotColorClasses)}
        ></span>
      )}
      {children}
    </span>
  );
}
