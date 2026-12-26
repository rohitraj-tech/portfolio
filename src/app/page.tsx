import { PageTitle } from "@/components/ui/page-title";
import { homeContent } from "@/content/home";
import { Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <Section id="overview">
      <PageTitle>
        {homeContent.heading}<span className="text-amber">.</span>
      </PageTitle>
      <div id="palette" tabIndex={-1} className="mt-16 max-w-xl scroll-mt-8">
        <Card>
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-xl font-bold">{homeContent.palette}</h2>
            <Button popoverTarget="color-values">Color tokens</Button>
          </div>
          <div className="mt-6 flex overflow-hidden rounded-control border border-line">
            {homeContent.colors.map((color) => (
              <span key={color} className="h-12 flex-1" style={{ background: `var(--color-${color.toLowerCase()})` }} />
            ))}
          </div>
          <div id="color-values" popover="auto" className="m-auto w-80 max-w-[90vw] rounded-panel border border-line bg-panel p-6 text-ink shadow-panel backdrop:bg-black/60">
            <dl className="mb-5 space-y-3">
              {homeContent.colors.map((color) => (
                <div key={color} className="flex justify-between">
                  <dt>{color}</dt>
                  <dd className="font-mono text-muted">--color-{color.toLowerCase()}</dd>
                </div>
              ))}
            </dl>
            <Button popoverTarget="color-values" popoverTargetAction="hide">Close</Button>
          </div>
        </Card>
      </div>
    </Section>
  );
}
