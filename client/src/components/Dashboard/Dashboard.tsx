import React, { useState, useMemo, useCallback } from 'react';
import {
    LayoutDashboard,
    Calendar,
    User,
    History,
    LogOut,
    Bell,
    Menu,
    X,
    Scissors,
    CheckCircle,
    Clock,
    TrendingUp,
    Sun,
    Moon
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import styles from './Dashboard.module.css';
import BookingModal from '../BookingModal/BookingModal';

type View = 'overview' | 'appointments' | 'profile' | 'history';

interface DashboardProps {
    onLogout: () => void;
    theme: 'dark' | 'light';
    onToggleTheme: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onLogout, theme, onToggleTheme }) => {
    const [activeView, setActiveView] = useState<View>('overview');
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [isBookingOpen, setIsBookingOpen] = useState(false);

    const menuItems = useMemo(() => [
        { id: 'overview', label: 'Visão Geral', icon: LayoutDashboard },
        { id: 'appointments', label: 'Agendamentos', icon: Calendar },
        { id: 'profile', label: 'Meus Dados', icon: User },
        { id: 'history', label: 'Histórico', icon: History },
    ], []);

    const handleToggleSidebar = useCallback(() => {
        setIsSidebarOpen(prev => !prev);
    }, []);

    const handleOpenBooking = useCallback(() => {
        setIsBookingOpen(true);
    }, []);

    const handleCloseBooking = useCallback(() => {
        setIsBookingOpen(false);
    }, []);

    const renderView = useCallback(() => {
        switch (activeView) {
            case 'overview':
                return <OverviewView />;
            case 'appointments':
                return <AppointmentsView onNewBooking={handleOpenBooking} />;
            case 'profile':
                return <ProfileView />;
            case 'history':
                return <HistoryView />;
            default:
                return <OverviewView />;
        }
    }, [activeView, handleOpenBooking]);

    return (
        <div className={styles.dashboard}>
            <BookingModal isOpen={isBookingOpen} onClose={handleCloseBooking} />
            {/* Sidebar */}
            <aside className={`${styles.sidebar} ${isSidebarOpen ? styles.open : styles.closed}`}>
                <div className={styles.sidebarHeader}>
                    <div className={styles.logo} onClick={onLogout} style={{ cursor: 'pointer' }}>
                        <Scissors className={styles.logoIcon} />
                        {isSidebarOpen && <span>Barbearia</span>}
                    </div>
                    <button
                        className={styles.toggleBtn}
                        onClick={handleToggleSidebar}
                    >
                        {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>

                <nav className={styles.nav}>
                    {menuItems.map((item) => (
                        <button
                            key={item.id}
                            className={`${styles.navItem} ${activeView === item.id ? styles.active : ''}`}
                            onClick={() => setActiveView(item.id as View)}
                        >
                            <item.icon size={20} />
                            {isSidebarOpen && <span>{item.label}</span>}
                            {activeView === item.id && <motion.div layoutId="activeNav" className={styles.activeIndicator} />}
                        </button>
                    ))}
                </nav>

                <div className={styles.sidebarFooter}>
                    <button className={styles.returnBtn} onClick={onLogout}>
                        <Scissors size={18} />
                        {isSidebarOpen && <span>Voltar ao Site</span>}
                    </button>
                    <button className={styles.logoutBtn} onClick={onLogout}>
                        <LogOut size={18} />
                        {isSidebarOpen && <span>Sair</span>}
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className={styles.main}>
                <header className={styles.header}>
                    <div className={styles.headerTitle}>
                        <h1>{menuItems.find(i => i.id === activeView)?.label}</h1>
                    </div>
                    <div className={styles.headerActions}>
                        <button className={styles.iconBtn} onClick={onToggleTheme} title="Alternar Tema">
                            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                        </button>
                        <button className={styles.iconBtn}>
                            <Bell size={20} />
                            <span className={styles.badge} />
                        </button>
                        <div className={styles.userProfile}>
                            <div className={styles.userInfo}>
                                <span className={styles.userName}>testes1241</span>
                                <span className={styles.userRole}>Cliente VIP</span>
                            </div>
                            <div className={styles.avatar}>
                                <img src="https://picsum.photos/seed/user/100/100" alt="Avatar" referrerPolicy="no-referrer" />
                            </div>
                        </div>
                    </div>
                </header>

                <div className={styles.content}>
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeView}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.3 }}
                            className={styles.viewContainer}
                        >
                            {renderView()}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </main>
        </div>
    );
};

const OverviewView: React.FC = React.memo(() => (
    <div className={styles.overview}>
        <div className={styles.statsGrid}>
            <div className={styles.statCard}>
                <div className={styles.statIcon} style={{ color: '#10b981' }}>
                    <CheckCircle size={24} />
                </div>
                <div className={styles.statInfo}>
                    <span className={styles.statLabel}>Status da Conta</span>
                    <span className={styles.statValue} style={{ color: '#10b981' }}>Ativa</span>
                </div>
            </div>
            <div className={styles.statCard}>
                <div className={styles.statIcon} style={{ color: '#06b6d4' }}>
                    <Calendar size={24} />
                </div>
                <div className={styles.statInfo}>
                    <span className={styles.statLabel}>Próximo Agendamento</span>
                    <span className={styles.statValue}>Nenhum</span>
                </div>
            </div>
            <div className={styles.statCard}>
                <div className={styles.statIcon} style={{ color: '#8b5cf6' }}>
                    <TrendingUp size={24} />
                </div>
                <div className={styles.statInfo}>
                    <span className={styles.statLabel}>Total de Agendamentos</span>
                    <span className={styles.statValue}>12</span>
                </div>
            </div>
            <div className={styles.statCard}>
                <div className={styles.statIcon} style={{ color: '#f59e0b' }}>
                    <Scissors size={24} />
                </div>
                <div className={styles.statInfo}>
                    <span className={styles.statLabel}>Cortes Realizados</span>
                    <span className={styles.statValue}>8</span>
                </div>
            </div>
        </div>

        <div className={styles.sectionGrid}>
            <div className={styles.profileCard}>
                <h3 className={styles.sectionTitle}>Meu Perfil</h3>
                <div className={styles.profileInfo}>
                    <div className={styles.infoRow}>
                        <span className={styles.infoLabel}>Nome:</span>
                        <span className={styles.infoValue}>testes1241</span>
                    </div>
                    <div className={styles.infoRow}>
                        <span className={styles.infoLabel}>Email:</span>
                        <span className={styles.infoValue}>bbrunom12345@gmail.com</span>
                    </div>
                    <div className={styles.infoRow}>
                        <span className={styles.infoLabel}>Membro desde:</span>
                        <span className={styles.infoValue}>Janeiro 2024</span>
                    </div>
                </div>
            </div>

            <div className={styles.activityCard}>
                <h3 className={styles.sectionTitle}>Atividade Recente</h3>
                <div className={styles.emptyState}>
                    <Clock size={48} className={styles.emptyIcon} />
                    <p>Nenhuma atividade recente para mostrar.</p>
                </div>
            </div>
        </div>
    </div>
));

const AppointmentsView: React.FC<{ onNewBooking: () => void }> = React.memo(({ onNewBooking }) => (
    <div className={styles.appointments}>
        <div className={styles.viewHeader}>
            <h2 className={styles.viewTitle}>Meus Agendamentos</h2>
            <button className={styles.actionBtn} onClick={onNewBooking}>Novo Agendamento</button>
        </div>
        <div className={styles.cardFull}>
            <div className={styles.emptyState}>
                <Calendar size={64} className={styles.emptyIcon} />
                <h3>Você ainda não possui agendamentos.</h3>
                <p>Que tal marcar um corte agora mesmo?</p>
            </div>
        </div>
    </div>
));

const ProfileView: React.FC = React.memo(() => (
    <div className={styles.profile}>
        <div className={styles.profileFormContainer}>
            <div className={styles.avatarSection}>
                <div className={styles.avatarLarge}>
                    <img src="https://picsum.photos/seed/user/200/200" alt="Avatar" referrerPolicy="no-referrer" />
                    <button className={styles.editAvatarBtn}>
                        <Scissors size={16} />
                    </button>
                </div>
            </div>

            <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
                <div className={styles.formGroup}>
                    <label>Nome Completo</label>
                    <input type="text" defaultValue="testes1241" placeholder="Seu nome" />
                </div>
                <div className={styles.formGroup}>
                    <label>Telefone</label>
                    <input type="text" defaultValue="23442142353" placeholder="Seu telefone" />
                </div>
                <div className={styles.formGroup}>
                    <label>Endereço</label>
                    <input type="text" placeholder="Seu endereço" />
                </div>

                <div className={styles.divider}>
                    <span>Alterar Senha</span>
                </div>

                <div className={styles.formGroup}>
                    <label>Nova Senha</label>
                    <input type="password" placeholder="••••••••" />
                </div>
                <div className={styles.formGroup}>
                    <label>Confirmar Nova Senha</label>
                    <input type="password" placeholder="••••••••" />
                </div>

                <div className={styles.formActions}>
                    <button type="button" className={styles.secondaryActionBtn}>Alterar Senha</button>
                    <button type="submit" className={styles.primaryActionBtn}>Salvar Alterações</button>
                </div>
            </form>
        </div>
    </div>
));

const HistoryView: React.FC = React.memo(() => {
    const mockHistory = useMemo(() => [
        { id: 1, service: 'Corte Degradê', professional: 'Mestre Japa', date: '15/02/2024', price: 'R$ 65,00', status: 'Concluído' },
        { id: 2, service: 'Barba Completa', professional: 'Vini Barber', date: '02/02/2024', price: 'R$ 45,00', status: 'Concluído' },
        { id: 3, service: 'Corte + Barba', professional: 'Mestre Japa', date: '20/01/2024', price: 'R$ 100,00', status: 'Concluído' },
        { id: 4, service: 'Corte Social', professional: 'Barba Negra', date: '05/01/2024', price: 'R$ 55,00', status: 'Concluído' },
    ], []);

    return (
        <div className={styles.history}>
            <h2 className={styles.viewTitle}>Histórico de Cortes</h2>
            <div className={styles.historyList}>
                {mockHistory.map((item) => (
                    <div key={item.id} className={styles.historyItem}>
                        <div className={styles.historyInfo}>
                            <div className={styles.historyMain}>
                                <span className={styles.historyService}>{item.service}</span>
                                <span className={styles.historyDate}>{item.date}</span>
                            </div>
                            <div className={styles.historySub}>
                                <span>Profissional: {item.professional}</span>
                                <span>Valor: {item.price}</span>
                            </div>
                        </div>
                        <div className={styles.historyStatus}>
                            <CheckCircle size={16} />
                            <span>{item.status}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
});

export default Dashboard;
