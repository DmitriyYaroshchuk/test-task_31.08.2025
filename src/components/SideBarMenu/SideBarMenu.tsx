import {type JSX, useEffect, useRef, useState} from "react";
import styles from './SidebarMenu.module.css';
import { AnimatePresence, motion } from "framer-motion";

type MenuItem = {
    label: string,
    children?: MenuItem[]
}

type SiderBarMenuProps = {
    isOpen: boolean,
    onClose: () => void,
    items: MenuItem[]
}

const SideBarMenu = ({isOpen, onClose, items}: SiderBarMenuProps): JSX.Element => {
    const [openIndexes, setOpenIndexes] = useState<number[]>([]);
    const ref = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (ref.current && !ref.current?.contains(event.target as Node)) {
                onClose();
            }
        }
        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside)
        }
        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
        }
    }, [isOpen, onClose]);

    const toggleSubMenu = (index: number) => {
        setOpenIndexes((prevState) =>
            prevState.includes(index) ?
                prevState.filter((i) => i !== index) :
                [...prevState, index]);
    }

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className={`${styles.overlay} ${styles.show}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                >
                    <motion.div
                        className={styles.sidebar}
                        ref={ref}
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ duration: 0.3 }}
                    >
                        <button className={styles.closeBtn} onClick={onClose}>
                            X
                        </button>
                        <ul className={styles.menu}>
                            {items.map((item, index) => (
                                <li key={index}>
                                    <div
                                        className={styles.menuItem}
                                        onClick={() => item.children && toggleSubMenu(index)}
                                    >
                                        {item.label}
                                        {item.children && <span>{openIndexes.includes(index) ? '▲' : '▼'}</span>}
                                    </div>
                                    {item.children && openIndexes.includes(index) && (
                                        <ul className={styles.submenu}>
                                            {item.children.map((child, i) => (
                                                <li key={i} className={styles.submenuItem}>
                                                    {child.label}
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
export default SideBarMenu;