import Link from 'next/link'
import React from 'react'

export default function page() {
  return (
    <div className='flex flex-col items-center justify-center min-h-screen py-2'>
      <h1 className='text-4xl font-bold mb-4'>Login Page</h1>
      <form className='flex flex-col space-y-4 w-80'>
        <input type="text" placeholder="Username" className='p-2 border border-gray-300 rounded' />
        <input type="password" placeholder="Password" className='p-2 border border-gray-300 rounded' />
        <button type="submit" className='bg-blue-500 text-white p-2 rounded'>Log In</button>
        <Link href="/" className='text-blue-500 text-center'>Back to Home</Link>
      </form>
    </div>
  )
}
