import Link from 'next/link'
import Image from 'next/image'

export default function Sidebar() {
    return (
        <aside className="sidebar font-sans font-size-base text-sm">
            <div className="p-10"></div>
            <Link className="brand text-2xl font-semibold" href="/">PIPER ANGELL/SIGNATURE</Link>

            <nav aria-label="Portfolios" className="flex flex-col gap-5 py-10 ">
                <Link href="/portfolio/signature">portfolio 1</Link>
                <Link href="/portfolio/thingy2">portfolio 2</Link>
                <Link href="/portfolio/thingy3">portfolio 3</Link>
            </nav>
            <div className="p-10"></div>

            <nav aria-label="About/Contact" className="flex flex-col gap-5 py-10">
                <Link href="/contact">contact</Link>
                <Link href="/about">about</Link>
            </nav>
            <nav aria-label="Social" className="flex flex-row gap-5 py-10">
                <Link href="https://twitter.com">
                    <Image
                        src="/twitter-icon.png"
                        alt="Twitter"
                        width={24}
                        height={24}
                    />
                </Link>
                <Link href="https://instagram.com">
                    <Image
                        src="/instagram-icon.png"
                        alt="Instagram"
                        width={24}
                        height={24}
                    />
                </Link>
                <Link href="https://facebook.com">
                    <Image
                        src="/facebook-icon.png"
                        alt="Facebook"
                        width={24}
                        height={24}
                    />
                </Link>
            </nav>
        </aside>
    )
}