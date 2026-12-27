import React from "react";

export function TechCallout({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="my-6 bg-[#f7fee7] border-l-4 border-[#76b900] border border-[#d9f99d] rounded-r-[4px] px-5 py-4 not-prose">
      <div className="text-xs font-extrabold uppercase tracking-widest text-[#3f6212] mb-1">
        {title}
      </div>
      <div className="text-sm text-[#1a1a1a] leading-relaxed">{children}</div>
    </div>
  );
}
