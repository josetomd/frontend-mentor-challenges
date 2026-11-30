import MobileBackgroundImg from '../../assets/images/background-pattern-mobile.svg'
import DesktopBGImg from '../../assets/images/background-pattern-desktop.svg'
import { useEffect, useState } from 'react'

const Header = () => {
    const query = "(max-width: 378px)"

    const [isMobile, setIsMobile] = useState(() => {
        return window.matchMedia(query).matches
    })

    useEffect(() => {
        const media = window.matchMedia(query)

        const updateState = () => {
            setIsMobile(media.matches)
        }

        media.addEventListener('change', updateState)

        return () => {
            media.removeEventListener('change', updateState)
        }
    }, []);
    
    return <header className='w-full border'>
        <img 
            src={isMobile ? MobileBackgroundImg : DesktopBGImg} 
            className='w-full'/>
    </header>
}

export default Header;