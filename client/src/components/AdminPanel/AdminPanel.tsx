import React, { useState, useMemo, useCallback } from 'react';
import styles from './AdminPanel.module.css';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import {
    LayoutDashboard,
    Calendar,
    Users,
    Scissors,
    DollarSign,
    UserCog,
    Settings,
    Bell,
    User,
    Sun,
    Moon,
    LogOut,
    Menu,
    X,
    Search,
    Plus,
    Phone,
    Mail,
    CheckCircle,
    TrendingUp,
    TrendingDown,
    Clock,
    Edit,
    Trash2,
    ChevronLeft,
    ChevronRight,
    FileText,
    Download,
    Filter
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type AdminView =
    | 'dashboard'
    | 'appointments'
    | 'customers'
    | 'services'
    | 'financial'
    | 'reports'
    | 'employees'
    | 'users'
    | 'settings';

interface AdminPanelProps {
    onLogout: () => void;
    theme: 'dark' | 'light';
    onToggleTheme: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ onLogout, theme, onToggleTheme }) => {
    const [activeView, setActiveView] = useState<AdminView>('dashboard');
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    // Modal States
    const [isClientModalOpen, setIsClientModalOpen] = useState(false);
    const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);
    const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState(false);
    const [isEmployeeModalOpen, setIsEmployeeModalOpen] = useState(false);
    const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);

    // Editing States
    const [editingClient, setEditingClient] = useState<any>(null);
    const [editingService, setEditingService] = useState<any>(null);
    const [editingEmployee, setEditingEmployee] = useState<any>(null);
    const [selectedEmployeeForSchedule, setSelectedEmployeeForSchedule] = useState<any>(null);

    const menuItems = useMemo(() => [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'appointments', label: 'Agendamentos', icon: Calendar },
        { id: 'customers', label: 'Clientes', icon: Users },
        { id: 'services', label: 'Serviços', icon: Scissors },
        { id: 'financial', label: 'Financeiro', icon: DollarSign },
        { id: 'reports', label: 'Relatórios', icon: FileText },
        { id: 'employees', label: 'Funcionários', icon: UserCog },
        { id: 'users', label: 'Usuários', icon: Users },
        { id: 'settings', label: 'Configurações', icon: Settings },
    ], []);

    const toggleSidebar = useCallback(() => setIsSidebarOpen(prev => !prev), []);

    const renderView = () => {
        switch (activeView) {
            case 'dashboard': return <DashboardView />;
            case 'appointments': return <AppointmentsView onNewAppointment={() => setIsAppointmentModalOpen(true)} />;
            case 'customers': return <CustomersView
                onNewClient={() => { setEditingClient(null); setIsClientModalOpen(true); }}
                onEditClient={(client) => { setEditingClient(client); setIsClientModalOpen(true); }}
            />;
            case 'services': return <ServicesView
                onNewService={() => { setEditingService(null); setIsServiceModalOpen(true); }}
                onEditService={(service) => { setEditingService(service); setIsServiceModalOpen(true); }}
            />;
            case 'financial': return <FinancialView />;
            case 'reports': return <ReportsView />;
            case 'employees': return <EmployeesView
                onEditEmployee={(emp) => { setEditingEmployee(emp); setIsEmployeeModalOpen(true); }}
                onOpenSchedule={(emp) => { setSelectedEmployeeForSchedule(emp); setIsScheduleModalOpen(true); }}
            />;
            case 'users': return <UsersView />;
            case 'settings': return <SettingsView />;
            default: return <div className={styles.placeholder}>Em desenvolvimento: {activeView}</div>;
        }
    };

    const renderModals = () => {
        return (
            <>
                <AnimatePresence>
                    {isClientModalOpen && (
                        <ClientModal
                            client={editingClient}
                            onClose={() => setIsClientModalOpen(false)}
                        />
                    )}
                    {isServiceModalOpen && (
                        <ServiceModal
                            service={editingService}
                            onClose={() => setIsServiceModalOpen(false)}
                        />
                    )}
                    {isAppointmentModalOpen && (
                        <AppointmentModal
                            onClose={() => setIsAppointmentModalOpen(false)}
                        />
                    )}
                    {isEmployeeModalOpen && (
                        <EmployeeModal
                            employee={editingEmployee}
                            onClose={() => setIsEmployeeModalOpen(false)}
                        />
                    )}
                    {isScheduleModalOpen && (
                        <ScheduleModal
                            employee={selectedEmployeeForSchedule}
                            onClose={() => setIsScheduleModalOpen(false)}
                        />
                    )}
                </AnimatePresence>
            </>
        );
    };

    return (
        <div className={styles.adminContainer}>
            {/* Sidebar */}
            <aside className={`${styles.sidebar} ${isSidebarOpen ? styles.sidebarOpen : styles.sidebarClosed}`}>
                <div className={styles.sidebarHeader}>
                    <div className={styles.logo} onClick={onLogout} style={{ cursor: 'pointer' }}>
                        <Scissors className={styles.logoIcon} />
                        {isSidebarOpen && <span className={styles.logoText}>Barbearia</span>}
                    </div>
                    <button className={styles.sidebarToggle} onClick={toggleSidebar}>
                        {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>

                <nav className={styles.nav}>
                    {menuItems.map((item) => (
                        <button
                            key={item.id}
                            className={`${styles.navItem} ${activeView === item.id ? styles.navItemActive : ''}`}
                            onClick={() => setActiveView(item.id as AdminView)}
                            title={item.label}
                        >
                            <item.icon size={20} />
                            {isSidebarOpen && <span>{item.label}</span>}
                        </button>
                    ))}
                </nav>

                <div className={styles.sidebarFooter}>
                    <button className={styles.logoutBtn} onClick={onLogout}>
                        <LogOut size={20} />
                        {isSidebarOpen && <span>Sair</span>}
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className={styles.main}>
                <header className={styles.header}>
                    <div className={styles.breadcrumb}>
                        <h1 className={styles.viewTitle}>{menuItems.find(i => i.id === activeView)?.label}</h1>
                    </div>
                    <div className={styles.headerActions}>
                        <button className={styles.iconBtn} onClick={onToggleTheme} title="Alternar Tema">
                            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                        </button>
                        <button className={styles.iconBtn} aria-label="Notificações">
                            <Bell size={20} />
                        </button>
                        <button className={styles.logoutHeaderBtn} onClick={onLogout} title="Sair">
                            <LogOut size={20} />
                        </button>
                        <div className={styles.userProfile}>
                            <User size={20} />
                            <span>Bruno</span>
                        </div>
                    </div>
                </header>

                <div className={styles.content}>
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeView}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                            className={styles.viewWrapper}
                        >
                            {renderView()}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </main>
            {renderModals()}
        </div>
    );
};

// --- Sub-Views ---

const DashboardView = React.memo(() => (
    <div className={styles.dashboardGrid}>
        <div className={styles.statsRow}>
            <StatCard label="Agendamentos Hoje" value="0" icon={<Calendar />} color="#ef4444" />
            <StatCard label="Total de Clientes" value="19" icon={<Users />} color="#ef4444" />
            <StatCard label="Confirmados" value="0" icon={<CheckCircle />} color="#ef4444" />
            <StatCard label="Faturamento do Mês" value="R$ 0,00" icon={<DollarSign />} color="#ef4444" />
        </div>

        <div className={styles.dashboardMain}>
            <div className={styles.card}>
                <div className={styles.cardHeader}>
                    <Clock size={18} />
                    <h3>Próximos Agendamentos</h3>
                </div>
                <div className={styles.cardContent}>
                    <div className={styles.appointmentItem}>
                        <div className={styles.aptInfo}>
                            <span className={styles.aptName}>Bruno</span>
                            <span className={styles.aptService}>Barba Completa</span>
                            <span className={styles.aptTime}>2026-03-18 às 14:00:00 — Bruno</span>
                            <span className={styles.aptBadge}>Agendado</span>
                        </div>
                        <button className={styles.aptPhoneBtn}><Phone size={16} /></button>
                    </div>
                </div>
            </div>

            <div className={styles.card}>
                <div className={styles.cardHeader}>
                    <TrendingUp size={18} />
                    <h3>Resumo do Dia</h3>
                </div>
                <div className={styles.cardContent}>
                    <div className={styles.summaryItem} style={{ borderLeft: '4px solid #3b82f6' }}>
                        <span>Agendamentos Hoje</span>
                        <span className={styles.summaryValue} style={{ color: '#3b82f6' }}>0</span>
                    </div>
                    <div className={styles.summaryItem} style={{ borderLeft: '4px solid #10b981' }}>
                        <span>Confirmados</span>
                        <span className={styles.summaryValue} style={{ color: '#10b981' }}>0</span>
                    </div>
                    <div className={styles.summaryItem} style={{ borderLeft: '4px solid #8b5cf6' }}>
                        <span>Clientes</span>
                        <span className={styles.summaryValue} style={{ color: '#8b5cf6' }}>19</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
));

const AppointmentsView = React.memo(({ onNewAppointment }: { onNewAppointment: () => void }) => (
    <div className={styles.appointmentsView}>
        <div className={styles.viewHeaderActions}>
            <div className={styles.searchBox}>
                <Search size={18} />
                <input type="text" placeholder="Buscar agendamentos..." />
            </div>
            <button className={styles.primaryBtn} onClick={onNewAppointment}>
                <Plus size={18} /> Novo Agendamento
            </button>
        </div>
        <div className={styles.filtersBar}>
            <div className={styles.filterGroup}>
                <label>Período</label>
                <select><option>Próximos</option></select>
            </div>
            <div className={styles.filterGroup}>
                <label>Status</label>
                <select><option>Todos</option></select>
            </div>
            <div className={styles.filterGroup}>
                <label>Profissional</label>
                <select><option>Todos</option></select>
            </div>
            <div className={styles.filterGroup}>
                <label>Ordenar por</label>
                <select><option>Data</option></select>
            </div>
            <div className={styles.resultsCount}>1 resultado(s)</div>
        </div>

        <div className={styles.aptList}>
            <div className={styles.aptCard}>
                <div className={styles.aptTimeSection}>
                    <Clock size={20} className={styles.aptIcon} />
                    <div>
                        <div className={styles.aptHour}>14:00:00</div>
                        <div className={styles.aptDate}>18/03/2026</div>
                    </div>
                </div>
                <div className={styles.aptClientSection}>
                    <span className={styles.aptLabel}>Cliente</span>
                    <div className={styles.aptValue}>Bruno</div>
                    <div className={styles.aptSubValue}>44984532595</div>
                </div>
                <div className={styles.aptServiceSection}>
                    <span className={styles.aptLabel}>Serviço</span>
                    <div className={styles.aptValue}>Barba Completa</div>
                    <div className={styles.aptPrice}>R$ 35,00</div>
                </div>
                <div className={styles.aptProSection}>
                    <span className={styles.aptLabel}>Profissional</span>
                    <div className={styles.aptValue}>Bruno</div>
                </div>
                <div className={styles.aptActionsSection}>
                    <span className={styles.aptStatusBadge}>Agendado</span>
                    <div className={styles.aptActions}>
                        <button className={styles.confirmBtn}>Confirmar</button>
                        <button className={styles.cancelBtn}>Cancelar</button>
                    </div>
                </div>
            </div>
        </div>

        <div className={styles.pagination}>
            <button disabled><ChevronLeft size={18} /> Anterior</button>
            <span>Página 1</span>
            <button disabled>Próxima <ChevronRight size={18} /></button>
        </div>
    </div>
));

const CustomersView = React.memo(({ onNewClient, onEditClient }: { onNewClient: () => void, onEditClient: (client: any) => void }) => (
    <div className={styles.customersView}>
        <div className={styles.viewHeaderActions}>
            <div className={styles.searchBox}>
                <Search size={18} />
                <input type="text" placeholder="Buscar por nome ou telefone..." />
            </div>
            <button className={styles.primaryBtn} onClick={onNewClient}><Plus size={18} /> Novo Cliente</button>
        </div>

        <div className={styles.tableContainer}>
            <table className={styles.table}>
                <thead>
                    <tr>
                        <th>Cliente</th>
                        <th>Telefone</th>
                        <th>Email</th>
                        <th>Serviços Realizados</th>
                        <th>Ações</th>
                    </tr>
                </thead>
                <tbody>
                    {[
                        { name: 'bruno', phone: '99999999999', email: 'bruno1@gmail.com.br', services: 0, birthday: '' },
                        { name: 'Bruno Botcom', phone: '44988887221', email: 'bruno.botcom@gmail.com', services: 1, birthday: '' },
                        { name: 'Bruno Monteiro', phone: '', email: 'brunomonteiro28384@gmail.com', services: 0, birthday: '' },
                        { name: 'BRUNO MONTEIRO ALVES', phone: '44984532595', email: 'bbrunom1234557@gmail.com', services: 0, birthday: '' },
                    ].map((client, i) => (
                        <tr key={i}>
                            <td>
                                <div className={styles.clientCell}>
                                    <div className={styles.avatar}><User size={16} /></div>
                                    <span>{client.name}</span>
                                </div>
                            </td>
                            <td><div className={styles.iconText}><Phone size={14} /> {client.phone}</div></td>
                            <td>{client.email}</td>
                            <td><span className={styles.servicesBadge}><Scissors size={12} /> {client.services}</span></td>
                            <td>
                                <div className={styles.tableActions}>
                                    <button className={styles.editBtn} onClick={() => onEditClient(client)}><Edit size={16} /></button>
                                    <button className={styles.deleteBtn}><Trash2 size={16} /></button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
));

const ServicesView = React.memo(({ onNewService, onEditService }: { onNewService: () => void, onEditService: (service: any) => void }) => {
    const [services, setServices] = useState([
        { name: 'Barba Completa', desc: 'Modelagem e hidratacao da barba', time: '25', price: '35,00', img: 'https://picsum.photos/seed/beard/400/300', active: true },
        { name: 'Corte + Barba', desc: 'Combo completo com desconto especial', time: '50', price: '70,00', img: 'https://picsum.photos/seed/hairbeard/400/300', active: true },
        { name: 'Corte de Cabelo(Social)', desc: 'Corte moderno com acabamento perfeito', time: '30', price: '45,00', img: 'https://picsum.photos/seed/haircut/400/300', active: true },
        { name: 'Corte Infantil', desc: 'corte para crianças de até 10 anos', time: '40', price: '50,00', img: 'https://picsum.photos/seed/kidcut/400/300', active: true },
    ]);

    const toggleActive = (index: number) => {
        setServices(prev => prev.map((s, i) => i === index ? { ...s, active: !s.active } : s));
    };

    return (
        <div className={styles.servicesView}>
            <div className={styles.viewHeaderActions}>
                <div className={styles.searchBox}>
                    <Search size={18} />
                    <input type="text" placeholder="Buscar serviços..." />
                </div>
                <button className={styles.primaryBtn} onClick={onNewService}><Plus size={18} /> Novo Serviço</button>
            </div>

            <div className={styles.servicesGrid}>
                {services.map((service, i) => (
                    <div key={i} className={styles.serviceCard}>
                        <img src={service.img} alt={service.name} className={styles.serviceImg} referrerPolicy="no-referrer" />
                        <div className={styles.serviceInfo}>
                            <h4 className={styles.serviceName}>{service.name}</h4>
                            <p className={styles.serviceDesc}>{service.desc}</p>
                            <div className={styles.serviceMeta}>
                                <span><Clock size={14} /> {service.time} min</span>
                                <span className={styles.servicePrice}>R$ {service.price}</span>
                            </div>
                            <div className={styles.serviceActions}>
                                <button
                                    className={service.active ? styles.deactivateBtn : styles.activateBtn}
                                    onClick={() => toggleActive(i)}
                                >
                                    {service.active ? 'Desativar' : 'Ativar'}
                                </button>
                                <button className={styles.iconBtn} onClick={() => onEditService(service)}><Edit size={16} /></button>
                                <button className={styles.iconBtn}><Trash2 size={16} /></button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
});

const FinancialView = React.memo(() => (
    <div className={styles.financialView}>
        <div className={styles.viewHeaderActions}>
            <select className={styles.periodSelect}><option>Este Mês</option></select>
        </div>

        <div className={styles.statsRow}>
            <div className={styles.finCard}>
                <div className={styles.finLabel}>Entradas</div>
                <div className={styles.finValue} style={{ color: '#10b981' }}>R$ 4580,00</div>
                <div className={styles.finIcon} style={{ background: '#d1fae5', color: '#10b981' }}><TrendingUp size={20} /></div>
            </div>
            <div className={styles.finCard}>
                <div className={styles.finLabel}>Saídas</div>
                <div className={styles.finValue} style={{ color: '#ef4444' }}>R$ 1250,00</div>
                <div className={styles.finIcon} style={{ background: '#fee2e2', color: '#ef4444' }}><TrendingDown size={20} /></div>
            </div>
            <div className={styles.finCard}>
                <div className={styles.finLabel}>Saldo</div>
                <div className={styles.finValue} style={{ color: '#3b82f6' }}>R$ 3330,00</div>
                <div className={styles.finIcon} style={{ background: '#dbeafe', color: '#3b82f6' }}><DollarSign size={20} /></div>
            </div>
        </div>

        <div className={styles.transactionsCard}>
            <h3 className={styles.cardTitle}>Últimas Transações</h3>
            <div className={styles.transactionList}>
                {[
                    { type: 'in', title: 'Corte - Joao Silva', date: '05/12/2024', value: '+ R$ 45,00' },
                    { type: 'in', title: 'Barba - Pedro Santos', date: '05/12/2024', value: '+ R$ 35,00' },
                    { type: 'out', title: 'Compra de produtos', date: '04/12/2024', value: '- R$ 250,00' },
                    { type: 'in', title: 'Corte + Barba - Carlos Lima', date: '04/12/2024', value: '+ R$ 70,00' },
                    { type: 'out', title: 'Conta de luz', date: '03/12/2024', value: '- R$ 180,00' },
                ].map((t, i) => (
                    <div key={i} className={styles.transactionItem}>
                        <div className={`${styles.tIcon} ${t.type === 'in' ? styles.tIn : styles.tOut}`}>
                            {t.type === 'in' ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                        </div>
                        <div className={styles.tInfo}>
                            <span className={styles.tTitle}>{t.title}</span>
                            <span className={styles.tDate}>{t.date}</span>
                        </div>
                        <div className={`${styles.tValue} ${t.type === 'in' ? styles.vIn : styles.vOut}`}>{t.value}</div>
                    </div>
                ))}
            </div>
        </div>
    </div>
));

const EmployeesView = React.memo(({ onEditEmployee, onOpenSchedule }: { onEditEmployee: (emp: any) => void, onOpenSchedule: (emp: any) => void }) => (
    <div className={styles.employeesView}>
        <h3 className={styles.sectionTitle}><UserCog size={20} /> Funcionários & Horários</h3>
        <div className={styles.cardFull}>
            <div className={styles.cardHeader}>
                <Calendar size={18} />
                <h3>Funcionários cadastrados</h3>
            </div>
            <table className={styles.table}>
                <thead>
                    <tr>
                        <th>Foto</th>
                        <th>Nome</th>
                        <th>Email</th>
                        <th>Resumo de horários</th>
                        <th>Ações</th>
                    </tr>
                </thead>
                <tbody>
                    {[
                        { name: 'Usuário', email: 'testw@testw.com', summary: '1 horários em 1 dia(s)', photo: null },
                        { name: 'Funcionário Teste 1', email: 'funcionario1@teste.com.br', summary: '108 horários em 7 dia(s)', photo: null },
                        { name: 'Bruno', email: 'bbrunom12345@gmail.com', summary: '108 horários em 7 dia(s)', photo: null },
                    ].map((emp, i) => (
                        <tr key={i}>
                            <td>
                                {emp.photo ? (
                                    <img src={emp.photo} alt={emp.name} className={styles.avatarSmallImg} referrerPolicy="no-referrer" />
                                ) : (
                                    <div className={styles.avatarSmall}>Sem foto</div>
                                )}
                            </td>
                            <td>{emp.name}</td>
                            <td>{emp.email}</td>
                            <td>{emp.summary}</td>
                            <td>
                                <div className={styles.tableActions}>
                                    <button className={styles.horariosBtn} onClick={() => onOpenSchedule(emp)}><Clock size={14} /> Horários</button>
                                    <button className={styles.editBtnSmall} onClick={() => onEditEmployee(emp)}><Edit size={14} /> Editar</button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
));

const UsersView = React.memo(() => {
    const [selectedRole, setSelectedRole] = useState<'admin' | 'employee' | 'client' | null>(null);

    return (
        <div className={styles.usersView}>
            <div className={styles.card}>
                <div className={styles.cardHeader}>
                    <UserCog size={18} />
                    <h3>Gerenciar Usuários e Funcionários</h3>
                </div>
                <p className={styles.cardDesc}>
                    Os usuários são criados pela tela de login/cadastro. Aqui você define quem é <strong>Administrador</strong> e quem é <strong>Funcionário</strong> (aparece na agenda para agendamento).
                </p>
            </div>

            <div className={styles.card}>
                <div className={styles.cardHeader}>
                    <Plus size={18} />
                    <h3>Definir tipo de usuário</h3>
                </div>
                <div className={styles.formGroup}>
                    <label>Selecione o usuário</label>
                    <select className={styles.select}><option>Selecione...</option></select>
                </div>
                <div className={styles.roleGrid}>
                    <div
                        className={`${styles.roleCard} ${selectedRole === 'admin' ? styles.roleCardAdmin : ''}`}
                        onClick={() => setSelectedRole('admin')}
                    >
                        <div className={styles.roleHeader}>
                            <CheckCircle size={18} />
                            <h4>Administrador</h4>
                        </div>
                        <p>Acesso completo ao painel, pode gerenciar configurações, serviços e usuários.</p>
                    </div>
                    <div
                        className={`${styles.roleCard} ${selectedRole === 'employee' ? styles.roleCardEmployee : ''}`}
                        onClick={() => setSelectedRole('employee')}
                    >
                        <div className={styles.roleHeader}>
                            <UserCog size={18} />
                            <h4>Funcionário</h4>
                        </div>
                        <p>Aparece como profissional na tela de agendamento e pode usar o painel conforme permissões configuradas.</p>
                    </div>
                    <div
                        className={`${styles.roleCard} ${selectedRole === 'client' ? styles.roleCardClient : ''}`}
                        onClick={() => setSelectedRole('client')}
                    >
                        <div className={styles.roleHeader}>
                            <User size={18} />
                            <h4>Cliente</h4>
                        </div>
                        <p>Usuário padrão que realiza agendamentos e visualiza seu próprio histórico.</p>
                    </div>
                </div>
                <button className={styles.saveBtn}>Salvar permissões</button>
            </div>

            <div className={styles.card}>
                <div className={styles.cardHeader}>
                    <CheckCircle size={18} />
                    <h3>Usuários cadastrados</h3>
                </div>
                <div className={styles.userList}>
                    {[
                        { name: 'testes1241', email: 'bbrunom12345@gmail.com', level: 'Cliente', date: '08/03/2026, 05:01' },
                        { name: 'brunobet2', email: 'brbupsvdjv@gmail.com', level: 'Cliente', date: '23/02/2026, 19:55' },
                    ].map((u, i) => (
                        <div key={i} className={styles.userItem}>
                            <div className={styles.userInfo}>
                                <span className={styles.userName}>{u.name}</span>
                                <span className={styles.userEmail}>{u.email}</span>
                                <span className={styles.userMeta}>Nível: <strong>{u.level}</strong> • Criado em {u.date}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
});

const ReportsView = React.memo(() => {
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [professional, setProfessional] = useState('all');
    const [service, setService] = useState('all');
    const [customer, setCustomer] = useState('');

    const reportData = [
        { date: '08/03/2026', customer: 'João Silva', professional: 'Carlos', service: 'Corte Degradê', value: 'R$ 45,00', payment: 'Pix', status: 'Concluído' },
        { date: '08/03/2026', customer: 'Maria Oliveira', professional: 'Ana', service: 'Barba', value: 'R$ 30,00', payment: 'Cartão', status: 'Concluído' },
        { date: '07/03/2026', customer: 'Pedro Santos', professional: 'Carlos', service: 'Corte + Barba', value: 'R$ 70,00', payment: 'Dinheiro', status: 'Concluído' },
        { date: '07/03/2026', customer: 'Lucas Lima', professional: 'Ana', service: 'Corte Infantil', value: 'R$ 35,00', payment: 'Pix', status: 'Cancelado' },
        { date: '06/03/2026', customer: 'Ricardo Souza', professional: 'Carlos', service: 'Corte Degradê', value: 'R$ 45,00', payment: 'Cartão', status: 'Concluído' },
    ];

    const handleDownloadPDF = () => {
        const doc = new jsPDF();
        doc.text('Relatório de Atendimentos - Barbearia', 14, 15);
        doc.setFontSize(10);
        doc.text(`Período: ${startDate || 'S/D'} até ${endDate || 'S/D'}`, 14, 22);

        const tableColumn = ["Data", "Cliente", "Profissional", "Serviço", "Valor", "Pagamento", "Status"];
        const tableRows = reportData.map(item => [
            item.date,
            item.customer,
            item.professional,
            item.service,
            item.value,
            item.payment,
            item.status
        ]);

        autoTable(doc, {
            head: [tableColumn],
            body: tableRows,
            startY: 30,
            theme: 'grid',
            headStyles: { fillColor: [6, 182, 212] }
        });

        doc.save('relatorio-barbearia.pdf');
    };

    return (
        <div className={styles.reportsView}>
            <div className={styles.viewHeader}>
                <p className={styles.viewDescription}>Visualize dados detalhados e exporte relatórios do sistema.</p>
            </div>

            <div className={styles.filtersBar}>
                <div className={styles.filterGroup}>
                    <label>Data Inicial</label>
                    <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
                </div>
                <div className={styles.filterGroup}>
                    <label>Data Final</label>
                    <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
                </div>
                <div className={styles.filterGroup}>
                    <label>Profissional</label>
                    <select value={professional} onChange={(e) => setProfessional(e.target.value)}>
                        <option value="all">Todos</option>
                        <option value="carlos">Carlos</option>
                        <option value="ana">Ana</option>
                    </select>
                </div>
                <div className={styles.filterGroup}>
                    <label>Serviço</label>
                    <select value={service} onChange={(e) => setService(e.target.value)}>
                        <option value="all">Todos</option>
                        <option value="corte">Corte Degradê</option>
                        <option value="barba">Barba</option>
                    </select>
                </div>
                <div className={styles.filterGroup}>
                    <label>Cliente</label>
                    <input type="text" placeholder="Nome do cliente" value={customer} onChange={(e) => setCustomer(e.target.value)} />
                </div>
                <button className={styles.primaryBtn}>
                    <Filter size={18} /> Aplicar Filtros
                </button>
            </div>

            <div className={styles.statsRow}>
                <StatCard label="Total Faturado" value="R$ 1.250,00" icon={<DollarSign size={24} />} color="var(--primary)" />
                <StatCard label="Atendimentos" value="42" icon={<Calendar size={24} />} color="#10b981" />
                <StatCard label="Clientes Atendidos" value="38" icon={<Users size={24} />} color="#3b82f6" />
                <StatCard label="Ticket Médio" value="R$ 29,76" icon={<TrendingUp size={24} />} color="#f59e0b" />
            </div>

            <div className={styles.tableCard}>
                <div className={styles.tableHeader}>
                    <h3 className={styles.cardTitle}>Resultados do Período</h3>
                    <button className={styles.downloadBtn} onClick={handleDownloadPDF}>
                        <Download size={18} /> Baixar relatório em PDF
                    </button>
                </div>
                <div className={styles.tableContainer}>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>Data</th>
                                <th>Cliente</th>
                                <th>Profissional</th>
                                <th>Serviço</th>
                                <th>Valor</th>
                                <th>Pagamento</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {reportData.map((item, index) => (
                                <tr key={index}>
                                    <td>{item.date}</td>
                                    <td>{item.customer}</td>
                                    <td>{item.professional}</td>
                                    <td>{item.service}</td>
                                    <td className={styles.aptPrice}>{item.value}</td>
                                    <td>{item.payment}</td>
                                    <td>
                                        <span className={styles.aptStatusBadge}>{item.status}</span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className={styles.pagination}>
                    <span>Mostrando 1-5 de 42 resultados</span>
                    <div className={styles.paginationBtns}>
                        <button disabled><ChevronLeft size={18} /></button>
                        <button><ChevronRight size={18} /></button>
                    </div>
                </div>
            </div>
        </div>
    );
});

const SettingsView = React.memo(() => (
    <div className={styles.settingsView}>
        <div className={styles.card}>
            <div className={styles.cardHeader}>
                <Settings size={18} />
                <h3>Informações da Empresa</h3>
            </div>
            <div className={styles.settingsForm}>
                <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                        <label>Nome da Empresa</label>
                        <input type="text" defaultValue="Barbearia" />
                    </div>
                </div>
                <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                        <label><Mail size={14} /> Email</label>
                        <input type="email" defaultValue="contato@barbearia.com" />
                    </div>
                    <div className={styles.formGroup}>
                        <label><Users size={14} /> Instagram</label>
                        <input type="text" placeholder="@usuario" />
                    </div>
                </div>
                <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                        <label><Phone size={14} /> WhatsApp</label>
                        <input type="text" defaultValue="554484532595" />
                    </div>
                    <div className={styles.formGroup}>
                        <label>Telefone Fixo</label>
                        <input type="text" />
                    </div>
                </div>
                <div className={styles.formGroup}>
                    <label>Endereço</label>
                    <input type="text" />
                </div>
            </div>
        </div>

        <div className={styles.card}>
            <div className={styles.cardHeader}>
                <LayoutDashboard size={18} />
                <h3>Imagens do Site</h3>
            </div>
            <div className={styles.imageSettings}>
                <div className={styles.imgGroup}>
                    <label><Calendar size={14} /> Banner Principal</label>
                    <div className={styles.fileInput}>
                        <input type="file" />
                    </div>
                    <img src="https://picsum.photos/seed/barber/800/400" alt="Banner" className={styles.previewImg} referrerPolicy="no-referrer" />
                    <button className={styles.removeBtn}>Remover e voltar ao padrão</button>
                </div>
            </div>
        </div>
    </div>
));

// --- Helper Components ---

// --- Helper Components ---

const ClientModal = ({ client, onClose }: { client?: any, onClose: () => void }) => (
    <div className={styles.modalOverlay} onClick={onClose}>
        <motion.div
            className={styles.modalContent}
            onClick={e => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
        >
            <div className={styles.modalHeader}>
                <h3>{client ? 'Editar Cliente' : 'Novo Cliente'}</h3>
                <button onClick={onClose} className={styles.closeModalBtn}><X size={20} /></button>
            </div>
            <div className={styles.modalBody}>
                <div className={styles.formGroup}>
                    <label>Nome</label>
                    <input type="text" defaultValue={client?.name || ''} placeholder="Nome do cliente" />
                </div>
                <div className={styles.formGroup}>
                    <label>Telefone</label>
                    <input type="text" defaultValue={client?.phone || ''} placeholder="99999999999" />
                </div>
                <div className={styles.formGroup}>
                    <label>Email (opcional)</label>
                    <input type="email" defaultValue={client?.email || ''} placeholder="email@exemplo.com" />
                </div>
                <div className={styles.formGroup}>
                    <label>Data de Nascimento (opcional)</label>
                    <input type="date" defaultValue={client?.birthday || ''} />
                </div>
            </div>
            <div className={styles.modalFooter}>
                <button className={styles.cancelBtnModal} onClick={onClose}>Cancelar</button>
                <button className={styles.saveBtnModal} onClick={onClose}>Salvar</button>
            </div>
        </motion.div>
    </div>
);

const ServiceModal = ({ service, onClose }: { service?: any, onClose: () => void }) => (
    <div className={styles.modalOverlay} onClick={onClose}>
        <motion.div
            className={styles.modalContent}
            onClick={e => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
        >
            <div className={styles.modalHeader}>
                <h3>{service ? 'Editar Serviço' : 'Novo Serviço'}</h3>
                <button onClick={onClose} className={styles.closeModalBtn}><X size={20} /></button>
            </div>
            <div className={styles.modalBody}>
                <div className={styles.formGroup}>
                    <label>Nome</label>
                    <input type="text" defaultValue={service?.name || ''} />
                </div>
                <div className={styles.formGroup}>
                    <label>Descrição</label>
                    <textarea defaultValue={service?.desc || ''} rows={3} />
                </div>
                <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                        <label>Preço (R$)</label>
                        <input type="text" defaultValue={service?.price || ''} />
                    </div>
                    <div className={styles.formGroup}>
                        <label>Duração (min)</label>
                        <input type="number" defaultValue={service?.time || '30'} />
                    </div>
                </div>
                <div className={styles.formGroup}>
                    <label>Imagem do Serviço</label>
                    <div className={styles.fileInput}>
                        <input type="file" />
                    </div>
                    {service?.img && <img src={service.img} alt="Preview" className={styles.servicePreviewImg} referrerPolicy="no-referrer" />}
                </div>
                <label className={styles.checkboxGroup}>
                    <input type="checkbox" defaultChecked={service ? service.active : true} />
                    <span>Serviço ativo</span>
                </label>
            </div>
            <div className={styles.modalFooter}>
                <button className={`${styles.cancelBtnModal} ${styles.blueBtn}`} onClick={onClose}>Cancelar</button>
                <button className={styles.saveBtnModal} onClick={onClose}>Salvar</button>
            </div>
        </motion.div>
    </div>
);

const AppointmentModal = ({ onClose }: { onClose: () => void }) => (
    <div className={styles.modalOverlay} onClick={onClose}>
        <motion.div
            className={styles.modalContent}
            onClick={e => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
        >
            <div className={styles.modalHeader}>
                <h3>Novo Agendamento</h3>
                <button onClick={onClose} className={styles.closeModalBtn}><X size={20} /></button>
            </div>
            <div className={styles.modalBody}>
                <div className={styles.formGroup}>
                    <label>Cliente</label>
                    <select><option>Selecione um cliente...</option></select>
                </div>
                <div className={styles.formGroup}>
                    <label>Serviço</label>
                    <select><option>Selecione um serviço...</option></select>
                </div>
                <div className={styles.formGroup}>
                    <label>Profissional</label>
                    <select><option>Selecione um profissional...</option></select>
                </div>
                <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                        <label>Data</label>
                        <input type="date" />
                    </div>
                    <div className={styles.formGroup}>
                        <label>Horário</label>
                        <input type="time" />
                    </div>
                </div>
            </div>
            <div className={styles.modalFooter}>
                <button className={styles.cancelBtnModal} onClick={onClose}>Cancelar</button>
                <button className={styles.saveBtnModal} onClick={onClose}>Agendar</button>
            </div>
        </motion.div>
    </div>
);

const EmployeeModal = ({ employee, onClose }: { employee?: any, onClose: () => void }) => (
    <div className={styles.modalOverlay} onClick={onClose}>
        <motion.div
            className={styles.modalContent}
            onClick={e => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
        >
            <div className={styles.modalHeader}>
                <h3>Editar funcionário: {employee?.name}</h3>
                <button onClick={onClose} className={styles.closeModalBtn}><X size={20} /></button>
            </div>
            <div className={styles.modalBody}>
                <div className={styles.avatarEdit}>
                    {employee?.photo ? <img src={employee.photo} alt="Avatar" referrerPolicy="no-referrer" /> : 'Sem foto'}
                </div>
                <div className={styles.formGroup}>
                    <label>Nome</label>
                    <input type="text" defaultValue={employee?.name || ''} />
                </div>
                <div className={styles.formGroup}>
                    <label>Email</label>
                    <input type="email" defaultValue={employee?.email || ''} />
                </div>
                <div className={styles.formGroup}>
                    <label>Foto (opcional)</label>
                    <button className={styles.chooseImgBtn}>Escolher imagem</button>
                </div>
            </div>
            <div className={styles.modalFooter}>
                <button className={styles.cancelBtnModal} onClick={onClose}>Cancelar</button>
                <button className={styles.saveBtnModal} onClick={onClose}>Salvar</button>
            </div>
        </motion.div>
    </div>
);

const ScheduleModal = ({ employee, onClose }: { employee: any, onClose: () => void }) => {
    const days = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'];
    const [activeDay, setActiveDay] = useState('Segunda');
    const [selectedSlots, setSelectedSlots] = useState<string[]>(['10:30']);

    const timeSlots = useMemo(() => {
        const slots = [];
        for (let h = 0; h < 24; h++) {
            const hour = h.toString().padStart(2, '0');
            slots.push(`${hour}:00`);
            slots.push(`${hour}:30`);
        }
        return slots;
    }, []);

    const toggleSlot = (slot: string) => {
        setSelectedSlots(prev => prev.includes(slot) ? prev.filter(s => s !== slot) : [...prev, slot]);
    };

    return (
        <div className={styles.modalOverlay} onClick={onClose}>
            <motion.div
                className={styles.modalContent}
                style={{ maxWidth: '800px' }}
                onClick={e => e.stopPropagation()}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
            >
                <div className={styles.modalHeader}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Clock size={24} />
                        <h3>Horários de Usuário</h3>
                    </div>
                    <button onClick={onClose} className={styles.closeModalBtn}>Fechar</button>
                </div>
                <div className={styles.modalBody}>
                    <div className={styles.dayTabs}>
                        {days.map(day => (
                            <button
                                key={day}
                                className={`${styles.dayTab} ${activeDay === day ? styles.dayTabActive : ''}`}
                                onClick={() => setActiveDay(day)}
                            >
                                {day}
                            </button>
                        ))}
                    </div>

                    <div className={styles.scheduleActions}>
                        <button className={styles.actionBtnSmall} style={{ backgroundColor: '#0f172a', color: 'white' }}>Marcar todos do dia</button>
                        <button className={styles.actionBtnSmall}>Limpar dia</button>

                        <div className={styles.copyGroup}>
                            <select className={styles.copySelect}>
                                <option>Copiar horários de...</option>
                                <option>Funcionário Teste 1</option>
                                <option>Funcionário teste 2</option>
                                <option>Bruno</option>
                            </select>
                            <button className={styles.copyBtn}><Download size={14} /> Copiar</button>
                        </div>
                    </div>

                    <div className={styles.scheduleGrid}>
                        {timeSlots.map(slot => (
                            <div
                                key={slot}
                                className={`${styles.timeSlot} ${selectedSlots.includes(slot) ? styles.timeSlotSelected : ''}`}
                                onClick={() => toggleSlot(slot)}
                            >
                                {slot}
                            </div>
                        ))}
                    </div>
                </div>
                <div className={styles.modalFooter}>
                    <button className={styles.cancelBtnModal} onClick={onClose}>Cancelar</button>
                    <button className={styles.saveBtnModal} onClick={onClose}>Salvar horários</button>
                </div>
            </motion.div>
        </div>
    );
};

const StatCard = React.memo(({ label, value, icon, color }: { label: string, value: string, icon: React.ReactNode, color: string }) => (
    <div className={styles.statCard}>
        <div className={styles.statInfo}>
            <span className={styles.statLabel}>{label}</span>
            <span className={styles.statValue}>{value}</span>
        </div>
        <div className={styles.statIcon} style={{ color }}>
            {icon}
        </div>
    </div>
));

export default AdminPanel;
