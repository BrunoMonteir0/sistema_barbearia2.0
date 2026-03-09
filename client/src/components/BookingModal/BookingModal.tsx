import React, { useState, useMemo, useEffect } from 'react';
import styles from './BookingModal.module.css';
import { X, ChevronLeft, ChevronRight, Check, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { services, professionals, availableTimes, Service, Professional } from '../../data/mockData';

interface BookingModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const LoadingSpinner = () => (
    <div className={styles.loadingContainer}>
        <div className={styles.spinner} />
        <span className={styles.loadingText}>Carregando dados...</span>
    </div>
);

const WEEK_DAYS = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'];

const isPastDate = (date: Date | null) => {
    if (!date) return true;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const checkDate = new Date(date);
    checkDate.setHours(0, 0, 0, 0);
    return checkDate < today;
};

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose }) => {
    const [step, setStep] = useState(1);
    const [isLoading, setIsLoading] = useState(false);
    const [selectedService, setSelectedService] = useState<Service | null>(null);
    const [selectedProfessional, setSelectedProfessional] = useState<Professional | null>(null);
    const [currentMonth, setCurrentMonth] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [selectedTime, setSelectedTime] = useState<string | null>(null);
    const [isDateConfirmed, setIsDateConfirmed] = useState(false);

    // Simulate data fetching when step changes
    useEffect(() => {
        if (isOpen) {
            setIsLoading(true);
            const timer = setTimeout(() => {
                setIsLoading(false);
            }, 800); // Simulate 800ms fetch
            return () => clearTimeout(timer);
        }
    }, [step, isOpen, isDateConfirmed]);

    // Calendar logic
    const daysInMonth = useMemo(() => {
        const year = currentMonth.getFullYear();
        const month = currentMonth.getMonth();
        const date = new Date(year, month, 1);
        const days = [];

        // Fill empty days before start of month
        const firstDayIndex = date.getDay();
        for (let i = 0; i < firstDayIndex; i++) {
            days.push(null);
        }

        while (date.getMonth() === month) {
            days.push(new Date(date));
            date.setDate(date.getDate() + 1);
        }
        return days;
    }, [currentMonth]);

    const monthName = currentMonth.toLocaleString('pt-BR', { month: 'long', year: 'numeric' });

    const changeMonth = (offset: number) => {
        const newMonth = new Date(currentMonth);
        newMonth.setMonth(newMonth.getMonth() + offset);
        setCurrentMonth(newMonth);
    };

    const handleNext = React.useCallback(() => {
        if (step < 3) setStep(prev => prev + 1);
    }, [step]);

    const handleBack = React.useCallback(() => {
        if (step > 1) {
            setStep(prev => prev - 1);
            if (step === 3) {
                setIsDateConfirmed(false);
                setSelectedTime(null);
            }
        }
    }, [step]);

    const resetState = React.useCallback(() => {
        setStep(1);
        setSelectedService(null);
        setSelectedProfessional(null);
        setSelectedDate(null);
        setSelectedTime(null);
        setIsDateConfirmed(false);
    }, []);

    const handleFinish = React.useCallback(() => {
        alert(`Agendamento realizado!\nServiço: ${selectedService?.name}\nProfissional: ${selectedProfessional?.name}\nData: ${selectedDate?.toLocaleDateString('pt-BR')}\nHorário: ${selectedTime}`);
        onClose();
        resetState();
    }, [selectedService, selectedProfessional, selectedDate, selectedTime, onClose, resetState]);

    const isNextDisabled = useMemo(() => {
        if (step === 1) return !selectedService;
        if (step === 2) return !selectedProfessional;
        if (step === 3) return !selectedTime;
        return false;
    }, [step, selectedService, selectedProfessional, selectedTime]);

    if (!isOpen) return null;

    return (
        <div className={styles.overlay} onClick={onClose}>
            <motion.div
                className={styles.modal}
                onClick={(e) => e.stopPropagation()}
                initial={{ opacity: 0, y: 100, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 100, scale: 0.95 }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            >
                <button className={styles.closeBtn} onClick={onClose} aria-label="Fechar">
                    <X size={24} />
                </button>

                <div className={styles.header}>
                    <h2 className={styles.title}>Agendar Horário</h2>
                    <p className={styles.subtitle}>Escolha o serviço, profissional e horário</p>
                </div>

                <div className={styles.stepper}>
                    {[1, 2, 3].map((s) => (
                        <React.Fragment key={s}>
                            <div className={`${styles.stepCircle} ${step >= s ? styles.activeStep : ''}`}>
                                {step > s ? <Check size={16} /> : s}
                            </div>
                            {s < 3 && <div className={`${styles.stepLine} ${step > s ? styles.activeLine : ''}`} />}
                        </React.Fragment>
                    ))}
                </div>

                <div className={styles.content}>
                    <AnimatePresence mode="wait">
                        {isLoading ? (
                            <motion.div
                                key="loading"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                            >
                                <LoadingSpinner />
                            </motion.div>
                        ) : (
                            <>
                                {step === 1 && (
                                    <motion.div
                                        key="step1"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        className={styles.stepContent}
                                    >
                                        <h3 className={styles.stepTitle}>Escolha o serviço</h3>
                                        <div className={styles.grid}>
                                            {services.map((s) => (
                                                <button
                                                    key={s.id}
                                                    className={`${styles.card} ${selectedService?.id === s.id ? styles.selectedCard : ''}`}
                                                    onClick={() => setSelectedService(s)}
                                                >
                                                    <span className={styles.serviceName}>{s.name}</span>
                                                    <span className={styles.servicePrice}>R$ {s.price.toFixed(2)}</span>
                                                </button>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}

                                {step === 2 && (
                                    <motion.div
                                        key="step2"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        className={styles.stepContent}
                                    >
                                        <h3 className={styles.stepTitle}>Escolha o profissional</h3>
                                        <div className={styles.grid}>
                                            {professionals.map((p) => (
                                                <button
                                                    key={p.id}
                                                    className={`${styles.card} ${selectedProfessional?.id === p.id ? styles.selectedCard : ''}`}
                                                    onClick={() => setSelectedProfessional(p)}
                                                >
                                                    <span className={styles.profName}>{p.name}</span>
                                                </button>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}

                                {step === 3 && (
                                    <motion.div
                                        key="step3"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        className={styles.stepContent}
                                    >
                                        {!isDateConfirmed ? (
                                            <div className={styles.calendarContainer}>
                                                <h3 className={styles.stepTitle}>Escolha a data</h3>
                                                <div className={styles.calendarHeader}>
                                                    <button onClick={() => changeMonth(-1)} className={styles.navBtn}><ChevronLeft size={20} /></button>
                                                    <span className={styles.monthLabel}>{monthName}</span>
                                                    <button onClick={() => changeMonth(1)} className={styles.navBtn}><ChevronRight size={20} /></button>
                                                </div>
                                                <div className={styles.weekDays}>
                                                    {WEEK_DAYS.map(d => <span key={d}>{d}</span>)}
                                                </div>
                                                <div className={styles.daysGrid}>
                                                    {daysInMonth.map((date, i) => {
                                                        const isPast = isPastDate(date);
                                                        return (
                                                            <button
                                                                key={i}
                                                                disabled={!date || isPast}
                                                                className={`${styles.dayBtn} ${!date ? styles.emptyDay : ''} ${selectedDate?.toDateString() === date?.toDateString() ? styles.selectedDay : ''} ${isPast ? styles.pastDay : ''}`}
                                                                onClick={() => date && setSelectedDate(date)}
                                                            >
                                                                {date ? date.getDate() : ''}
                                                            </button>
                                                        );
                                                    })}
                                                </div>
                                                <button
                                                    className={styles.confirmDateBtn}
                                                    disabled={!selectedDate}
                                                    onClick={() => setIsDateConfirmed(true)}
                                                >
                                                    Confirmar Data
                                                </button>
                                            </div>
                                        ) : (
                                            <div className={styles.timeContainer}>
                                                <div className={styles.timeHeader}>
                                                    <button onClick={() => setIsDateConfirmed(false)} className={styles.backToCalendar}>
                                                        <ChevronLeft size={16} /> Alterar Data ({selectedDate?.toLocaleDateString('pt-BR')})
                                                    </button>
                                                    <h3 className={styles.stepTitle}>Escolha o horário</h3>
                                                </div>
                                                <div className={styles.timeGrid}>
                                                    {availableTimes.map((t) => (
                                                        <button
                                                            key={t}
                                                            className={`${styles.timeBtn} ${selectedTime === t ? styles.selectedTime : ''}`}
                                                            onClick={() => setSelectedTime(t)}
                                                        >
                                                            {t}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </motion.div>
                                )}
                            </>
                        )}
                    </AnimatePresence>
                </div>

                <div className={styles.footer}>
                    <button
                        className={styles.backBtn}
                        onClick={handleBack}
                        disabled={step === 1}
                    >
                        Voltar
                    </button>

                    {step < 3 ? (
                        <button
                            className={styles.nextBtn}
                            onClick={handleNext}
                            disabled={isNextDisabled}
                        >
                            Próximo
                        </button>
                    ) : (
                        <button
                            className={styles.finishBtn}
                            onClick={handleFinish}
                            disabled={isNextDisabled}
                        >
                            Agendar
                        </button>
                    )}
                </div>
            </motion.div>
        </div>
    );
};

export default BookingModal;
