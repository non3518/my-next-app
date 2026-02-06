"use client"
import Link from 'next/link'
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function page() {
  const router = useRouter()
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'admin' && password === '1234') {
      alert('Login Successful');
      router.push('/counter');
    } else {
      alert('Invalid Credentials. Please try again.');
    }
  }
    return (
      <div className='flex flex-col items-center justify-center min-h-screen py-2 bg-white'>
        <h1 className='text-4xl font-bold mb-4'>Login Page</h1>
        <form className='flex flex-col space-y-4 w-80' onSubmit={handleLogin}>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            type="text"
            placeholder="Username"
            className='p-2 border border-gray-300 rounded'
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="Password"
            className='p-2 border border-gray-300 rounded'
          />
          <button onSubmit={handleLogin} type="submit" className='bg-blue-500 text-white p-2 rounded'>Log In</button>
          <Link href="/" className='text-blue-500 text-center'>Back to Home</Link>
        </form>
      </div>
    )
}