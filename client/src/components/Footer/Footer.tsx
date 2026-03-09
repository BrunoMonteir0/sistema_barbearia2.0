import React from 'react';
import styles from './Footer.module.css';
import { Scissors, Phone, Mail, MapPin, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
    return (
        <footer className={styles.footer} aria-label="Rodapé do site">
            <div className="container">
                <div className={styles.grid}>
                    <div className={styles.brand}>
                        <div className={styles.logo}>
                            <Scissors className={styles.icon} aria-hidden="true" />
                            <span className={styles.logoText}>Barbearia</span>
                        </div>
                        <p className={styles.description}>
                            A melhor experiência em cuidados masculinos. Cortes modernos, barba impecável e ambiente acolhedor.
                        </p>
                    </div>

                    <div className={styles.links}>
                        <h3 className={styles.title}>Links Rápidos</h3>
                        <ul className={styles.list}>
                            <li><a href="#inicio" className={styles.link}>Início</a></li>
                            <li><a href="#servicos" className={styles.link}>Serviços</a></li>
                            <li><a href="#agendar" className={styles.link}>Agendar</a></li>
                        </ul>
                    </div>

                    <div className={styles.contact}>
                        <h3 className={styles.title}>Contato</h3>
                        <ul className={styles.list}>
                            <li className={styles.contactItem}>
                                <Phone size={18} aria-hidden="true" />
                                <span>(11) 99999-9999</span>
                            </li>
                            <li className={styles.contactItem}>
                                <Mail size={18} aria-hidden="true" />
                                <span>contato@barbearia.com</span>
                            </li>
                            <li className={styles.contactItem}>
                                <MapPin size={18} aria-hidden="true" />
                                <span>Rua Exemplo, 123 - Cidade</span>
                            </li>
                        </ul>
                    </div>

                    <div className={styles.social}>
                        <h3 className={styles.title}>Redes Sociais</h3>
                        <a href="#" className={styles.socialLink} aria-label="Siga-nos no Instagram">
                            <Instagram size={24} aria-hidden="true" />
                        </a>
                    </div>
                </div>

                <div className={styles.bottom}>
                    <p className={styles.copyright}>
                        © {new Date().getFullYear()} Barbearia. Todos os direitos reservados.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
