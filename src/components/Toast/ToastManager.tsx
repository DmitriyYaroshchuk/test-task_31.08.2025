import styles from './Toast.module.css';
import Toast, {type ToastProps} from "./Toast.tsx";
import {createContext, type JSX, type ReactNode, useContext, useState} from "react";
import { v4 as uuidv4 } from 'uuid';

type ToastContextType = {
    addToast: (toast: Omit<ToastProps, 'id' | 'onClose'>) => void
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const useToast = () => {
    const context = useContext(ToastContext);
    if (!context) {
        throw new Error('useToast must be used within ToastProvider');
    }
    return context;
}

type ToastProviderProps = {
    children: ReactNode;
}

export const ToastProvider = ({ children } : ToastProviderProps) : JSX.Element => {
    const [toasts, setToasts] = useState<ToastProps[]>([]);

    const addToast = (toast: Omit<ToastProps, 'id' | 'onClose'>) => {
        const id = uuidv4();
        setToasts((prevState) => [...prevState, { ...toast, id, onClose: removeToast }]);
    }

    const removeToast = (id: string) => {
        setToasts((prevState) => prevState.filter((toast) => toast.id !== id));
    }

    return (
        <ToastContext.Provider value={{addToast}}>
            {children}
            <div className={styles.container}>
                {
                    toasts.map((toast) =>
                        <Toast
                            key={toast.id}
                            {...toast}
                        />)
                }
            </div>
        </ToastContext.Provider>
    )
}