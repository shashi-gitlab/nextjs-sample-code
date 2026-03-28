import React, { FC } from 'react'
import Logo from './Logo';
import { X } from 'lucide-react';
import SocialMenu from '../SocialMenu';

interface menuprops {
    isOpen: boolean,
    buttonRef: React.RefObject<HTMLElement | null>,
    onClose: () => void
}

const SideMenu: FC<menuprops> = ({ isOpen, onClose, buttonRef }) => {
    return (
        <div onClick={onClose} aria-hidden={!isOpen} className={`fixed inset-y-0 left-0 h-screen w-full bg-black/50 z-50 ${isOpen ? 'translate-x-0' : '-translate-x-full'} hoverEffect`}>
            <div onClick={(e) => e.stopPropagation()} className='min-w-72 max-w-96 bg-white h-screen border-r-2 flex flex-col'>
                <div className='flex items-center justify-between p-4 border-b border-amber'>
                    <Logo />
                    <button onClick={onClose} >
                        <X className='w-5 h-5' />
                    </button>
                </div>
                <div className='flex-1 flex flex-col min-h-0'>
                    <div className='flex flex-col overflow-y-auto'>
                        {Array.from({ length: 40 }).map((_, i) => (
                            <div key={i}>menu</div>
                        ))}
                    </div>
                    <SocialMenu />
                </div>
            </div>
        </div>
    )
}

export default SideMenu;