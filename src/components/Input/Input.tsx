import styles from './Input.module.css';
import {type JSX, useState} from "react";

type InputProps = {
    type?: 'text' | 'password' | 'number',
    value: string,
    onChange: (value: string) => void,
    placeholder?: string,
    clearable?: boolean,
    label?: string
}

function Input({
                   type = 'text',
                   value,
                   onChange,
                   placeholder,
                   clearable = false,
                   label
               }: InputProps) : JSX.Element {

    const [showPassword, setShowPassword] = useState<boolean>(false);
    const actualType = type === 'password' ? (showPassword ? 'text' : 'password') : type;

    const handleClear = () => onChange('');
    const togglePassword = () => setShowPassword((prevState) => !prevState);

    return (
        <div className={styles.wrapper}>
            {label && <label className={styles.label}>{label}</label>}
            <div className={styles.inputWrapper}>
                <input
                    type={actualType}
                    value={value}
                    onChange={(event) => onChange(event.target.value)}
                    placeholder={placeholder}
                    className={styles.input}
                />
                {type === 'password' &&
                    <button
                        type='button'
                        onClick={togglePassword}
                        className={styles.toggleButton}
                        title="Toggle visibility"
                    >
                        {showPassword ? '🙈' : '👁️'}
                    </button>
                }
                {
                    clearable && value.length > 0 &&
                    <button
                        type="button"
                        onClick={handleClear}
                        className={styles.clearButton}
                        title="Clear input"
                    >
                        ×
                    </button>
                }
            </div>
        </div>
    )
}

export default Input;