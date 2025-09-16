import React, { useEffect } from 'react'
import assets from '../assets/assets'

function ThemeToggleBtn({theme, setTheme}) {

    useEffect(()=>{
        const prefersDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
        setTheme(theme || (prefersDarkMode ? 'dark' : 'light'))
    },[])

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark')
        } else {
            document.documentElement.classList.remove('dark')
        }
        localStorage.setItem('theme', theme)
    }, [theme])

  return (
    <div>
        <button>
            {theme === 'dark' ? (
                <img onClick={() => setTheme('light')} src={assets.sun_icon} className='size-9 p-1.5 border border-gray-300 rounded-full' alt="modo claro" />
            ) : (
                <img onClick={() => setTheme('dark')} src={assets.moon_icon} className='size-9 p-1.5 border border-gray-300 rounded-full' alt="modo oscuro" />
            )}
        </button>
    </div>
  )
}

export default ThemeToggleBtn