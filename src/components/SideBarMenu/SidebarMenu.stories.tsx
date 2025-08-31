import type {Meta, StoryObj} from "@storybook/react-vite";
import SideBarMenu from "./SideBarMenu.tsx";
import {useState} from "react";

const meta: Meta<typeof SideBarMenu> = {
    title: 'Navigation/SideBarMenu',
    component: SideBarMenu
};
export default meta;
type Story = StoryObj<typeof SideBarMenu>;

const items = [
    {
        label: 'Home'
    },
    {
        label: 'Products',
        children: [
            { label: 'Laptops' },
            { label: 'Phones' }
        ]
    },
    {
        label: 'About Us'
    },
    {
        label: 'Contact',
        children: [
            { label: 'Email' },
            { label: 'Phone' }
        ]
    }
];

const Template = () => {
    const [isOpen, setIsOpen] = useState<boolean>(true);

    return (
        <>
            <button onClick={() => setIsOpen(true)}>Open SideBar</button>
            <SideBarMenu isOpen={isOpen} onClose={() => setIsOpen(false)} items={items}/>
        </>
    )
}

export const Default: Story = {
    render: () => <Template/>
}



