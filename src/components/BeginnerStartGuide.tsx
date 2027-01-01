import {
  ArrowDown,
  BookOpen,
  CheckCircle2,
  Laptop,
  Monitor,
  Printer,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import { beginnerGuideData, type DeviceId, type StarterPromptId } from "@/data/beginnerGuide";
import { Badge } from "@/design-system/Badge";
import { Button } from "@/design-system/Button";
import { Card } from "@/design-system/Card";
import { CodeBlock } from "@/design-system/CodeBlock";
import { useTranslation } from "@/i18n/I18nContext";

interface BeginnerStartGuideProps {
  onOpenExamples: () => void;
}

const DEVICE_ORDER: DeviceId[] = ["mobile", "windows", "mac"];

function DeviceIcon({ id }: { id: DeviceId }) {
  if (id === "mobile") return <Smartphone className="h-4 w-4 shrink-0" aria-hidden="true" />;
  if (id === "windows") return <Monitor className="h-4 w-4 shrink-0" aria-hidden="true" />;
  return <Laptop className="h-4 w-4 shrink-0" aria-hidden="true" />;
}

export function BeginnerStartGuide({ onOpenExamples }: BeginnerStartGuideProps) {
  const { locale } = useTranslation();
  const data = beginnerGuideData[locale];

  const [device, setDevice] = useState<DeviceId>("mobile");
  const [promptId, setPromptId] = useState<StarterPromptId>("organizer");

  const activeDevice = data.devices[device];
  const activePrompt = data.prompts.find((p) => p.id === promptId) ?? data.prompts[0];

  return (
    <section
      id="start-here"
      className="relative overflow-hidden border-b border-[#1F2937] bg-[#090D16] py-10 sm:py-14 lg:py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_45%_at_50%_-10%,rgba(16,185,129,0.14),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        {/* Welcoming Beginner Header (Single Page H1) */}
        <div className="max-w-3xl">
          <Badge tone="emerald" className="mb-4">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            {data.badge}
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl lg:text-5xl">
            {data.heading}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
            {data.subheading}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button variant="emerald" onClick={onOpenExamples}>
              <Printer className="h-4 w-4" aria-hidden="true" />
              {data.ctaExamples}
            </Button>
            <a
              href="#architecture"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#374151] bg-[#111827] px-4 py-2 font-mono text-xs font-semibold text-[#E2E8F0] transition-colors hover:border-[#22D3EE] hover:text-[#67E8F9]"
            >
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
              {data.ctaProLab}
            </a>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-[#94A3B8] sm:text-sm">
            {data.noExperienceNote}
          </p>
        </div>

        {/* 3-Step Plain-English Journey */}
        <div className="mt-10">
          <h2 className="mb-4 text-lg font-bold text-[#F8FAFC] sm:text-xl">
            {data.threeStepsTitle}
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {data.threeSteps.map((step) => (
              <Card key={step.number} className="p-5" accent="emerald">
                <span className="font-mono text-xs font-bold tracking-wider text-[#6EE7B7]">
                  {step.number}
                </span>
                <h3 className="mt-1.5 text-base font-bold text-[#F8FAFC]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">{step.description}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Interactive Device Setup Guide (Phone/Tablet, Windows, Mac) */}
        <Card className="mt-8 p-5 sm:p-6" accent="cyan">
          <div className="flex flex-col gap-4 border-b border-[#1F2937] pb-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-xl font-bold text-[#F8FAFC] sm:text-2xl">
                {data.deviceSectionTitle}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#CBD5E1]">
                {data.deviceSectionDesc}
              </p>
            </div>

            <div
              role="tablist"
              aria-label={data.deviceTabListLabel}
              className="flex flex-wrap gap-2"
            >
              {DEVICE_ORDER.map((id) => {
                const item = data.devices[id];
                const selected = device === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setDevice(id)}
                    className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg border px-3.5 py-2 font-mono text-xs font-semibold transition-colors ${
                      selected
                        ? "border-[#22D3EE] bg-[#083344] text-[#67E8F9]"
                        : "border-[#1F2937] bg-[#090D16] text-[#CBD5E1] hover:border-[#374151]"
                    }`}
                  >
                    <DeviceIcon id={id} />
                    <span>{item.tabLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <Badge tone={device === "mobile" ? "emerald" : "cyan"}>{activeDevice.badge}</Badge>
                <span className="font-mono text-xs text-[#CBD5E1]">{activeDevice.subtitle}</span>
              </div>
              <h3 className="text-lg font-bold text-[#F8FAFC]">{activeDevice.heading}</h3>
              <ol className="space-y-3">
                {activeDevice.steps.map((text, idx) => (
                  <li
                    key={text}
                    className="flex items-start gap-3 rounded-lg border border-[#1F2937] bg-[#090D16] p-3 text-sm leading-relaxed text-[#E2E8F0]"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#22D3EE]/50 bg-[#083344] font-mono text-xs font-bold text-[#67E8F9]">
                      {idx + 1}
                    </span>
                    <span>{text}</span>
                  </li>
                ))}
              </ol>
              <p className="rounded-lg border border-[#10B981]/30 bg-[#064E3B]/20 p-3 text-xs leading-relaxed text-[#A7F3D0]">
                {activeDevice.note}
              </p>
            </div>

            <div className="flex flex-col justify-center lg:col-span-6">
              <CodeBlock
                key={`${locale}-${activeDevice.id}`}
                code={activeDevice.snippet}
                language={activeDevice.snippetLanguage}
                title={activeDevice.snippetTitle}
              />
            </div>
          </div>
        </Card>

        {/* 3 Ready-to-Copy Starter Prompts */}
        <Card className="mt-8 p-5 sm:p-6" accent="amber">
          <div className="flex flex-col gap-4 border-b border-[#1F2937] pb-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-xl font-bold text-[#F8FAFC] sm:text-2xl">
                {data.promptsSectionTitle}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#CBD5E1]">
                {data.promptsSectionDesc}
              </p>
            </div>

            <div
              role="tablist"
              aria-label={data.promptsTabListLabel}
              className="flex flex-wrap gap-2"
            >
              {data.prompts.map((item) => {
                const selected = promptId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setPromptId(item.id)}
                    className={`inline-flex min-h-[44px] items-center rounded-lg border px-3.5 py-2 font-mono text-xs font-semibold transition-colors ${
                      selected
                        ? "border-[#FBBF24] bg-[#451A03] text-[#FDE68A]"
                        : "border-[#1F2937] bg-[#090D16] text-[#CBD5E1] hover:border-[#374151]"
                    }`}
                  >
                    {item.tabLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-base font-bold text-[#F8FAFC]">{activePrompt.title}</h3>
              <p className="text-xs text-[#CBD5E1]">{activePrompt.description}</p>
            </div>
            <CodeBlock
              key={`${locale}-${activePrompt.id}`}
              code={activePrompt.prompt}
              language="bash"
              title={activePrompt.title}
            />
          </div>
        </Card>

        {/* Bottom Deck: Print Checklist + Plain-English Glossary */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card className="p-5 sm:p-6" accent="emerald">
            <div className="flex items-center gap-2">
              <Printer className="h-5 w-5 text-[#6EE7B7]" aria-hidden="true" />
              <h2 className="text-lg font-bold text-[#F8FAFC] sm:text-xl">
                {data.printChecklistTitle}
              </h2>
            </div>
            <p className="mt-1.5 text-sm text-[#CBD5E1]">{data.printChecklistDesc}</p>

            <ul className="mt-4 space-y-3">
              {data.printChecklist.map((item) => (
                <li
                  key={item.step}
                  className="flex items-start gap-2.5 rounded-lg border border-[#1F2937] bg-[#090D16] p-3"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#34D399]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#F8FAFC]">{item.step}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#CBD5E1]">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-4 rounded-lg border border-[#F59E0B]/30 bg-[#451A03]/25 p-3.5">
              <p className="text-xs font-bold text-[#FDE68A]">{data.noPrinterTipTitle}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#E2E8F0]">{data.noPrinterTipBody}</p>
            </div>
          </Card>

          <Card className="p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-[#67E8F9]" aria-hidden="true" />
              <h2 className="text-lg font-bold text-[#F8FAFC] sm:text-xl">{data.glossaryTitle}</h2>
            </div>
            <p className="mt-1.5 text-sm text-[#CBD5E1]">{data.glossaryDesc}</p>

            <dl className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {data.glossary.map((entry) => (
                <div
                  key={entry.term}
                  className="rounded-lg border border-[#1F2937] bg-[#090D16] p-3"
                >
                  <dt className="font-mono text-xs font-bold text-[#67E8F9]">{entry.term}</dt>
                  <dd className="mt-1 text-xs leading-relaxed text-[#CBD5E1]">
                    {entry.definition}
                  </dd>
                </div>
              ))}
            </dl>
          </Card>
        </div>
      </div>
    </section>
  );
}
