import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';
import { Button } from './Button';

function Navbar() {
    const [click, setClick] = useState(false);
    const [button, setButton] = useState(true);

    const handleClick = () => setClick(!click);
    const closeMobileMenu = () => setClick(false);

    const showButton = () => {
        if (window.innerWidth <= 960) {
            setButton(false);
        } else {
            setButton(true);
        }
    };

    useEffect(() => {
        showButton();
        window.addEventListener('resize', showButton);
        return () => window.removeEventListener('resize', showButton);
}, []);

  return (
    <>
        <nav className="navbar">
            <div className="navbar-container">
                {/* logo */}
                <Link to ="/">
                    <img
                        className='navbar-logo' onClick={closeMobileMenu}
                        src="/images/hellokitty.png"
                        alt="hello kitty"
                        width={60}
                        height={50}
                    />
                    <span className="logo-text">INITIATIVE</span>
                </Link>

                {/* burger menu */}
                <div className='menu-icon' onClick={handleClick}>
                    {click ? (
                        <img
                            src="/images/close menu.png"
                            alt="close menu"
                            width={40}
                            height={40}
                        />
                    ) : (
                        <img
                            src="/images/open menu.png"
                            alt="open menu"
                            width={40}
                            height={40}
                        />
                    )}
                </div>
                <ul className={click ? 'nav-menu active' : 'nav-menu'}>
                    <li className='nave-item'>
                        <Link to='/' className='nav-links' onClick={closeMobileMenu}>
                            Home
                        </Link>
                    </li>
                    <li className='nave-item'>
                        <Link to='/take-action' className='nav-links' onClick={closeMobileMenu}>
                            Take Action
                        </Link>
                    </li>
                    <li className='nave-item'>
                        <Link to='/discussions' className='nav-links' onClick={closeMobileMenu}>
                            Discussions
                        </Link>
                    </li>
                    <li className='nave-item'>
                        <Link to='/events' className='nav-links' onClick={closeMobileMenu}>
                            Events
                        </Link>
                    </li>
                </ul>
                {button && <Button buttonStyle='btn--outline'>JOIN US</Button>}
            </div>
        </nav>
    </>
  )
}

export default Navbar
