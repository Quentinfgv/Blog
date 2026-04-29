'use client'

import Link from 'next/link'

export default function Container() {
    return (
        <>
            <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
                <div className="container-fluid">
                    <div className="navbar-nav mx-auto">
                        <Link href="/" className="nav-link btn btn-primary bg-cyan-950">Acceuil</Link>
                        <Link href="/blog" className="nav-link btn btn-primary bg-cyan-950">Blog</Link>
                        <Link href="/membres" className="nav-link btn btn-primary bg-cyan-950">Liste</Link>
                    </div>

                </div>
            </nav>
        </>
    );
}