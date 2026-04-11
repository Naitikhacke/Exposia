import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
    "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
    {
        variants: {
            variant: {
                default: "bg-gradient-to-b from-primary/90 to-primary text-primary-foreground hover:from-primary hover:to-primary/90 hover:-translate-y-[1px] shadow-[0_2px_10px_rgba(167,139,250,0.2)] hover:shadow-[0_4px_16px_rgba(167,139,250,0.3)] transition-all duration-200 border border-primary/20",
                destructive:
                    "bg-destructive text-destructive-foreground hover:bg-destructive/90",
                outline:
                    "border border-border bg-transparent hover:bg-secondary hover:text-foreground transition-all duration-200",
                secondary:
                    "bg-secondary text-secondary-foreground hover:bg-secondary/80 outline outline-1 outline-transparent hover:outline-border transition-all duration-200",
                ghost: "hover:bg-secondary hover:text-foreground transition-all duration-200",
                link: "text-primary underline-offset-4 hover:underline",
                glass: "bg-card/40 backdrop-blur-md hover:bg-card text-foreground border border-border transition-all duration-200 shadow-sm",
                neon: "bg-gradient-to-b from-primary/90 to-primary text-primary-foreground hover:from-primary hover:to-primary/90 hover:-translate-y-[1px] shadow-[0_2px_10px_rgba(167,139,250,0.2)] hover:shadow-[0_4px_16px_rgba(167,139,250,0.3)] transition-all duration-200 border border-primary/20",
            },
            size: {
                default: "h-10 px-4 py-2",
                sm: "h-9 rounded-md px-3",
                lg: "h-11 rounded-md px-8",
                icon: "h-10 w-10",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    }
)

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
    asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant, size, asChild = false, ...props }, ref) => {
        const Comp = asChild ? Slot : "button"
        return (
            <Comp
                className={cn(buttonVariants({ variant, size, className }))}
                ref={ref}
                {...props}
            />
        )
    }
)
Button.displayName = "Button"

export { Button, buttonVariants }
