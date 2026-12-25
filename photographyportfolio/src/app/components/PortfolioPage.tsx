import { notFound } from "next/navigation";
import { getPortfolioBySlug } from "@/lib/portfolios";
import PortfolioGallery from "./PortfolioGallery";


export default async function PortfolioPage({
    slug,
    }: {
        slug: string;
    }) {
        const portfolio = getPortfolioBySlug(slug);

        if (!portfolio) {
            notFound();
        }

        return (
            <main className="flex flex-col text-center justify-center">
                <h1 className="text-4xl font-bold mb-4">{portfolio.title}</h1>
                <p>{portfolio.intro}</p>
                <PortfolioGallery photos={portfolio.photos} />
            </main>
        )
    }