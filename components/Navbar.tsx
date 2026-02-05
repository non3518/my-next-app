import Link from 'next/link'

export default function NavBar() {
    return (
        <header className="flex p-4 bg-gray-800 text-white">
            <h1 className="text-2xl font-bold">My App</h1>
            <ul className='flex space-x-3.5 ml-6 mt-1'>
                <li>
                    <Link href="/">Home</Link>
                </li>
                <li>
                    <Link href="/about">About</Link>
                </li>
                <li>
                    <Link href="/contact">Contact</Link>
                </li>
                <li>
                    <Link href="/blog">Blog</Link>
                </li>
                <li>
                    <Link href="/blog/post">Post</Link>
                </li>
                <li>
                    <Link href="/counter">Counter</Link>
                </li>
                <li>
                    <Link href="/login">Log In</Link>
                </li>
            </ul>
        </header>
    )
}
