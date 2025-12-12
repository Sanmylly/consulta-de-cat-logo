'use client'
import logo from '../assets/app_solutions_company_01.png'
import logoDark from '../assets/Untitled-1.png'
import Image from 'next/image'
import ThemeToggle from './ThemeToggle'
import { useTheme } from '../contexts/ThemeContext'
import '../styles/Header.css'

export default function Header(){
    const { theme } = useTheme();
    
    return(
        <header className='header'>
            <Image 
                src={theme === 'light' ? logo : logoDark} 
                alt='logo' 
                className='logo'
            />
            <ThemeToggle />
        </header>
        
    )
};