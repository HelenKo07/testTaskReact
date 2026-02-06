import type { Meta, StoryObj } from '@storybook/react-vite';
import { SidebarMenu } from './SidebarMenu';
import type { MenuItem } from './SidebarMenu';
import { useState } from 'react';
import { HomeIcon, UserIcon, SettingsIcon, FileIcon, FolderIcon } from '../icons';

const meta: Meta<typeof SidebarMenu> = {
  title: 'Components/SidebarMenu',
  component: SidebarMenu,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  argTypes: {
    isOpen: {
      control: 'boolean',
    },
  },
};

export default meta;
type Story = StoryObj<typeof SidebarMenu>;

const simpleMenuItems: MenuItem[] = [
  { id: '1', label: 'Home', icon: <HomeIcon /> },
  { id: '2', label: 'Profile', icon: <UserIcon /> },
  { id: '3', label: 'Settings', icon: <SettingsIcon /> },
  { id: '4', label: 'Documents', icon: <FileIcon /> },
];

const nestedMenuItems: MenuItem[] = [
  { id: '1', label: 'Home', icon: <HomeIcon /> },
  {
    id: '2',
    label: 'Products',
    icon: <FolderIcon />,
    children: [
      { id: '2-1', label: 'Electronics' },
      { id: '2-2', label: 'Clothing' },
      { id: '2-3', label: 'Books' },
      { id: '2-4', label: 'Toys' },
    ],
  },
  {
    id: '3',
    label: 'Services',
    icon: <FolderIcon />,
    children: [
      { id: '3-1', label: 'Consulting' },
      { id: '3-2', label: 'Support' },
      { id: '3-3', label: 'Training' },
    ],
  },
  { id: '4', label: 'About', icon: <FileIcon /> },
];

const deeplyNestedMenuItems: MenuItem[] = [
  { id: '1', label: 'Dashboard', icon: <HomeIcon /> },
  {
    id: '2',
    label: 'Content',
    icon: <FolderIcon />,
    children: [
      {
        id: '2-1',
        label: 'Articles',
        children: [
          { id: '2-1-1', label: 'Published' },
          { id: '2-1-2', label: 'Drafts' },
          { id: '2-1-3', label: 'Archived' },
        ],
      },
      {
        id: '2-2',
        label: 'Media',
        children: [
          { id: '2-2-1', label: 'Images' },
          { id: '2-2-2', label: 'Videos' },
          { id: '2-2-3', label: 'Documents' },
        ],
      },
      { id: '2-3', label: 'Comments' },
    ],
  },
  {
    id: '3',
    label: 'Users',
    icon: <UserIcon />,
    children: [
      { id: '3-1', label: 'All Users' },
      { id: '3-2', label: 'Admins' },
      { id: '3-3', label: 'Moderators' },
    ],
  },
  { id: '4', label: 'Settings', icon: <SettingsIcon /> },
];

export const Closed: Story = {
  render: () => {
    const ClosedExample = () => {
      const [isOpen, setIsOpen] = useState(false);

      return (
        <div style={{ minHeight: '400px', position: 'relative' }}>
          <p style={{ padding: '1rem' }}>
            The sidebar is closed. Click the button below to open it.
          </p>
          <button
            onClick={() => setIsOpen(true)}
            style={{
              marginLeft: '1rem',
              padding: '0.5rem 1rem',
              backgroundColor: '#3b82f6',
              color: 'white',
              border: 'none',
              borderRadius: '0.375rem',
              cursor: 'pointer',
            }}
          >
            Open Sidebar
          </button>
          <SidebarMenu
            items={simpleMenuItems}
            isOpen={isOpen}
            onClose={() => setIsOpen(false)}
            title="Navigation"
          />
        </div>
      );
    };

    return <ClosedExample />;
  },
};

export const Open: Story = {
  render: () => {
    const OpenExample = () => {
      const [isOpen, setIsOpen] = useState(true);

      return (
        <div style={{ minHeight: '400px', position: 'relative' }}>
          {!isOpen && (
            <button
              onClick={() => setIsOpen(true)}
              style={{
                margin: '1rem',
                padding: '0.5rem 1rem',
                backgroundColor: '#3b82f6',
                color: 'white',
                border: 'none',
                borderRadius: '0.375rem',
                cursor: 'pointer',
              }}
            >
              Open Sidebar
            </button>
          )}
          <SidebarMenu
            items={simpleMenuItems}
            isOpen={isOpen}
            onClose={() => setIsOpen(false)}
            title="Navigation"
          />
        </div>
      );
    };

    return <OpenExample />;
  },
};

export const WithoutTitle: Story = {
  render: () => {
    const WithoutTitleExample = () => {
      const [isOpen, setIsOpen] = useState(true);

      return (
        <div style={{ minHeight: '400px', position: 'relative' }}>
          {!isOpen && (
            <button
              onClick={() => setIsOpen(true)}
              style={{
                margin: '1rem',
                padding: '0.5rem 1rem',
                backgroundColor: '#3b82f6',
                color: 'white',
                border: 'none',
                borderRadius: '0.375rem',
                cursor: 'pointer',
              }}
            >
              Open Sidebar
            </button>
          )}
          <SidebarMenu
            items={simpleMenuItems}
            isOpen={isOpen}
            onClose={() => setIsOpen(false)}
          />
        </div>
      );
    };

    return <WithoutTitleExample />;
  },
};

export const OneLevel: Story = {
  render: () => {
    const OneLevelExample = () => {
      const [isOpen, setIsOpen] = useState(true);

      return (
        <div style={{ minHeight: '500px', position: 'relative' }}>
          {!isOpen && (
            <button
              onClick={() => setIsOpen(true)}
              style={{
                margin: '1rem',
                padding: '0.5rem 1rem',
                backgroundColor: '#3b82f6',
                color: 'white',
                border: 'none',
                borderRadius: '0.375rem',
                cursor: 'pointer',
              }}
            >
              Open Menu
            </button>
          )}
          <SidebarMenu
            items={nestedMenuItems}
            isOpen={isOpen}
            onClose={() => setIsOpen(false)}
            title="Menu"
          />
        </div>
      );
    };

    return <OneLevelExample />;
  },
};

export const TwoLevels: Story = {
  render: () => {
    const TwoLevelsExample = () => {
      const [isOpen, setIsOpen] = useState(true);

      return (
        <div style={{ minHeight: '600px', position: 'relative' }}>
          {!isOpen && (
            <button
              onClick={() => setIsOpen(true)}
              style={{
                margin: '1rem',
                padding: '0.5rem 1rem',
                backgroundColor: '#3b82f6',
                color: 'white',
                border: 'none',
                borderRadius: '0.375rem',
                cursor: 'pointer',
              }}
            >
              Open Admin Panel
            </button>
          )}
          <SidebarMenu
            items={deeplyNestedMenuItems}
            isOpen={isOpen}
            onClose={() => setIsOpen(false)}
            title="Admin Panel"
          />
        </div>
      );
    };

    return <TwoLevelsExample />;
  },
};

export const LongMenu: Story = {
  render: () => {
    const LongMenuExample = () => {
      const [isOpen, setIsOpen] = useState(true);
      const longMenuItems = [
        ...simpleMenuItems,
        ...nestedMenuItems,
        ...deeplyNestedMenuItems,
        { id: 'extra-1', label: 'Help Center', icon: <FileIcon /> },
        { id: 'extra-2', label: 'Contact', icon: <FileIcon /> },
        { id: 'extra-3', label: 'Privacy Policy', icon: <FileIcon /> },
        { id: 'extra-4', label: 'Terms of Service', icon: <FileIcon /> },
      ];

      return (
        <div style={{ minHeight: '600px', position: 'relative' }}>
          {!isOpen && (
            <button
              onClick={() => setIsOpen(true)}
              style={{
                margin: '1rem',
                padding: '0.5rem 1rem',
                backgroundColor: '#3b82f6',
                color: 'white',
                border: 'none',
                borderRadius: '0.375rem',
                cursor: 'pointer',
              }}
            >
              Open Full Menu
            </button>
          )}
          <SidebarMenu
            items={longMenuItems}
            isOpen={isOpen}
            onClose={() => setIsOpen(false)}
            title="Full Menu"
          />
        </div>
      );
    };

    return <LongMenuExample />;
  },
};

export const Interactive: Story = {
  render: () => {
    const InteractiveSidebar = () => {
      const [isOpen, setIsOpen] = useState(false);

      return (
        <div style={{ padding: '2rem', minHeight: '600px', position: 'relative' }}>
          <button
            onClick={() => setIsOpen(true)}
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: '#3b82f6',
              color: 'white',
              border: 'none',
              borderRadius: '0.5rem',
              cursor: 'pointer',
              fontWeight: '500',
              fontSize: '1rem',
            }}
          >
            Open Menu
          </button>
          
          <div style={{ marginTop: '1rem', color: '#6b7280' }}>
            <p>Click the button to open the sidebar menu.</p>
            <p>You can expand nested items and close the menu by clicking the backdrop or close button.</p>
          </div>

          <SidebarMenu
            items={deeplyNestedMenuItems}
            isOpen={isOpen}
            onClose={() => setIsOpen(false)}
            title="Navigation"
          />
        </div>
      );
    };

    return <InteractiveSidebar />;
  },
};

export const WithCallbacks: Story = {
  render: () => {
    const CallbackExample = () => {
      const [isOpen, setIsOpen] = useState(true);
      const [lastClicked, setLastClicked] = useState<string | null>(null);

      const itemsWithCallbacks: MenuItem[] = [
        {
          id: '1',
          label: 'Home',
          icon: <HomeIcon />,
          onClick: () => setLastClicked('Home'),
        },
        {
          id: '2',
          label: 'Products',
          icon: <FolderIcon />,
          children: [
            {
              id: '2-1',
              label: 'Electronics',
              onClick: () => setLastClicked('Electronics'),
            },
            {
              id: '2-2',
              label: 'Clothing',
              onClick: () => setLastClicked('Clothing'),
            },
          ],
        },
        {
          id: '3',
          label: 'Settings',
          icon: <SettingsIcon />,
          onClick: () => setLastClicked('Settings'),
        },
      ];

      return (
        <div style={{ padding: '2rem', minHeight: '500px', position: 'relative' }}>
          <button
            onClick={() => setIsOpen(true)}
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: '#3b82f6',
              color: 'white',
              border: 'none',
              borderRadius: '0.5rem',
              cursor: 'pointer',
              fontWeight: '500',
            }}
          >
            Open Menu
          </button>

          {lastClicked && (
            <div
              style={{
                marginTop: '1rem',
                padding: '1rem',
                backgroundColor: '#f0fdf4',
                border: '1px solid #86efac',
                borderRadius: '0.5rem',
                color: '#166534',
              }}
            >
              Last clicked: <strong>{lastClicked}</strong>
            </div>
          )}

          <SidebarMenu
            items={itemsWithCallbacks}
            isOpen={isOpen}
            onClose={() => setIsOpen(false)}
            title="Interactive Menu"
          />
        </div>
      );
    };

    return <CallbackExample />;
  },
};
