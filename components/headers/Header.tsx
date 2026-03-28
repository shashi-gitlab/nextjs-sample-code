import React from 'react'
import Logo from './Logo'
import { Container } from '../Container'
import HeaderMenu from './HeaderMenu'
import SearchIcon from '../SearchIcon'
import Link from 'next/link'
import MobileMenu from './MobileMenu'

export default function Header() {
    return (
        <header className="fixed w-full">
            <Container className='flex items-center justify-between h-16 bg-amber-50 shadow'>
                <div className='w-auto flex items-center justify-start gap-2'>
                    <MobileMenu/>
                    <Logo />
                </div>
                <HeaderMenu />
                <div className='w-auto flex items-center justify-end gap-2'>
                    <SearchIcon />
                    <Link href={'/login'}>Login</Link>
                </div>
            </Container>
        </header>
    )
}
