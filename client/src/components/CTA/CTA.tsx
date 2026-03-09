import React from 'react';
import styles from './CTA.module.css';
import { Calendar } from 'lucide-react';

interface CTAProps {
    onOpenBooking: () => void;
}

const CTA: React.FC<CTAProps> = ({ onOpenBooking }) => {
    return (
        <section className={styles.section} aria-labelledby="cta-title">
            <div className={`container ${styles.ctaContainer}`}>
                <div className={styles.content}>
                    <h2 id="cta-title" className={styles.title}>Pronto para um novo visual?</h2>
                    <p className={styles.subtitle}>
                        Agende seu horário agora mesmo e experimente a experiência completa da nossa barbearia.
                    </p>
                    <button onClick={onOpenBooking} className={styles.ctaBtn} aria-label="Agendar horário agora">
                        <Calendar size={20} aria-hidden="true" />
                        Agendar Horário
                    </button>
                </div>
            </div>
        </section>
    );
};

export default CTA;
