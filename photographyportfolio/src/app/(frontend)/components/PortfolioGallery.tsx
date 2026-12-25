import Image from "next/image";
import type { PortfolioPhoto } from "@/lib/portfolios";

export default function PortfolioGallery({
    photos,
}: {
    photos: PortfolioPhoto[];
}) {
    return (
        <div className="portfolio-grid">
            {photos.map((photo) => (
                <figure key={photo.id}>
                    <Image
                        src={photo.image.src}
                        alt={photo.image.alt}
                        width={photo.image.width}
                        height={photo.image.height}
                    />
                    <figcaption>{photo.caption}</figcaption>
                </figure>
            ))}
        </div>
    );
}