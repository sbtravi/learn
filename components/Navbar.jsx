import React from 'react'
import Link from 'next/link'
import Card from '@/shared/card'
const Navbar = () => {
  return (
    <>
    
    <div className="navbar-container bg-amber-100" >
      <div className="navbar-logo">
        <img src="https://equalengineers.com/wp-content/uploads/2024/04/dummy-logo-5b.png" alt="logo" width={100} height={100} />
      </div>
      <div className="navbar-links">
       <nav>
       <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/career">Career</Link>
        <Link href="/login">Login</Link>
       </nav>
      </div>
     
    </div>
    <section className="hero-section">
        <div className="hero-content">
          <h1>Welcome to our website</h1>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos.</p>
        </div>
      </section>
      <section className="card-section">
        <div className="card-container">
        <Card />
        </div>
      </section>
    </>
  )
}

export default Navbar