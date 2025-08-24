import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
    <div className='w-full h-16 bg-slate-900 text-white flex items-center justify-around font-bold'>
      <Link href={'/'}>Home</Link>
      <Link href={'/about'}>About</Link>
        <Link href={'/contact'}>Contact</Link>
    </div>
  )
}

export default Navbar
