import Link from "next/link";

export default function AboutPage() {
    return (
        <main>
            <h1>このアプリについて</h1>
            <p>TypescriptとNext.jsの基本を学ぶためのTODOアプリである。</p>
            <Link href="/todos">Todos</Link>
        </main>
    );
}