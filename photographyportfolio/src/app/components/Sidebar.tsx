import Link from 'next/link'

export default function Sidebar() {
    return (
        <aside className="sidebar">
            <Link className="brand" href="/">PIPER ANGELL/SIGNATURE</Link>

            <nav aria-label="Portfolios">
                <Link href="/portfolio1">Portfolio1</Link>
                <Link href="/portfolio2">Portfolio2</Link>
                <Link href="/portfolio3">Portfolio3</Link>
            </nav>

            <nav aria-label="About">
                <Link href="/about">About</Link>
            </nav>
        </aside>
    )
}