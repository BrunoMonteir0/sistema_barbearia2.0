import React, { useEffect, useState } from 'react';
import styles from './Services.module.css';
import { Clock } from 'lucide-react';
import { listarServicos } from '../../services/servicos';

interface ServicesProps {
    onOpenBooking: () => void;
}

interface Servico {
    id: string;
    nome: string;
    preco: string;
    duracao_minutos: number;
    imagem?: string;
}

const Services: React.FC<ServicesProps> = ({ onOpenBooking }) => {
    const [services, setServices] = useState<Servico[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function carregar() {
            try {
                const data = await listarServicos();
                setServices(data);
            } catch (error) {
                console.error("Erro ao carregar serviços", error);
            } finally {
                setLoading(false);
            }
        }

        carregar();
    }, []);

    if (loading) {
        return <div className="container">Carregando serviços...</div>;
    }

    return (
        <section id="servicos" className={styles.section} aria-labelledby="services-title">
            <div className="container">
                <div className={styles.header}>
                    <h2 id="services-title" className={styles.title}>Nossos Serviços</h2>
                    <p className={styles.subtitle}>Conheça nossos principais serviços e escolha o seu.</p>
                </div>

                <div className={styles.grid}>
                    {services.map((service) => (
                        <div key={service.id} className={styles.card}>
                            <div className={styles.imageWrapper}>
                                <img
                                    src={service.imagem || `https://picsum.photos/seed/${service.id}/400/300`}
                                    alt={service.nome}
                                    className={styles.image}
                                    referrerPolicy="no-referrer"
                                />

                                <div className={styles.timeBadge}>
                                    <Clock size={14} />
                                    {service.duracao_minutos} min
                                </div>
                            </div>

                            <div className={styles.info}>
                                <h3 className={styles.serviceName}>{service.nome}</h3>
                                <p className={styles.price}>
                                    R$ {Number(service.preco).toFixed(2)}
                                </p>

                                <button
                                    onClick={onOpenBooking}
                                    className={styles.bookBtn}
                                >
                                    Agendar
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                <div className={styles.footer}>
                    <button onClick={onOpenBooking} className={styles.viewAllBtn}>
                        Ver Todos os Serviços
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Services;