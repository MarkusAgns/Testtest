"use client";

import React, { useEffect, useState } from 'react';
import styles from './Navbar.module.css';
import { useRouter } from 'next/navigation';

export default function Navbar() {
    const [show, handleShow] = useState(false);
    const router = useRouter();

    const transitionNavBar = () => {
        if (window.scrollY > 100) {
            handleShow(true);
        } else {
            handleShow(false);
        }
    };

    useEffect(() => {
        window.addEventListener("scroll", transitionNavBar);
        return () => window.removeEventListener("scroll", transitionNavBar);
    }, []);

    return (
        <div className={`${styles.nav} ${show && styles.navBlack}`}>
            <div className={styles.left}>
                <img
                    className={styles.logo}
                    src="https://upload.wikimedia.org/wikipedia/commons/7/7a/Logonetflix.png"
                    alt="Netflix Logo"
                    onClick={() => router.push('/')}
                />
                <ul className={styles.links}>
                    <li onClick={() => router.push('/')}>Home</li>
                    <li onClick={() => router.push('/search')}>Browse</li>
                </ul>
            </div>
            <div className={styles.right}>
                <img
                    className={styles.avatar}
                    src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png"
                    alt="Avatar"
                    onClick={() => router.push('/login')}
                />
            </div>
        </div>
    );
}
