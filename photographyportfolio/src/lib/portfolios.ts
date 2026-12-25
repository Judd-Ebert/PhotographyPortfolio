export type PortfolioPhoto = {
    id: string;
    image: {
        src: string;
        alt: string;
        width: number;
        height: number;
    }
    caption: string;
};

export type Portfolio = {
    slug: string;
    title: string;
    intro: string;
    photos: PortfolioPhoto[];
}

// Temp Data
const portfolios: Portfolio[] = [
    {
        slug: "signature",
        title: "Signature and name or something",
        intro: "Description whatever",
        photos: [
            {
                id: "photo-1",
                image: {
                    src: "/images/DSC_0803copy.jpg",
                    alt: "This photograph is something",
                    width: 1200,
                    height: 800,
                },
                caption: "Description or sum :)",
            },
        ],
    },
];


export function getPortfolioBySlug(slug: string) {
    return portfolios.find((portfolio) => portfolio.slug === slug);
}