import { useEffect, useState } from 'react'
import { ArrowUpRight, Moon, Sun } from 'lucide-react'
import { Logo, LogoutBtn } from '../index'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

function Header() {
    const authStatus = useSelector((state) => state.auth.status)
    const [theme, setTheme] = useState(() => localStorage.getItem('blog-theme') || 'light')

    useEffect(() => {
        document.documentElement.dataset.theme = theme
        localStorage.setItem('blog-theme', theme)
    }, [theme])

    return (
        <header className="site-header">
            <nav className="site-nav" aria-label="Main navigation">
                <Link to="/" className="brand-link" aria-label="BlogNest home">
                    <Logo width="132px" />
                </Link>
                <div className="nav-links">
                    <a href="/#articles">Articles</a>
                    <a href="/#about">About</a>
                    <a href="/#newsletter">Newsletter</a>
                </div>
                <div className="nav-actions">
                    {authStatus ? (
                        <>
                            <Link className="write-link" to="/add-post">Write <ArrowUpRight size={14} /></Link>
                            <LogoutBtn />
                        </>
                    ) : (
                        <Link className="sign-in-link" to="/login">Sign in</Link>
                    )}
                    <button
                        type="button"
                        className="theme-toggle"
                        onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
                        aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                        title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                    >
                        {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
                    </button>
                </div>
            </nav>
        </header>
    )
}

export default Header