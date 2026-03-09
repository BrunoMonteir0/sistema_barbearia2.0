import React, { useState } from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import WhyChooseUs from './components/WhyChooseUs/WhyChooseUs';
import Services from './components/Services/Services';
import CTA from './components/CTA/CTA';
import Footer from './components/Footer/Footer';
import BookingModal from './components/BookingModal/BookingModal';
import AuthModal from './components/AuthModal/AuthModal';
import Dashboard from './components/Dashboard/Dashboard';
import AdminPanel from './components/AdminPanel/AdminPanel';
import { motion } from 'motion/react';

const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 1, ease: [0.21, 0.47, 0.32, 0.98] }
    }
};

export default function App() {
    const [isBookingOpen, setIsBookingOpen] = useState(false);
    const [isAuthOpen, setIsAuthOpen] = useState(false);
    const [view, setView] = useState<'landing' | 'dashboard' | 'admin'>('landing');
    const [theme, setTheme] = useState<'dark' | 'light'>('dark');

    const openBooking = React.useCallback(() => setIsBookingOpen(true), []);
    const closeBooking = React.useCallback(() => setIsBookingOpen(false), []);

    const openAuth = React.useCallback(() => setIsAuthOpen(true), []);
    const closeAuth = React.useCallback(() => setIsAuthOpen(false), []);

    const handleAuthSuccess = React.useCallback(() => {
        setView('dashboard');
    }, []);

    const toggleTheme = React.useCallback(() => {
        setTheme(prev => {
            const newTheme = prev === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', newTheme);
            return newTheme;
        });
    }, []);

    const handleShowAdmin = React.useCallback(() => setView('admin'), []);
    const handleShowLanding = React.useCallback(() => setView('landing'), []);

    if (view === 'admin') {
        return (
            <AdminPanel
                onLogout={handleShowLanding}
                theme={theme}
                onToggleTheme={toggleTheme}
            />
        );
    }

    if (view === 'dashboard') {
        return (
            <Dashboard
                onLogout={handleShowLanding}
                theme={theme}
                onToggleTheme={toggleTheme}
            />
        );
    }

    return (
        <div className="app">
            <Navbar
                onOpenBooking={openBooking}
                onOpenAuth={openAuth}
                theme={theme}
                onToggleTheme={toggleTheme}
            />
            <main>
                <motion.section
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    variants={sectionVariants}
                >
                    <Hero onOpenBooking={openBooking} />
                </motion.section>

                <motion.section
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={sectionVariants}
                >
                    <WhyChooseUs />
                </motion.section>

                <motion.section
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={sectionVariants}
                >
                    <Services onOpenBooking={openBooking} />
                </motion.section>

                <motion.section
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={sectionVariants}
                >
                    <CTA onOpenBooking={openBooking} />
                </motion.section>

                <div style={{ textAlign: 'center', padding: '2rem', opacity: 0.3 }}>
                    <button
                        onClick={handleShowAdmin}
                        style={{ color: 'var(--text-muted)', fontSize: '0.75rem', cursor: 'pointer' }}
                    >
                        Acesso Administrativo
                    </button>
                </div>
            </main>
            <Footer />
            <BookingModal isOpen={isBookingOpen} onClose={closeBooking} />
            <AuthModal
                isOpen={isAuthOpen}
                onClose={closeAuth}
                onSuccess={handleAuthSuccess}
            />
        </div>
    );
}
