import PortfolioPage from "@/app/(frontend)/components/PortfolioPage";
import { Suspense } from "react";

export default async function Portfolio({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<p>Loading portfolio...</p>}>
      <PortfolioRoute params={params} />
    </Suspense>
  );
}

async function PortfolioRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <PortfolioPage slug={slug} />;
}
