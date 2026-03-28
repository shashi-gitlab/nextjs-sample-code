import Link from 'next/link'
import React from 'react'

export default function HeaderMenu() {
  return (
    <nav className='hidden md:flex items-center gap-6'>
      {
        [1, 2, 3, 4, 5, 6].map((item) => (
          <Link href={'/'} key={item}>Menu {item}</Link>
        ))

      }
    </nav>
  )
}
