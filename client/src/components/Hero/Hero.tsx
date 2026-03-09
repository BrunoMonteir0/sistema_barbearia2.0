import React from 'react';
import styles from './Hero.module.css';
import { Calendar, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
    onOpenBooking: () => void;
}

const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
    return (
        <section id="inicio" className={styles.hero} aria-labelledby="hero-title">
            <div className={styles.overlay}></div>
            <div className={`container ${styles.heroContainer}`}>
                <motion.div
                    className={styles.content}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                >
                    <h1 id="hero-title" className={styles.title}>
                        Estilo e <span className={styles.highlight}>Precisão</span> em Cada Corte
                    </h1>
                    <p className={styles.description}>
                        Experiência de alto nível em cuidados masculinos — ambiente moderno, atendimento premium e profissionais qualificados.
                    </p>

                    <div className={styles.actions}>
                        <button onClick={onOpenBooking} className={styles.primaryBtn} aria-label="Agendar agora">
                            <Calendar size={20} aria-hidden="true" />
                            Agendar Agora
                        </button>
                        <button className={styles.secondaryBtn} aria-label="Contato via WhatsApp">
                            <MessageCircle size={20} aria-hidden="true" />
                            WhatsApp
                        </button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
