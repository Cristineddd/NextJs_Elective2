"use client"

import Link from 'next/link'
import { useState } from 'react'

export default function Nav() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="navbar">
      <div className="nav-brand">CMS</div>

      <button
        className="nav-toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle navigation"
      >
        <span className={`hamburger ${isOpen ? 'active' : ''}`}></span>
      </button>

      <ul className={`nav-menu ${isOpen ? 'active' : ''}`}>
        <li>
          <Link href="/" onClick={() => setIsOpen(false)}>Home</Link>
        </li>
        <li>
          <Link href="/about" onClick={() => setIsOpen(false)}>About</Link>
        </li>
        <li>
          <Link href="/contact" onClick={() => setIsOpen(false)}>Contact</Link>
        </li>
      </ul>
    </nav>
  )
}
