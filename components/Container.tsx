import { cn } from "@/lib/utils";
import { forwardRef, HTMLAttributes, ElementType } from "react";

type ContainerSize = "default" | "sm" | "lg" | "full";

const sizeStyles: Record<ContainerSize, string> = {
  default: "max-w-7xl",
  sm: "max-w-3xl",
  lg: "max-w-screen-2xl",
  full: "max-w-full",
};

const paddingStyles = {
  none: "px-0",
  md: "px-4 sm:px-6 lg:px-8",
};

interface ContainerProps extends HTMLAttributes<HTMLElement> {
  size?: ContainerSize;
  padding?: keyof typeof paddingStyles;
  center?: boolean;
  as?: ElementType;
}

export const Container = forwardRef<HTMLElement, ContainerProps>(
  (
    {
      className,
      size = "default",
      padding = "md",
      center = true,
      as: Component = "div",
      ...props
    },
    ref
  ) => (
    <Component
      ref={ref}
      className={cn(
        "w-full",
        sizeStyles[size],
        center && "mx-auto",
        paddingStyles[padding],
        className
      )}
      {...props}
    />
  )
);

Container.displayName = "Container";