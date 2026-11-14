import { aboutData } from "@/lib/data";
import { SectionHeader } from "@/components/section-header";

export function AboutSection() {
  return (
    <section id="about" className="w-full bg-[#ffffff] py-[80px] px-6 md:px-12">
      <div className="max-w-[1280px] mx-auto w-full">
        <SectionHeader title="About" />

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 mt-8">
          {/* Left Column: Title & Stats */}
          <div className="lg:w-5/12 flex flex-col gap-10">
            <h3 className="text-xl sm:text-2xl md:text-[26px] font-semibold leading-snug text-[#404040] tracking-tight m-0">
              {aboutData.title}
            </h3>

            <div className="grid grid-cols-2 gap-8 border-t border-[#cccccc] pt-8">
              {aboutData.stats.map((stat, idx) => (
                <div key={idx} className="flex flex-col gap-1.5 border-l-2 border-[#76b900] pl-3">
                  <span className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1a1a1a] leading-none tracking-tight tabular-nums">
                    {stat.value}
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-[#555555] uppercase tracking-wider">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Paragraphs */}
          <div className="lg:w-7/12 flex flex-col gap-6 max-w-prose">
            {aboutData.paragraphs.map((para, idx) => (
              <p
                key={idx}
                className={`m-0 ${
                  idx === 0
                    ? "text-lg sm:text-xl leading-relaxed text-[#1a1a1a] font-medium"
                    : "text-base leading-relaxed text-[#333333]"
                }`}
              >
                {para}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
