import React from 'react'
import Logo from './Logo'
import { Container } from '../Container'
import HeaderMenu from './HeaderMenu'

export default function Header() {
    return (
        <header className="fixed w-full">
            <Container className='flex items-center justify-between h-16 bg-amber-50 shadow'>
                <Logo />
                <HeaderMenu />
            </Container>
        </header>
    )
}
