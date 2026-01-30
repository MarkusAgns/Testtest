"use client";
import React, { useState } from 'react';
import styles from './Login.module.css';
import { useRouter } from 'next/navigation';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const router = useRouter();

    const signIn = (e) => {
        e.preventDefault();
        // Simulate login
        router.push('/');
    };

    return (
        <div className={styles.login}>
            <div className={styles.loginBackground}>
                <img
                    className={styles.logo}
                    src="https://upload.wikimedia.org/wikipedia/commons/7/7a/Logonetflix.png"
                    alt="Netflix Logo"
                />
                <button className={styles.loginButton} onClick={() => router.push('/')}>
                    Sign In
                </button>
                <div className={styles.loginGradient} />
            </div>

            <div className={styles.loginBody}>
                <div className={styles.loginScreen}>
                    <h1>Sign In</h1>
                    <form>
                        <input
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Email or phone number"
                            type="email"
                        />
                        <input
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Password"
                            type="password"
                        />
                        <button type="submit" onClick={signIn}>Sign In</button>

                        <h4>
                            <span className={styles.gray}>New to Netflix? </span>
                            <span className={styles.link} onClick={signIn}>Sign up now.</span>
                        </h4>
                    </form>
                </div>
            </div>
        </div>
    );
}
