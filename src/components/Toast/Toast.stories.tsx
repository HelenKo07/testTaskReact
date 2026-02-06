import type { Meta, StoryObj } from '@storybook/react-vite';
import { Toast, ToastContainer } from './Toast';
import { useState } from 'react';

const meta: Meta<typeof Toast> = {
  title: 'Components/Toast',
  component: Toast,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['success', 'error', 'warning', 'info'],
    },
    duration: {
      control: 'number',
    },
    closable: {
      control: 'boolean',
    },
  },
  decorators: [
    (Story) => (
      <div style={{ padding: '2rem', minHeight: '300px', position: 'relative' }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Toast>;

export const Success: Story = {
  args: {
    message: 'Your changes have been saved successfully!',
    type: 'success',
    duration: 0,
  },
  decorators: [
    (Story) => (
      <ToastContainer position="bottom-right">
        <Story />
      </ToastContainer>
    ),
  ],
};

export const Error: Story = {
  args: {
    message: 'Something went wrong. Please try again.',
    type: 'error',
    duration: 0,
  },
  decorators: [
    (Story) => (
      <ToastContainer position="bottom-right">
        <Story />
      </ToastContainer>
    ),
  ],
};

export const Warning: Story = {
  args: {
    message: 'This action cannot be undone. Please proceed with caution.',
    type: 'warning',
    duration: 0,
  },
  decorators: [
    (Story) => (
      <ToastContainer position="bottom-right">
        <Story />
      </ToastContainer>
    ),
  ],
};

export const Info: Story = {
  args: {
    message: 'New updates are available. Refresh to see the latest version.',
    type: 'info',
    duration: 0,
  },
  decorators: [
    (Story) => (
      <ToastContainer position="bottom-right">
        <Story />
      </ToastContainer>
    ),
  ],
};

export const WithoutCloseButton: Story = {
  render: () => {
    const WithoutCloseButtonExample = () => {
      const [showToast, setShowToast] = useState(true);

      return (
        <div style={{ padding: '2rem', minHeight: '300px', position: 'relative' }}>
          {!showToast && (
            <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
              <button
                onClick={() => setShowToast(true)}
                style={{
                  padding: '0.5rem 1rem',
                  backgroundColor: '#3b82f6',
                  color: 'white',
                  border: 'none',
                  borderRadius: '0.375rem',
                  cursor: 'pointer',
                  fontWeight: '500',
                }}
              >
                Show Toast Again
              </button>
            </div>
          )}
          <ToastContainer position="bottom-right">
            {showToast && (
              <Toast
                message="This toast cannot be manually closed. It will disappear in 5 seconds."
                type="info"
                closable={false}
                duration={5000}
                onClose={() => setShowToast(false)}
              />
            )}
          </ToastContainer>
        </div>
      );
    };

    return <WithoutCloseButtonExample />;
  },
};

export const LongMessage: Story = {
  args: {
    message:
      'This is a very long message to demonstrate how the toast component handles longer content. It should wrap properly and maintain good readability.',
    type: 'info',
    duration: 0,
  },
  decorators: [
    (Story) => (
      <ToastContainer position="bottom-right">
        <Story />
      </ToastContainer>
    ),
  ],
};

export const Interactive: Story = {
  render: () => {
    const InteractiveToast = () => {
      const [toasts, setToasts] = useState<Array<{ id: number; message: string; type: 'success' | 'error' | 'warning' | 'info' }>>([]);
      const [counter, setCounter] = useState(0);

      const addToast = (type: 'success' | 'error' | 'warning' | 'info') => {
        const id = counter;
        setCounter(counter + 1);
        
        const messages = {
          success: 'Operation completed successfully!',
          error: 'An error occurred!',
          warning: 'Warning: Please review your input.',
          info: 'Here is some information for you.',
        };

        setToasts([...toasts, { id, message: messages[type], type }]);
      };

      const removeToast = (id: number) => {
        setToasts(toasts.filter((toast) => toast.id !== id));
      };

      return (
        <div style={{ padding: '2rem' }}>
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
            <button
              onClick={() => addToast('success')}
              style={{
                padding: '0.5rem 1rem',
                backgroundColor: '#10b981',
                color: 'white',
                border: 'none',
                borderRadius: '0.375rem',
                cursor: 'pointer',
                fontWeight: '500',
              }}
            >
              Show Success
            </button>
            <button
              onClick={() => addToast('error')}
              style={{
                padding: '0.5rem 1rem',
                backgroundColor: '#ef4444',
                color: 'white',
                border: 'none',
                borderRadius: '0.375rem',
                cursor: 'pointer',
                fontWeight: '500',
              }}
            >
              Show Error
            </button>
            <button
              onClick={() => addToast('warning')}
              style={{
                padding: '0.5rem 1rem',
                backgroundColor: '#f59e0b',
                color: 'white',
                border: 'none',
                borderRadius: '0.375rem',
                cursor: 'pointer',
                fontWeight: '500',
              }}
            >
              Show Warning
            </button>
            <button
              onClick={() => addToast('info')}
              style={{
                padding: '0.5rem 1rem',
                backgroundColor: '#3b82f6',
                color: 'white',
                border: 'none',
                borderRadius: '0.375rem',
                cursor: 'pointer',
                fontWeight: '500',
              }}
            >
              Show Info
            </button>
          </div>

          <ToastContainer position="bottom-right">
            {toasts.map((toast) => (
              <Toast
                key={toast.id}
                message={toast.message}
                type={toast.type}
                duration={3000}
                onClose={() => removeToast(toast.id)}
              />
            ))}
          </ToastContainer>
        </div>
      );
    };

    return <InteractiveToast />;
  },
};

export const TopRight: Story = {
  args: {
    message: 'Toast positioned at top-right',
    type: 'info',
    duration: 0,
  },
  decorators: [
    (Story) => (
      <ToastContainer position="top-right">
        <Story />
      </ToastContainer>
    ),
  ],
};

export const TopLeft: Story = {
  args: {
    message: 'Toast positioned at top-left',
    type: 'success',
    duration: 0,
  },
  decorators: [
    (Story) => (
      <ToastContainer position="top-left">
        <Story />
      </ToastContainer>
    ),
  ],
};

export const BottomLeft: Story = {
  args: {
    message: 'Toast positioned at bottom-left',
    type: 'warning',
    duration: 0,
  },
  decorators: [
    (Story) => (
      <ToastContainer position="bottom-left">
        <Story />
      </ToastContainer>
    ),
  ],
};

export const MultipleToasts: Story = {
  render: () => (
    <ToastContainer position="bottom-right">
      <Toast message="First notification" type="success" duration={0} />
      <Toast message="Second notification" type="info" duration={0} />
      <Toast message="Third notification" type="warning" duration={0} />
    </ToastContainer>
  ),
};
