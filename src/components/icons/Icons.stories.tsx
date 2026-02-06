import type { Meta, StoryObj } from '@storybook/react-vite';
import { CloseIcon, EyeIcon, EyeOffIcon, HomeIcon, UserIcon, SettingsIcon, FileIcon, FolderIcon, ChevronDownIcon, CheckCircleIcon, ErrorCircleIcon, WarningIcon, InfoCircleIcon } from './index';

const meta: Meta<typeof CloseIcon> = {
  title: 'Icons/All Icons',
  component: CloseIcon,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof CloseIcon>;

// Individual icon stories
export const Close: Story = {
  render: () => <CloseIcon />,
};

export const Eye: Story = {
  render: () => <EyeIcon />,
};

export const EyeOff: Story = {
  render: () => <EyeOffIcon />,
};

export const Home: Story = {
  render: () => <HomeIcon />,
};

export const User: Story = {
  render: () => <UserIcon />,
};

export const Settings: Story = {
  render: () => <SettingsIcon />,
};

export const File: Story = {
  render: () => <FileIcon />,
};

export const Folder: Story = {
  render: () => <FolderIcon />,
};

export const ChevronDown: Story = {
  render: () => <ChevronDownIcon />,
};

export const CheckCircle: Story = {
  render: () => <CheckCircleIcon />,
};

export const ErrorCircle: Story = {
  render: () => <ErrorCircleIcon />,
};

export const Warning: Story = {
  render: () => <WarningIcon />,
};

export const InfoCircle: Story = {
  render: () => <InfoCircleIcon />,
};

// Size variations
export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
      <div style={{ textAlign: 'center' }}>
        <CloseIcon width={16} height={16} />
        <div style={{ fontSize: '0.75rem', marginTop: '0.5rem' }}>16px</div>
      </div>
      <div style={{ textAlign: 'center' }}>
        <CloseIcon width={24} height={24} />
        <div style={{ fontSize: '0.75rem', marginTop: '0.5rem' }}>24px</div>
      </div>
      <div style={{ textAlign: 'center' }}>
        <CloseIcon width={32} height={32} />
        <div style={{ fontSize: '0.75rem', marginTop: '0.5rem' }}>32px</div>
      </div>
      <div style={{ textAlign: 'center' }}>
        <CloseIcon width={48} height={48} />
        <div style={{ fontSize: '0.75rem', marginTop: '0.5rem' }}>48px</div>
      </div>
    </div>
  ),
};

// Color variations
export const Colors: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
      <div style={{ textAlign: 'center' }}>
        <CloseIcon width={24} height={24} color="#000000" />
        <div style={{ fontSize: '0.75rem', marginTop: '0.5rem' }}>Black</div>
      </div>
      <div style={{ textAlign: 'center' }}>
        <CloseIcon width={24} height={24} color="#3b82f6" />
        <div style={{ fontSize: '0.75rem', marginTop: '0.5rem' }}>Blue</div>
      </div>
      <div style={{ textAlign: 'center' }}>
        <CloseIcon width={24} height={24} color="#ef4444" />
        <div style={{ fontSize: '0.75rem', marginTop: '0.5rem' }}>Red</div>
      </div>
      <div style={{ textAlign: 'center' }}>
        <CloseIcon width={24} height={24} color="#10b981" />
        <div style={{ fontSize: '0.75rem', marginTop: '0.5rem' }}>Green</div>
      </div>
    </div>
  ),
};

// All icons showcase
export const AllIcons: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '1.5rem',
        }}
      >
        <div
          style={{
            padding: '1.5rem',
            border: '1px solid #e5e7eb',
            borderRadius: '0.5rem',
            textAlign: 'center',
          }}
        >
          <CloseIcon width={32} height={32} />
          <div style={{ marginTop: '1rem', fontWeight: '500', fontSize: '0.875rem' }}>CloseIcon</div>
          <div style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '0.25rem' }}>
            Input, Toast, Sidebar
          </div>
        </div>

        <div
          style={{
            padding: '1.5rem',
            border: '1px solid #e5e7eb',
            borderRadius: '0.5rem',
            textAlign: 'center',
          }}
        >
          <EyeIcon width={32} height={32} />
          <div style={{ marginTop: '1rem', fontWeight: '500', fontSize: '0.875rem' }}>EyeIcon</div>
          <div style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '0.25rem' }}>
            Password visible
          </div>
        </div>

        <div
          style={{
            padding: '1.5rem',
            border: '1px solid #e5e7eb',
            borderRadius: '0.5rem',
            textAlign: 'center',
          }}
        >
          <EyeOffIcon width={32} height={32} />
          <div style={{ marginTop: '1rem', fontWeight: '500', fontSize: '0.875rem' }}>EyeOffIcon</div>
          <div style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '0.25rem' }}>
            Password hidden
          </div>
        </div>

        <div
          style={{
            padding: '1.5rem',
            border: '1px solid #e5e7eb',
            borderRadius: '0.5rem',
            textAlign: 'center',
          }}
        >
          <HomeIcon width={32} height={32} />
          <div style={{ marginTop: '1rem', fontWeight: '500', fontSize: '0.875rem' }}>HomeIcon</div>
          <div style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '0.25rem' }}>
            Navigation menu
          </div>
        </div>

        <div
          style={{
            padding: '1.5rem',
            border: '1px solid #e5e7eb',
            borderRadius: '0.5rem',
            textAlign: 'center',
          }}
        >
          <UserIcon width={32} height={32} />
          <div style={{ marginTop: '1rem', fontWeight: '500', fontSize: '0.875rem' }}>UserIcon</div>
          <div style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '0.25rem' }}>
            User profile
          </div>
        </div>

        <div
          style={{
            padding: '1.5rem',
            border: '1px solid #e5e7eb',
            borderRadius: '0.5rem',
            textAlign: 'center',
          }}
        >
          <SettingsIcon width={32} height={32} />
          <div style={{ marginTop: '1rem', fontWeight: '500', fontSize: '0.875rem' }}>SettingsIcon</div>
          <div style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '0.25rem' }}>
            Settings menu
          </div>
        </div>

        <div
          style={{
            padding: '1.5rem',
            border: '1px solid #e5e7eb',
            borderRadius: '0.5rem',
            textAlign: 'center',
          }}
        >
          <FileIcon width={32} height={32} />
          <div style={{ marginTop: '1rem', fontWeight: '500', fontSize: '0.875rem' }}>FileIcon</div>
          <div style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '0.25rem' }}>
            Documents
          </div>
        </div>

        <div
          style={{
            padding: '1.5rem',
            border: '1px solid #e5e7eb',
            borderRadius: '0.5rem',
            textAlign: 'center',
          }}
        >
          <FolderIcon width={32} height={32} />
          <div style={{ marginTop: '1rem', fontWeight: '500', fontSize: '0.875rem' }}>FolderIcon</div>
          <div style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '0.25rem' }}>
            Folders
          </div>
        </div>

        <div
          style={{
            padding: '1.5rem',
            border: '1px solid #e5e7eb',
            borderRadius: '0.5rem',
            textAlign: 'center',
          }}
        >
          <ChevronDownIcon width={32} height={32} />
          <div style={{ marginTop: '1rem', fontWeight: '500', fontSize: '0.875rem' }}>ChevronDownIcon</div>
          <div style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '0.25rem' }}>
            Dropdown arrow
          </div>
        </div>

        <div
          style={{
            padding: '1.5rem',
            border: '1px solid #e5e7eb',
            borderRadius: '0.5rem',
            textAlign: 'center',
          }}
        >
          <CheckCircleIcon width={32} height={32} />
          <div style={{ marginTop: '1rem', fontWeight: '500', fontSize: '0.875rem' }}>CheckCircleIcon</div>
          <div style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '0.25rem' }}>
            Success toast
          </div>
        </div>

        <div
          style={{
            padding: '1.5rem',
            border: '1px solid #e5e7eb',
            borderRadius: '0.5rem',
            textAlign: 'center',
          }}
        >
          <ErrorCircleIcon width={32} height={32} />
          <div style={{ marginTop: '1rem', fontWeight: '500', fontSize: '0.875rem' }}>ErrorCircleIcon</div>
          <div style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '0.25rem' }}>
            Error toast
          </div>
        </div>

        <div
          style={{
            padding: '1.5rem',
            border: '1px solid #e5e7eb',
            borderRadius: '0.5rem',
            textAlign: 'center',
          }}
        >
          <WarningIcon width={32} height={32} />
          <div style={{ marginTop: '1rem', fontWeight: '500', fontSize: '0.875rem' }}>WarningIcon</div>
          <div style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '0.25rem' }}>
            Warning toast
          </div>
        </div>

        <div
          style={{
            padding: '1.5rem',
            border: '1px solid #e5e7eb',
            borderRadius: '0.5rem',
            textAlign: 'center',
          }}
        >
          <InfoCircleIcon width={32} height={32} />
          <div style={{ marginTop: '1rem', fontWeight: '500', fontSize: '0.875rem' }}>InfoCircleIcon</div>
          <div style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '0.25rem' }}>
            Info toast
          </div>
        </div>
      </div>

      <div
        style={{
          padding: '1.5rem',
          backgroundColor: '#f9fafb',
          borderRadius: '0.5rem',
          fontSize: '0.875rem',
        }}
      >
        <strong>Usage:</strong>
        <pre
          style={{
            marginTop: '0.5rem',
            padding: '1rem',
            backgroundColor: '#ffffff',
            borderRadius: '0.375rem',
            overflow: 'auto',
          }}
        >
          {`import { 
  CloseIcon, EyeIcon, EyeOffIcon,
  HomeIcon, UserIcon, SettingsIcon,
  FileIcon, FolderIcon, ChevronDownIcon,
  CheckCircleIcon, ErrorCircleIcon, WarningIcon, InfoCircleIcon
} from '../icons';

// Basic usage
<HomeIcon />

// With custom size
<HomeIcon width={24} height={24} />

// With custom color
<HomeIcon color="#ef4444" />

// With className
<HomeIcon className="my-icon" />`}
        </pre>
      </div>
    </div>
  ),
};

// Usage in buttons
export const InButtons: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '1rem' }}>
      <button
        style={{
          padding: '0.5rem',
          backgroundColor: '#f3f4f6',
          border: 'none',
          borderRadius: '0.375rem',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <CloseIcon />
      </button>
      <button
        style={{
          padding: '0.5rem',
          backgroundColor: '#f3f4f6',
          border: 'none',
          borderRadius: '0.375rem',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <EyeIcon />
      </button>
      <button
        style={{
          padding: '0.5rem',
          backgroundColor: '#f3f4f6',
          border: 'none',
          borderRadius: '0.375rem',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <EyeOffIcon />
      </button>
    </div>
  ),
};
