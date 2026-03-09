import React, { useState } from 'react';
import styles from './AuthModal.module.css';
import { X, Mail, Lock, User, Phone, Eye, EyeOff, Scissors } from 'lucide-react';
import { motion } from 'motion/react';

interface AuthModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
}

type AuthMode = 'login' | 'register' | 'complete-profile';

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onSuccess }) => {
    const [mode, setMode] = useState<AuthMode>('login');
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    if (!isOpen) return null;

    const handleGoogleLogin = () => {
        // Simulate Google Login and redirect to complete profile
        setMode('complete-profile');
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate success
        onSuccess();
        onClose();
    };

    const togglePassword = () => setShowPassword(!showPassword);

    return (
        <div className={styles.overlay} onClick={onClose}>
            <motion.div
                className={styles.modal}
                onClick={(e) => e.stopPropagation()}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
            >
                <button className={styles.closeBtn} onClick={onClose}>
                    <X size={24} />
                </button>

                <div className={styles.header}>
                    <div className={styles.logo}>
                        <Scissors className={styles.logoIcon} />
                        <span className={styles.logoText}>Barbearia</span>
                    </div>
                    <p className={styles.subtitle}>
                        {mode === 'login' && 'Acesse sua conta'}
                        {mode === 'register' && 'Crie sua conta'}
                        {mode === 'complete-profile' && 'Completar Cadastro'}
                    </p>
                    {mode === 'complete-profile' && (
                        <p className={styles.description}>Precisamos do seu nome e telefone para continuar.</p>
                    )}
                </div>

                {mode !== 'complete-profile' && (
                    <div className={styles.tabs}>
                        <button
                            className={`${styles.tab} ${mode === 'login' ? styles.tabActive : ''}`}
                            onClick={() => setMode('login')}
                        >
                            Entrar
                        </button>
                        <button
                            className={`${styles.tab} ${mode === 'register' ? styles.tabActive : ''}`}
                            onClick={() => setMode('register')}
                        >
                            Criar Conta
                        </button>
                    </div>
                )}

                <form className={styles.form} onSubmit={handleSubmit}>
                    {mode === 'register' || mode === 'complete-profile' ? (
                        <>
                            <div className={styles.inputGroup}>
                                <label>Nome Completo</label>
                                <div className={styles.inputWrapper}>
                                    <User className={styles.inputIcon} size={18} />
                                    <input
                                        type="text"
                                        placeholder="Seu nome"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div className={styles.inputGroup}>
                                <label>Telefone</label>
                                <div className={styles.inputWrapper}>
                                    <Phone className={styles.inputIcon} size={18} />
                                    <input
                                        type="tel"
                                        placeholder="(44) 9 0000-0000"
                                        required
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    />
                                </div>
                            </div>
                        </>
                    ) : null}

                    {mode !== 'complete-profile' && (
                        <>
                            <div className={styles.inputGroup}>
                                <label>Email</label>
                                <div className={styles.inputWrapper}>
                                    <Mail className={styles.inputIcon} size={18} />
                                    <input
                                        type="email"
                                        placeholder="seu@email.com"
                                        required
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div className={styles.inputGroup}>
                                <label>Senha</label>
                                <div className={styles.inputWrapper}>
                                    <Lock className={styles.inputIcon} size={18} />
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        placeholder="********"
                                        required
                                        value={formData.password}
                                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    />
                                    <button type="button" className={styles.eyeBtn} onClick={togglePassword}>
                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                            </div>
                        </>
                    )}

                    {mode === 'register' && (
                        <div className={styles.inputGroup}>
                            <label>Confirmar Senha</label>
                            <div className={styles.inputWrapper}>
                                <Lock className={styles.inputIcon} size={18} />
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="********"
                                    required
                                    value={formData.confirmPassword}
                                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                />
                                <button type="button" className={styles.eyeBtn} onClick={togglePassword}>
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>
                    )}

                    <button type="submit" className={styles.submitBtn}>
                        {mode === 'login' ? 'Entrar' : mode === 'register' ? 'Criar Conta' : 'Salvar e continuar'}
                    </button>
                </form>

                {mode !== 'complete-profile' && (
                    <>
                        <div className={styles.divider}>
                            <span>ou</span>
                        </div>

                        <button className={styles.googleBtn} onClick={handleGoogleLogin}>
                            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" />
                            Entrar com Google
                        </button>

                        <button className={styles.backBtn} onClick={onClose}>
                            Voltar para o site
                        </button>
                    </>
                )}
            </motion.div>
        </div>
    );
};

export default AuthModal;
