import type {Meta, StoryObj} from "@storybook/react-vite";
import {ToastProvider, useToast} from "./ToastManager.tsx";
import type {JSX} from "react";

const meta: Meta = {
    title: 'Feedback/Toast',
    component: ToastProvider
}
export default meta;

type Story = StoryObj<typeof ToastProvider>;

const Template = () : JSX.Element =>  {
    const { addToast } = useToast();
    return (
        <div style={{ padding: '20px' }}>
            <button onClick={() => addToast({ message: 'Info message', type: 'info' })}>Show info</button>
            <button onClick={() => addToast({ message: 'Success', type: 'success', duration: 5000 })} style={{ marginLeft: '10px' }}>Show Success</button>
            <button onClick={() => addToast({ message: 'Warning', type: 'warning', duration: 4000 })} style={{ marginLeft: '10px' }}>Show Warning</button>
            <button onClick={() => addToast({ message: 'Error!', type: 'error', duration: 3000 })} style={{ marginLeft: '10px' }}>Show Error</button>
        </div>
    )
}

export const Default: Story = {
    render: () => (
        <ToastProvider>
            <Template />
        </ToastProvider>
    ),
};

