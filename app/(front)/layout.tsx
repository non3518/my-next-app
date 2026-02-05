import React from 'react'
import NavBar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function FrontLayout({
    children,
}:{
  children: React.ReactNode;
}) {
  return (
    <div>
      <NavBar />
      <main>{children}</main>
      <Footer />
    </div> 
    
  )
}
