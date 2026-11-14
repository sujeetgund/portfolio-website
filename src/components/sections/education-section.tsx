import { educationData } from "@/lib/data";
import { Section } from "@/components/section";
import { SectionHeader } from "@/components/section-header";

export function EducationSection() {
  return (
    <Section id="education">
      <div className="max-w-[1280px] mx-auto px-6 md:px-12 w-full">
        <SectionHeader title="Education" />

        <div className="mt-8 flex flex-col gap-8">
          {educationData.map((edu, index) => {
            const cgpaMatch = edu.details ? edu.details.match(/([0-9.]+)/) : null;
            const cgpaValue = cgpaMatch ? cgpaMatch[1] : edu.details;

            return (
              <div
                key={index}
                className="bg-[#ffffff] border border-[#cccccc] hover:border-[#76b900] transition-colors p-6 sm:p-8 rounded-[2px] relative group"
              >
                {/* Form A: Overlapping Border Status Badge */}
                <div className="absolute -top-3.5 left-6 sm:left-8 z-10 bg-[#ffffff] border border-[#cccccc] group-hover:border-[#76b900] transition-colors px-3 py-0.5 sm:py-1 rounded-[2px] shadow-sm flex items-center gap-2">
                  <span
                    className="w-2 h-2 rounded-full bg-[#76b900] animate-pulse shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-[11px] sm:text-xs font-semibold text-[#1a1a1a] tracking-wider uppercase">
                    <span className="hidden sm:inline">Currently Pursuing · </span>2023 – 2028
                  </span>
                </div>

                {/* Signature Corner Hover Accent */}
                <div className="absolute top-0 right-0 w-[12px] h-[12px] bg-transparent group-hover:bg-[#76b900] transition-colors rounded-tr-[2px]" />

                {/* Card Interior: Degree/University on Left, CGPA Stat on Right */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 sm:gap-8 pt-1">
                  {/* Left Column: Degree & University */}
                  <div className="flex-1 flex flex-col gap-1.5">
                    <h3 className="text-xl sm:text-2xl font-bold text-[#1a1a1a] m-0 tracking-tight leading-snug group-hover:text-[#76b900] transition-colors">
                      {edu.degree}
                    </h3>
                    <p className="text-base sm:text-lg font-medium text-[#555555] m-0">
                      {edu.institution}
                    </p>
                  </div>

                  {/* Right Column: 9.33 CGPA Stat Callout */}
                  {cgpaValue && (
                    <div className="flex md:flex-col items-baseline md:items-end justify-between md:justify-center border-t md:border-t-0 md:border-l border-[#eeeeee] pt-4 md:pt-0 md:pl-8 shrink-0 gap-1">
                      <span className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1a1a1a] leading-none tracking-tight tabular-nums">
                        {cgpaValue}
                      </span>
                      <span className="text-xs font-semibold text-[#757575] uppercase tracking-wider">
                        Cumulative GPA
                      </span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
