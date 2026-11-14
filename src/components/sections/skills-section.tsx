import { skillsData } from '@/lib/data';
import { Section } from '@/components/section';
import { SectionHeader } from '@/components/section-header';

export function SkillsSection() {
  return (
    <Section id="skills">
      <div className="max-w-[1280px] mx-auto px-6 md:px-12 w-full">
        <SectionHeader title="Skills" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsData.map((category, index) => {
            // Asymmetric Bento layout:
            // Row 1: Item 0 spans 2 cols, Item 1 spans 1 col
            // Row 2: Item 2 spans 1 col, Item 3 spans 2 cols
            const bentoSpan =
              index === 0
                ? "md:col-span-2 lg:col-span-2"
                : index === 1
                ? "md:col-span-1 lg:col-span-1"
                : index === 2
                ? "md:col-span-1 lg:col-span-1"
                : "md:col-span-2 lg:col-span-2";

            return (
              <div
                key={index}
                className={`${bentoSpan} bg-[#ffffff] border border-[#cccccc] hover:border-[#76b900] transition-colors p-6 sm:p-8 rounded-[2px] relative group flex flex-col justify-between`}
              >
                {/* Signature Corner Hover Accent */}
                <div className="absolute top-0 right-0 w-[12px] h-[12px] bg-transparent group-hover:bg-[#76b900] transition-colors rounded-tr-[2px]" />

                <div>
                  <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[#1a1a1a] mb-5 m-0 group-hover:text-[#76b900] transition-colors">
                    {category.category}
                  </h3>

                  <div className="flex flex-wrap gap-2 sm:gap-2.5">
                    {category.skills.map((skill, i) => (
                      <span
                        key={i}
                        className="bg-[#ffffff] border border-[#d4d4d8] text-[#18181b] hover:border-[#76b900] hover:text-[#2d5a00] hover:bg-[#f8faf6] text-xs sm:text-sm font-semibold tracking-normal px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-[2px] transition-all cursor-default select-none"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
