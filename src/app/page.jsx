import Link from 'next/link';
export default function page() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-center gap-4">
            <h1 className="text-2xl front-bold">2TDS1</h1>
            <h2 className="text-lg">Desenvolvimento de Sistemas</h2>
            <h3 className="text-base">Front-End II</h3>
            <h4 className="text-sm">Marelo e Thiago</h4>

            <Link
                href="/pac" className="bg-yellow-600 px-4 py-2 text-white rounded-2xl houver:bg-yellow-800">
                ir para rota pac
            </Link>

        </main>
    )
}