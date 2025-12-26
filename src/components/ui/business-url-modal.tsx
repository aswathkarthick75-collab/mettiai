"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X, Globe } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Dialog = DialogPrimitive.Root;
const DialogTrigger = DialogPrimitive.Trigger;
const DialogPortal = DialogPrimitive.Portal;
const DialogClose = DialogPrimitive.Close;

const DialogOverlay = React.forwardRef<
    React.ElementRef<typeof DialogPrimitive.Overlay>,
    React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
    <DialogPrimitive.Overlay
        ref={ref}
        className={cn(
            "fixed inset-0 z-50 bg-black/80 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
            className
        )}
        {...props}
    />
));
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName;

const DialogContent = React.forwardRef<
    React.ElementRef<typeof DialogPrimitive.Content>,
    React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>
>(({ className, children, ...props }, ref) => (
    <DialogPortal>
        <DialogOverlay />
        <DialogPrimitive.Content
            ref={ref}
            className={cn(
                "fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-6 border border-neutral-800 bg-neutral-950 p-10 shadow-2xl duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] rounded-[2.5rem]",
                className
            )}
            {...props}
        >
            {children}
            <DialogPrimitive.Close className="absolute right-6 top-6 rounded-full p-2 opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground bg-neutral-900 text-white">
                <X className="h-4 w-4" />
                <span className="sr-only">Close</span>
            </DialogPrimitive.Close>
        </DialogPrimitive.Content>
    </DialogPortal>
));
DialogContent.displayName = DialogPrimitive.Content.displayName;

interface BusinessUrlModalProps {
    trigger?: React.ReactNode;
}

export function BusinessUrlModal({ trigger }: BusinessUrlModalProps) {
    const [url, setUrl] = React.useState("www.eatbanza.com");

    return (
        <Dialog>
            <DialogTrigger asChild>
                {trigger || (
                    <Button variant="outline" className="rounded-full bg-black/50 border-neutral-700 text-white hover:bg-neutral-800">
                        Add Business URL
                    </Button>
                )}
            </DialogTrigger>
            <DialogContent className="max-w-[450px] bg-[#1A1A1A] border-none shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                <div className="flex flex-col items-center gap-8 py-4">
                    <DialogPrimitive.Title className="text-4xl text-white font-serif italic tracking-wide">
                        Add Business URL
                    </DialogPrimitive.Title>

                    <div className="w-full relative group">
                        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                            <Globe className="h-5 w-5 text-neutral-500 group-focus-within:text-white transition-colors" />
                        </div>
                        <Input
                            value={url}
                            onChange={(e) => setUrl(e.target.value)}
                            className="h-14 pl-12 bg-black border-neutral-800 text-white rounded-2xl focus:ring-1 focus:ring-white/20 transition-all text-lg font-light tracking-tight placeholder:text-neutral-600 shadow-inner"
                            placeholder="www.example.com"
                        />
                    </div>

                    <Button
                        className="w-full h-16 bg-[#D4E26F] hover:bg-[#C5D160] text-black rounded-full text-lg font-medium transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-[#D4E26F]/10"
                    >
                        Continue
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}
