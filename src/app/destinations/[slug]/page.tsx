import items from "@/data/destinations.json";
import View from "./view";

// Every page of this route is known at build time, so the site can be exported as static files.
export function generateStaticParams() {
  return (items as { slug: string | number }[]).map((item) => ({ slug: String(item.slug) }));
}

export default function Page({ params }: { params: Promise<{ slug: string }> }) {
  return <View params={params} />;
}
