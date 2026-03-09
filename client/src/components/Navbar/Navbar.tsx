import React from 'react';
import styles from './Navbar.module.css';
import { Scissors, Sun, Moon } from 'lucide-react';
import { motion } from 'motion/react';

interface NavbarProps {
    onOpenBooking: () => void;
    onOpenAuth: () => void;
    theme: 'dark' | 'light';
    onToggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onOpenBooking, onOpenAuth, theme, onToggleTheme }) => {
    return (
        <motion.nav
            className={styles.navbar}
            aria-label="Navegação Principal"
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
            <div className={`container ${styles.navContainer}`}>
                <div className={styles.logo}>
                    <Scissors className={styles.icon} aria-hidden="true" />
                    <span className={styles.logoText}>Barbearia</span>
                </div>

                <ul className={styles.navLinks}>
                    <li><a href="#inicio" className={styles.link}>Início</a></li>
                    <li><a href="#servicos" className={styles.link}>Serviços</a></li>
                    <li><button onClick={onOpenBooking} className={styles.link}>Agendar</button></li>
                </ul>

                <div className={styles.actions}>
                    <button
                        onClick={onToggleTheme}
                        className={styles.themeToggle}
                        aria-label={theme === 'dark' ? 'Mudar para modo claro' : 'Mudar para modo escuro'}
                    >
                        {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                    </button>

                    <button
                        className={styles.loginBtn}
                        aria-label="Entrar na conta"
                        onClick={onOpenAuth}
                    >
                        Entrar
                    </button>
                </div>
            </div>
        </motion.nav>
    );
};

export default Navbar;
