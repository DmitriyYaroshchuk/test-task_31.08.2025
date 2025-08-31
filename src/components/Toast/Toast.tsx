import styles from './Toast.module.css';
import {type JSX, useEffect} from "react";

export type ToastType = 'info' | 'success' | 'warning' | 'error';
export type ToastProps = {
    id: string,
    type?: ToastType,
    message: string,
    duration?: number,
    onClose: (id: string) => void
}

function Toast({
    id,
    type = 'info',
    message,
    duration = 3000,
    onClose
               } : ToastProps) : JSX.Element {

    useEffect(() => {
        const timer = setInterval(() => {
            onClose(id);
        }, duration);
        return () => clearInterval(timer);
    }, [id, duration, onClose])

    return (
        <div className={`${styles.toast} ${styles[type]}`}>
            <span>{message}</span>
            <button
                className={styles.closeBtn}
                onClick={() => onClose(id)}
            >
                ×
            </button>
        </div>
    )
}
export default Toast;