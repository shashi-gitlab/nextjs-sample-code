"use client";
import { AlignLeft } from 'lucide-react'
import React, { useRef, useState } from 'react'
import SideMenu from './SideMenu';

export default function MobileMenu() {
    const [isOpenSidemenu, setIsOpenSidemenu] = useState(false);
    const buttonRef = useRef<HTMLButtonElement>(null);

    return (
        <>
            <button ref={buttonRef} onClick={() => setIsOpenSidemenu(prev => !prev)} className='md:hidden'>
                <AlignLeft className='w-5 h-5' />
            </button>
            <div className='md:hidden'>
                <SideMenu
                    isOpen={isOpenSidemenu}
                    onClose={() => setIsOpenSidemenu(false)}
                    buttonRef={buttonRef}
                />
            </div>
        </>
    )
}
