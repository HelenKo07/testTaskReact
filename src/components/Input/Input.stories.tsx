import type { Meta, StoryObj } from '@storybook/react-vite';
import { Input } from './Input';
import { useState } from 'react';

const meta: Meta<typeof Input> = {
  title: 'Components/Input',
  component: Input,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['text', 'password', 'email', 'number', 'tel', 'url'],
    },
    clearable: {
      control: 'boolean',
    },
    disabled: {
      control: 'boolean',
    },
    required: {
      control: 'boolean',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {
  args: {
    placeholder: 'Enter text...',
  },
};

export const WithLabel: Story = {
  args: {
    label: 'Username',
    placeholder: 'Enter your username',
  },
};

export const WithHelperText: Story = {
  args: {
    label: 'Email',
    placeholder: 'you@example.com',
    helperText: 'We will never share your email.',
    type: 'email',
  },
};

export const WithError: Story = {
  args: {
    label: 'Email',
    placeholder: 'you@example.com',
    error: 'Please enter a valid email address.',
    type: 'email',
    value: 'invalid-email',
  },
};

export const Required: Story = {
  args: {
    label: 'Password',
    type: 'password',
    placeholder: 'Enter password',
    required: true,
  },
};

export const Password: Story = {
  args: {
    label: 'Password',
    type: 'password',
    placeholder: 'Enter your password',
  },
};

export const PasswordWithValue: Story = {
  args: {
    label: 'Password',
    type: 'password',
    placeholder: 'Enter your password',
    defaultValue: 'supersecret123',
  },
};

export const Clearable: Story = {
  args: {
    label: 'Search',
    placeholder: 'Search...',
    clearable: true,
    defaultValue: 'React Components',
  },
};

export const ClearablePassword: Story = {
  args: {
    label: 'Password',
    type: 'password',
    placeholder: 'Enter password',
    clearable: true,
    defaultValue: 'password123',
  },
};

export const NumberInput: Story = {
  args: {
    label: 'Age',
    type: 'number',
    placeholder: '0',
    helperText: 'Enter your age',
    min: 0,
    max: 150,
  },
};

export const NumberWithStep: Story = {
  args: {
    label: 'Price',
    type: 'number',
    placeholder: '0.00',
    helperText: 'Enter price',
    min: 0,
    step: 0.01,
  },
};

export const NumberNegativeAllowed: Story = {
  args: {
    label: 'Temperature (°C)',
    type: 'number',
    placeholder: '0',
    helperText: 'Can be negative',
    step: 0.1,
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled Input',
    placeholder: 'Cannot edit this',
    disabled: true,
    value: 'This is disabled',
  },
};

export const DisabledWithValue: Story = {
  args: {
    label: 'Username',
    disabled: true,
    value: 'john.doe',
  },
};

export const Controlled: Story = {
  render: () => {
    const ControlledInput = () => {
      const [value, setValue] = useState('');
      
      return (
        <div style={{ width: '300px' }}>
          <Input
            label="Controlled Input"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            clearable
            placeholder="Type something..."
            helperText={`You typed: ${value.length} characters`}
          />
        </div>
      );
    };
    
    return <ControlledInput />;
  },
};

export const FormExample: Story = {
  render: () => {
    const FormExampleComponent = () => {
      const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        age: '',
      });
      
      return (
        <div style={{ width: '400px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <Input
            label="Username"
            placeholder="Enter username"
            value={formData.username}
            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
            required
            clearable
          />
          <Input
            label="Email"
            type="email"
            placeholder="you@example.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
            clearable
            helperText="We'll send a verification email"
          />
          <Input
            label="Password"
            type="password"
            placeholder="Enter password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            required
            clearable
            helperText="Must be at least 8 characters"
          />
          <Input
            label="Age"
            type="number"
            placeholder="0"
            value={formData.age}
            onChange={(e) => setFormData({ ...formData, age: e.target.value })}
            min={0}
            max={150}
            helperText="Must be between 0 and 150"
          />
        </div>
      );
    };
    
    return <FormExampleComponent />;
  },
};
