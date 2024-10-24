import { cn } from "@/lib/utils";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import * as React from "react";

const Tabs = TabsPrimitive.Root;

const TabsList = React.forwardRef(({ className, ...props }, ref) => (
  <TabsPrimitive.List
    ref={ref}
    className={cn(
      "w-full grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 justify-between h-10 items-center rounded-md p-1 text-[#575863] gap-y-4 lg:gap-y-0",
      className
    )}
    {...props}
  />
));
TabsList.displayName = TabsPrimitive.List.displayName;

const TabsTrigger = React.forwardRef(({ className, ...props }, ref) => (
  <TabsPrimitive.Trigger
    ref={ref}
    className={cn(
      "relative inline-flex flex-col items-center justify-between font-normal whitespace-nowrap text-sm ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
      "data-[state=active]:text-primary", // Active text color
      className
    )}
    {...props}
  >
    {/* Tab label */}
    <span>{props.children}</span>

    {/* Circle below the text */}
    <span
      className={cn(
        "relative z-50 mt-2 size-5 rounded-full border-4 border-[#ACACAC] bg-[#F2F9FF] transition-all",
        "data-[state=active]:border-primary data-[state=active]:bg-primary data-[state=active]:border-0 mb-8"
      )}
    ></span>
  </TabsPrimitive.Trigger>
));
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName;

const TabsContent = React.forwardRef(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn(
      "mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
      className
    )}
    {...props}
  />
));
TabsContent.displayName = TabsPrimitive.Content.displayName;

export { Tabs, TabsContent, TabsList, TabsTrigger };
