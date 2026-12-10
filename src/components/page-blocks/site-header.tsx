import { SiteNavigation } from "@/components/page-blocks/site-navigation";
import { PixelIcon } from "@/components/widgets/pixel-icon";
import { getCallToActionDispatchEntries } from "@/lib/call-to-action-dispatch";
import Link from "next/link";

export function SiteHeader({ showBanner = true }: { showBanner?: boolean }) {
  const currentCallToAction = showBanner
    ? getCallToActionDispatchEntries()[0]
    : undefined;

  return (
    <header className="bg-near-white-blue">
      {currentCallToAction ? (
        <div className="bg-charcoal">
          <Link
            className="ml-[calc(env(safe-area-inset-left)+5.5rem)] mr-[calc(env(safe-area-inset-right)+1.5rem)] flex items-center justify-center gap-2 px-3 py-3 text-center text-base font-bold leading-snug text-near-white-blue hover:underline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-near-white-blue sm:gap-3 sm:px-6 sm:text-xl header-desktop:mx-0"
            href="/call-to-action"
          >
            <PixelIcon
              className="h-5 w-5 shrink-0 text-accent-red sm:h-6 sm:w-6"
              name="interface-essential-speaker-announce"
            />
            <span>{currentCallToAction.title}</span>
            <span aria-hidden="true" className="shrink-0">→</span>
          </Link>
        </div>
      ) : null}
      <SiteNavigation />
    </header>
  );
}
