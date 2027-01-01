"use client";

import React from "react";
import { connectEmailAddress, connectMailtoUrl } from "@/lib/data";
import { useToast } from "@/hooks/use-toast";

interface ConnectLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  children: React.ReactNode;
}

/**
 * Standard mailto link with clipboard + toast fallback when no OS mail client is configured.
 */
export function ConnectLink({ children, onClick, ...props }: ConnectLinkProps) {
  const { toast } = useToast();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(connectEmailAddress).catch(() => {});
    }
    toast({
      title: "Opening your mail client",
      description: `Email copied (${connectEmailAddress}) in case no default mail app is set.`,
    });
  };

  return (
    <a href={connectMailtoUrl} onClick={handleClick} {...props}>
      {children}
    </a>
  );
}
