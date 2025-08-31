import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import {useForm, Controller} from 'react-hook-form';
import  Input  from './Input';

const meta: Meta<typeof Input> = {
    title: 'Input/Input',
    component: Input,
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Input>;


const Template = (args: any) => {
    const [value, setValue] = useState('');
    return <Input {...args} value={value} onChange={setValue} />;
};

export const Text: Story = {
    render: Template,
    args: {
        type: 'text',
        placeholder: 'Enter your name',
        clearable: false,
        label: 'Name',
    },
};

export const ClearableText: Story = {
    render: Template,
    args: {
        type: 'text',
        placeholder: 'Clearable input',
        clearable: true,
        label: 'Search',
    },
};

export const Password: Story = {
    render: Template,
    args: {
        type: 'password',
        placeholder: 'Enter password',
        clearable: false,
        label: 'Password',
    },
};

export const PasswordWithClear: Story = {
    render: Template,
    args: {
        type: 'password',
        placeholder: 'Enter password',
        clearable: true,
        label: 'Password',
    },
};

export const Number: Story = {
    render: Template,
    args: {
        type: 'number',
        placeholder: 'Enter age',
        clearable: true,
        label: 'Age',
    },
};

type FormValues = {
    email: string
}


export const WithReactHookForm: Story = {
    render: () => {
        const {
            handleSubmit,
            control,
            formState: { errors }
        } = useForm<FormValues>({
            defaultValues: {
                email: ''
            }
        });

        const onSubmit = (data: FormValues) => {
            alert(`Submitted; ${JSON.stringify(data)}`);
        }

        return (
            <form onSubmit={handleSubmit(onSubmit)}>
                <Controller
                    name="email"
                    rules={{
                        required: 'Email is required',
                        pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: 'Invalid email format',
                        },
                    }}
                    control={control}
                    render={({ field }) =>(
                        <>
                            <Input
                                {...field}
                                type='text'
                                placeholder='Enter your email'
                                clearable
                                label='Email'
                            />
                            {errors.email && (
                                <p style={{ color: 'red', fontSize: '14px' }}>
                                    {errors.email.message}
                                </p>
                            )}
                        </>
                    )}
                />
                <button type='submit' style={{ marginTop: '12px' }}>Submit</button>
            </form>
        )
    }
}
