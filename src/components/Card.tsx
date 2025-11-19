import clsx from "clsx";

interface IProps {
  children: React.ReactNode;
  variant?: "default" | "outlined" | "elevated";
  padding?: "none" | "sm" | "md" | "lg";
  radius?: "none" | "sm" | "md" | "lg" | "full";
}

export default function Card({
  children,
  variant = "default",
  padding = "md",
  radius = "md",
}: IProps) {
  const cardClass = clsx(
    "overflow-hidden transition max-w-md",
    {
      "p-0": padding === "none",
      "p-3": padding === "sm",
      "p-5": padding === "md",
      "p-8": padding === "lg",
    },
    {
      "rounded-none": radius === "none",
      "rounded-sm": radius === "sm",
      "rounded-md": radius === "md",
      "rounded-lg": radius === "lg",
      "rounded-full": radius === "full",
    },
    {
      "bg-white border border-gray-200": variant === "default",
      "bg-white border border-gray-500 hover:border-gray-700":
        variant === "outlined",
      "bg-white shadow-md hover:shadow-lg": variant === "elevated",
    },
  );
  return <div className={cardClass}>{children}</div>;
}
