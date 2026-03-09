import React from 'react';
import styles from './WhyChooseUs.module.css';
import { Scissors, Star, Clock, UserCheck } from 'lucide-react';

const WhyChooseUs: React.FC = () => {
    const features = [
        {
            icon: <Scissors size={32} />,
            title: 'Cortes Precisos',
            description: 'Nossos barbeiros são especialistas em técnicas clássicas e modernas.'
        },
        {
            icon: <Star size={32} />,
            title: 'Produtos Premium',
            description: 'Utilizamos apenas as melhores marcas para cuidar do seu visual.'
        },
        {
            icon: <Clock size={32} />,
            title: 'Pontualidade',
            description: 'Respeitamos seu tempo com agendamentos precisos e sem atrasos.'
        },
        {
            icon: <UserCheck size={32} />,
            title: 'Atendimento Personalizado',
            description: 'Cada cliente é único. Entendemos seu estilo para o melhor resultado.'
        }
    ];

    return (
        <section className={styles.section} aria-labelledby="why-title">
            <div className="container">
                <div className={styles.header}>
                    <h2 id="why-title" className={styles.title}>Por que nos escolher?</h2>
                    <p className={styles.subtitle}>Uma experiência completa em cuidados masculinos.</p>
                </div>

                <div className={styles.grid}>
                    {features.map((feature, index) => (
                        <div key={index} className={styles.card}>
                            <div className={styles.iconWrapper} aria-hidden="true">
                                {feature.icon}
                            </div>
                            <h3 className={styles.cardTitle}>{feature.title}</h3>
                            <p className={styles.cardDescription}>{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
