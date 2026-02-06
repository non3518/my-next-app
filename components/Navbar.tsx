"use client"
import Link from 'next/link'
import { usePathname } from 'next/navigation'


export default function NavBar() {
    const pathname = usePathname();
    console.log("Current Pathname:", pathname);

    return (
        <header className="flex p-4 bg-gray-800 text-white">
            <h1 className="text-2xl font-bold">My App</h1>
            <ul className='flex space-x-3.5 ml-6 mt-1'>
                <li>
                    <Link className = {pathname === "/" ? "text-amber-300" : ""} href="/">Home</Link>
                </li>
                <li>
                    <Link className = {pathname === "/about" ? "text-amber-300" : ""} href="/about">About</Link>
                </li>
                <li>
                    <Link className = {pathname === "/contact" ? "text-amber-300" : ""} href="/contact">Contact</Link>
                </li>
                <li>
                    <Link className = {pathname === "/blog" ? "text-amber-300" : ""} href="/blog">Blog</Link>
                </li>
                <li>
                    <Link className = {pathname === "/blog/post" ? "text-amber-300" : ""} href="/blog/post">Post</Link>
                </li>
                <li>
                    <Link className = {pathname === "/counter" ? "text-amber-300" : ""} href="/counter">Counter</Link>
                </li>
                <li>
                    <Link className = {pathname === "/login" ? "text-amber-300" : ""} href="/login">Log In</Link>
                </li>
            </ul>
        </header>
    )
}
