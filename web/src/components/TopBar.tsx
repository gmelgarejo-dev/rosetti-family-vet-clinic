import Link from "next/link";
import { SITE } from "@/lib/site";
import { FacebookIcon, InstagramIcon, TikTokIcon } from "@/components/Icons";

export function TopBar() {
  return (
    <div className="border-b border-blue-100 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-2 text-sm text-slate-700 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
          <span className="truncate">{SITE.address}</span>
          <span className="hidden text-slate-300 sm:inline">|</span>
          <a className="font-medium text-slate-900" href={`tel:${SITE.phoneTel}`}>
            {SITE.phoneDisplay}
          </a>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-slate-500">Follow us:</span>
          <Link
            href={SITE.socials.facebook}
            target="_blank"
            className="rounded-md p-1 text-slate-600 hover:text-[var(--brand)]"
            aria-label="Facebook"
          >
            <FacebookIcon className="h-5 w-5" />
          </Link>
          <Link
            href={SITE.socials.instagram}
            target="_blank"
            className="rounded-md p-1 text-slate-600 hover:text-[var(--brand)]"
            aria-label="Instagram"
          >
            <InstagramIcon className="h-5 w-5" />
          </Link>
          <Link
            href={SITE.socials.tiktok}
            target="_blank"
            className="rounded-md p-1 text-slate-600 hover:text-[var(--brand)]"
            aria-label="TikTok"
          >
            <TikTokIcon className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

