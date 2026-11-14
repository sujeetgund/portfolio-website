import { experienceData } from "@/lib/data";
import { formatDateRange } from "@/lib/date-utils";
import Link from "next/link";
import Image from "next/image";
import ReactMarkdown from "react-markdown";
import { LuArrowUpRight } from "react-icons/lu";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="w-full bg-[#ffffff] py-[60px] md:py-[80px] px-6 md:px-12 border-b border-[#cccccc] relative overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto w-full relative z-10">
        {/* Section Header */}
        <div className="mb-8 md:mb-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#1a1a1a] leading-tight m-0">
            Work Experience
          </h2>
        </div>

        {/* CAD Blueprint Cards */}
        <div className="flex flex-col gap-6">
          {experienceData.map((companyItem, cIdx) => (
            <div key={cIdx} className="flex flex-col gap-6">
              {companyItem.roles.map((roleItem, rIdx) => (
                <div
                  key={rIdx}
                  className="bg-[#fcfcfc] border border-[#cccccc] hover:border-[#76b900] rounded-[2px] p-6 sm:p-8 relative transition-colors duration-200 group"
                >
                  {/* Signature 12px CAD Corner Square */}
                  <div className="absolute top-0 right-0 w-[12px] h-[12px] bg-transparent group-hover:bg-[#76b900] transition-colors duration-200 pointer-events-none" />

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
                    {/* Left Column: Company & Role Metadata */}
                    <div className="lg:col-span-4 flex flex-col gap-3">
                      <div className="flex items-center gap-2.5">
                        {companyItem.logo && (
                          <Image
                            src={companyItem.logo}
                            alt={companyItem.company}
                            width={24}
                            height={24}
                            className="w-6 h-6 rounded-[2px] object-contain shrink-0 border border-[#e5e5e5]"
                          />
                        )}
                        {companyItem.companyUrl ? (
                          <Link
                            href={companyItem.companyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-base font-bold text-[#1a1a1a] hover:text-[#76b900] transition-colors inline-flex items-center gap-1 group/company"
                          >
                            <span>{companyItem.company}</span>
                            <LuArrowUpRight className="h-4 w-4 text-[#76b900] opacity-75 group-hover/company:opacity-100 transition-opacity" />
                          </Link>
                        ) : (
                          <span className="text-base font-bold text-[#1a1a1a]">
                            {companyItem.company}
                          </span>
                        )}
                      </div>

                      <div>
                        <h3 className="text-lg sm:text-xl font-extrabold text-[#1a1a1a] tracking-tight m-0">
                          {roleItem.title}
                        </h3>
                        <div className="flex flex-wrap items-center gap-2 mt-1.5 text-xs font-semibold tabular-nums text-[#71717a]">
                          <span>
                            {formatDateRange(
                              roleItem.startDate,
                              roleItem.endDate,
                            )}
                          </span>
                          <span>•</span>
                          <span>{companyItem.location}</span>
                        </div>
                      </div>

                      {roleItem.description && (
                        <p className="text-xs sm:text-sm leading-relaxed text-[#52525b] m-0 pr-2">
                          {roleItem.description}
                        </p>
                      )}
                    </div>

                    {/* Right Column: Engineering Impact & Tabular Badges */}
                    <div className="lg:col-span-8 lg:border-l lg:border-[#e5e5e5] lg:pl-8">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#a1a1aa] mb-4">
                        Core Engineering Impact
                      </div>
                      <ul className="space-y-3.5 m-0 p-0 list-none">
                        {roleItem.bulletPoints?.map((bp, bIdx) => (
                          <li
                            key={bIdx}
                            className="flex items-start gap-3 text-sm text-[#3f3f46] leading-relaxed"
                          >
                            <span
                              className="w-1.5 h-1.5 rounded-[1px] bg-[#76b900] mt-2 shrink-0"
                              aria-hidden="true"
                            />
                            <div className="flex-1">
                              <ReactMarkdown
                                components={{
                                  strong: ({ node, ...props }) => (
                                    <span
                                      {...props}
                                      className="inline-flex items-center font-semibold text-xs sm:text-sm text-[#18181b] bg-[#f4f4f5] border border-[#d4d4d8] px-1.5 py-0.5 rounded-[2px] tabular-nums mx-0.5 shadow-xs"
                                    />
                                  ),
                                  p: ({ node, ...props }) => (
                                    <span {...props} />
                                  ),
                                }}
                              >
                                {bp}
                              </ReactMarkdown>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
