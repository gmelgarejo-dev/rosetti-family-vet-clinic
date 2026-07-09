import { SITE } from "@/lib/site";

function mapsEmbedUrl(address: string) {
  const q = encodeURIComponent(address);
  return `https://www.google.com/maps?q=${q}&output=embed`;
}

export function MapEmbed() {
  return (
    <div className="overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-sm">
      <div className="aspect-[16/10] w-full bg-blue-50">
        <iframe
          title={`Map: ${SITE.address}`}
          src={mapsEmbedUrl(SITE.address)}
          className="h-full w-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  );
}

