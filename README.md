# React Component Library - Test Assessment

A modern, accessible React component library built with **TypeScript**, **Vite**, and **Storybook**. This project showcases three reusable UI components with various states, props, and interactive features.

## Overview

This component library includes:

- **Input Component**: Multi-type input with password visibility toggle and clearable functionality
- **Toast Component**: Notification system with auto-dismiss, transitions, and multiple variants
- **Sidebar Menu**: Nested navigation menu with slide animations and expandable submenus

## Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone https://github.com/HelenKo07/testTaskReact.git
cd testTaskReact
```

2. Install dependencies:

```bash
npm install
```

3. Start Storybook:

```bash
npm run storybook
```

The Storybook development server will open at `http://localhost:6006`.

### Available Scripts

```bash
npm run dev              # Start development server
npm run build            # Build for production
npm run lint             # Run ESLint
npm run preview          # Preview production build
npm run storybook        # Start Storybook
npm run build-storybook  # Build Storybook for deployment
```

### Using Components in Your Project

All components are exported from the central `src/index.ts` file:

```tsx
import {
  Input,
  Toast,
  ToastContainer,
  SidebarMenu,
  CloseIcon,
  CheckCircleIcon,
} from "./src/index";

function App() {
  return (
    <div>
      <Input label="Username" clearable />
      <SidebarMenu items={menuItems} isOpen={true} onClose={() => {}} />
    </div>
  );
}
```

## Components

### 1. Input Component

A versatile input component that supports multiple types, password visibility toggle, and clearable functionality.

#### Features

- ✅ Multiple input types: text, password, email, number, tel, url
- ✅ Password visibility toggle with eye icon
- ✅ Clearable input with "X" button
- ✅ Label, helper text, and error message support
- ✅ Required field indicator
- ✅ Disabled state
- ✅ Full keyboard accessibility
- ✅ Controlled and uncontrolled modes

#### Props

| Prop         | Type                                                                      | Default  | Description           |
| ------------ | ------------------------------------------------------------------------- | -------- | --------------------- |
| `type`       | `'text'` \| `'password'` \| `'email'` \| `'number'` \| `'tel'` \| `'url'` | `'text'` | Input type            |
| `label`      | `string`                                                                  | -        | Label text            |
| `error`      | `string`                                                                  | -        | Error message         |
| `helperText` | `string`                                                                  | -        | Helper text           |
| `clearable`  | `boolean`                                                                 | `false`  | Show clear button     |
| `onClear`    | `() => void`                                                              | -        | Clear button callback |
| `className`  | `string`                                                                  | `''`     | Additional CSS class  |

#### Usage Example

```tsx
import { Input } from "./components/Input/Input";

function MyForm() {
  const [password, setPassword] = useState("");

  return (
    <Input
      label="Password"
      type="password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
      clearable
      required
      helperText="Must be at least 8 characters"
    />
  );
}

<Input
  label="Age"
  type="number"
  min={0}
  max={150}
  helperText="Must be between 0 and 150"
/>;
```

#### Storybook Stories

- Default
- With Label
- With Helper Text
- With Error
- Required
- Password (with visibility toggle)
- Password With Value
- Clearable
- Clearable Password
- Number Input (with min/max validation)
- Number With Step (price example)
- Number Negative Allowed (temperature example)
- Disabled
- Disabled With Value
- Controlled Example
- Form Example

**Total: 17 stories**

### 2. Toast Component

A notification component that appears at the bottom-right with smooth animations and auto-dismiss functionality.

#### Features

- ✅ Four types: success, error, warning, info
- ✅ Auto-dismiss with configurable duration
- ✅ Smooth fade and slide animations
- ✅ Manual close button
- ✅ Multiple toast support with ToastContainer
- ✅ Configurable positions (top-left, top-right, bottom-left, bottom-right)
- ✅ Accessible with ARIA attributes

#### Props

| Prop        | Type                                                | Default  | Description                                       |
| ----------- | --------------------------------------------------- | -------- | ------------------------------------------------- |
| `message`   | `string`                                            | -        | Toast message (required)                          |
| `type`      | `'success'` \| `'error'` \| `'warning'` \| `'info'` | `'info'` | Toast type                                        |
| `duration`  | `number`                                            | `3000`   | Auto-dismiss duration in ms (0 = no auto-dismiss) |
| `closable`  | `boolean`                                           | `true`   | Show close button                                 |
| `onClose`   | `() => void`                                        | -        | Close callback                                    |
| `className` | `string`                                            | `''`     | Additional CSS class                              |

#### ToastContainer Props

| Prop       | Type                                                                 | Default          | Description                 |
| ---------- | -------------------------------------------------------------------- | ---------------- | --------------------------- |
| `position` | `'top-left'` \| `'top-right'` \| `'bottom-left'` \| `'bottom-right'` | `'bottom-right'` | Container position          |
| `children` | `React.ReactNode`                                                    | -                | Toast components (required) |

#### Usage Example

```tsx
import { Toast, ToastContainer } from "./components/Toast/Toast";

function App() {
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type) => {
    const id = Date.now();
    setToasts([...toasts, { id, message, type }]);
  };

  return (
    <>
      <button onClick={() => addToast("Success!", "success")}>
        Show Success
      </button>

      <ToastContainer position="bottom-right">
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            message={toast.message}
            type={toast.type}
            duration={3000}
            onClose={() => setToasts(toasts.filter((t) => t.id !== toast.id))}
          />
        ))}
      </ToastContainer>
    </>
  );
}
```

#### Storybook Stories

- Success
- Error
- Warning
- Info
- Without Close Button (auto-dismiss only)
- Long Message
- Interactive (with buttons)
- Top Right / Top Left / Bottom Left positions
- Multiple Toasts

**Total: 13 stories**

### 3. Sidebar Menu Component

A slide-in navigation menu from the right with support for nested submenus and smooth animations.

#### Features

- ✅ Slides in from the right
- ✅ Backdrop overlay with click-to-close
- ✅ Nested submenu support (multiple levels)
- ✅ Expandable/collapsible submenus with chevron indicators
- ✅ Icon support for menu items
- ✅ Smooth animations (slide and accordion)
- ✅ Scrollable content area
- ✅ Responsive design
- ✅ Keyboard accessible

#### Props

| Prop        | Type         | Default | Description                   |
| ----------- | ------------ | ------- | ----------------------------- |
| `items`     | `MenuItem[]` | -       | Menu items (required)         |
| `isOpen`    | `boolean`    | -       | Sidebar open state (required) |
| `onClose`   | `() => void` | -       | Close callback (required)     |
| `title`     | `string`     | -       | Sidebar title                 |
| `className` | `string`     | `''`    | Additional CSS class          |

#### MenuItem Interface

```typescript
interface MenuItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  children?: MenuItem[];
  onClick?: () => void;
}
```

#### Usage Example

```tsx
import { SidebarMenu } from "./components/SidebarMenu/SidebarMenu";

function App() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { id: "1", label: "Home", icon: <HomeIcon /> },
    {
      id: "2",
      label: "Products",
      icon: <FolderIcon />,
      children: [
        { id: "2-1", label: "Electronics" },
        { id: "2-2", label: "Clothing" },
      ],
    },
    { id: "3", label: "Settings", icon: <SettingsIcon /> },
  ];

  return (
    <>
      <button onClick={() => setIsOpen(true)}>Open Menu</button>

      <SidebarMenu
        items={menuItems}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Navigation"
      />
    </>
  );
}
```

#### Storybook Stories

- Closed (with toggle button)
- Open (with toggle button)
- Without Title (with toggle button)
- One Level (nested menus with toggle button)
- Two Levels (deeply nested with toggle button)
- Long Menu (scrollable with toggle button)
- Interactive (with toggle button and close functionality)
- With Callbacks (tracks clicks)

**Total: 8 stories**

## Design System

### Colors

- **Primary**: Blue (#3b82f6)
- **Success**: Green (#10b981)
- **Error**: Red (#ef4444)
- **Warning**: Orange (#f59e0b)
- **Info**: Blue (#3b82f6)
- **Text**: Gray scale (#111827 - #9ca3af)

### Typography

- Font sizes: 0.8125rem - 1.25rem
- Font weights: 400, 500, 600
- Line height: 1.5

### Spacing

- Base unit: 0.25rem (4px)
- Common spacings: 0.5rem, 0.75rem, 1rem, 1.25rem, 1.5rem

## Technology Stack

- **React 19.2.0**: UI library
- **TypeScript**: Type safety
- **Vite**: Build tool and dev server
- **Storybook 10.2.7**: Component development and documentation
- **CSS Modules**: Scoped styling
- **ESLint**: Code linting
- **Prettier**: Code formatting

## Project Structure

```
src/
├── components/
│   ├── Input/
│   │   ├── Input.tsx              # Component logic
│   │   ├── Input.module.css       # Component styles
│   │   └── Input.stories.tsx      # Storybook stories (17 stories)
│   ├── Toast/
│   │   ├── Toast.tsx
│   │   ├── Toast.module.css
│   │   └── Toast.stories.tsx      # Storybook stories (13 stories)
│   ├── SidebarMenu/
│   │   ├── SidebarMenu.tsx
│   │   ├── SidebarMenu.module.css
│   │   └── SidebarMenu.stories.tsx # Storybook stories (8 stories)
│   └── icons/                      # Reusable icon components (13 total)
│       ├── CloseIcon.tsx           # UI: Close/clear button
│       ├── EyeIcon.tsx             # UI: Show password
│       ├── EyeOffIcon.tsx          # UI: Hide password
│       ├── ChevronDownIcon.tsx     # UI: Dropdown indicator
│       ├── HomeIcon.tsx            # Menu: Home navigation
│       ├── UserIcon.tsx            # Menu: User profile
│       ├── SettingsIcon.tsx        # Menu: Settings
│       ├── FileIcon.tsx            # Menu: Documents/files
│       ├── FolderIcon.tsx          # Menu: Folders/categories
│       ├── CheckCircleIcon.tsx     # Toast: Success
│       ├── ErrorCircleIcon.tsx     # Toast: Error
│       ├── WarningIcon.tsx         # Toast: Warning
│       ├── InfoCircleIcon.tsx      # Toast: Info
│       ├── Icons.stories.tsx       # Icon showcase (13+ stories)
│       └── index.ts                # Centralized exports
├── stories/                        # Default Storybook examples
├── App.tsx
├── main.tsx
└── index.css
```

## Screenshots

### Input Component

**Text Input with Label**
![Input - Text](./screenshots/input-text.png)

**Text Input with Label Stay**
![Input - Text](./screenshots/input-text2.png)

**Password Input with Toggle**
![Input - Password](./screenshots/input-password.png)

**Clearable Input**
![Input - Clearable](./screenshots/input-clearable.png)

**Input with Error**
![Input - Error](./screenshots/input-error.png)

**Form Example**
![Input - Form](./screenshots/input-form.png)

**Form Example Stay**
![Input - Form](./screenshots/input-form2.png)

### Toast Component

**Success Toast**
![Toast - Success](./screenshots/toast-success.png)

**Error Toast**
![Toast - Error](./screenshots/toast-error.png)

**Warning Toast**
![Toast - Warning](./screenshots/toast-warning.png)

**Info Toast**
![Toast - Info](./screenshots/toast-info.png)

**Multiple Toasts**
![Toast - Multiple](./screenshots/toast-multiple.png)

### Sidebar Menu Component

**Closed State**
![Sidebar - Closed](./screenshots/sidebar-closed.png)

**Open State**
![Sidebar - Open](./screenshots/sidebar-open.png)

**One Level Nested**
![Sidebar - Nested 1](./screenshots/sidebar-nested-1.png)

**Two Levels Nested**
![Sidebar - Nested 2](./screenshots/sidebar-nested-2.png)

## Features & Best Practices

### Code Quality

- ✅ TypeScript for type safety
- ✅ ESLint + Prettier for consistent code style
- ✅ Functional components with hooks
- ✅ CSS Modules for scoped styling
- ✅ Proper component composition

### Accessibility

- ✅ Semantic HTML
- ✅ ARIA attributes
- ✅ Keyboard navigation support
- ✅ Focus management
- ✅ Screen reader friendly

### User Experience

- ✅ Smooth animations and transitions
- ✅ Responsive design
- ✅ Interactive feedback
- ✅ Error states
- ✅ Loading states

### Documentation

- ✅ Comprehensive Storybook stories
- ✅ Props documentation
- ✅ Usage examples
- ✅ Multiple component states
- ✅ Interactive demos

## Reusable Icons

The project includes a dedicated icons library for consistency and reusability:

### Available Icons (13 total)

**UI Navigation Icons:**

- **CloseIcon** (16px) - Used in Input (clear button), Toast (close), SidebarMenu (close)
- **EyeIcon** (20px) - Used in Input (show password)
- **EyeOffIcon** (20px) - Used in Input (hide password)
- **ChevronDownIcon** (16px) - Used in SidebarMenu (dropdown indicator)

**Menu Icons:**

- **HomeIcon** (20px) - Home navigation
- **UserIcon** (20px) - User profile
- **SettingsIcon** (20px) - Settings menu
- **FileIcon** (20px) - Documents/files
- **FolderIcon** (20px) - Folders/categories

**Toast Notification Icons:**

- **CheckCircleIcon** (20px) - Success toast
- **ErrorCircleIcon** (20px) - Error toast
- **WarningIcon** (20px) - Warning toast
- **InfoCircleIcon** (20px) - Info toast

### Usage

```tsx
import {
  CloseIcon,
  EyeIcon,
  EyeOffIcon,
  HomeIcon,
  CheckCircleIcon
} from './components/icons';

// Basic usage
<CloseIcon />

// With custom props
<CloseIcon width={24} height={24} color="#ef4444" />

// In your components
<HomeIcon width={20} height={20} className="menu-icon" />
```

### Icon Props Interface

All icons accept the following props:

```typescript
interface IconProps {
  width?: number;
  height?: number;
  className?: string;
  color?: string;
}
```

**Key Features:**

- ✅ Consistent TypeScript types across all icons
- ✅ Customizable size and color
- ✅ Inherit text color by default (`currentColor`)
- ✅ CSS Modules compatible
- ✅ Tree-shakeable exports

See the **Icons/All Icons** section in Storybook for all 13 icon variations and interactive demos. Check `ICONS_REFACTORING.md` for detailed explanation of the refactoring approach.

## Bonus Features

- ✅ **@storybook/addon-controls**: Live props editing in Storybook
- ✅ **CSS Transitions**: Smooth animations without external libraries
- ✅ **Responsive Design**: Works on mobile and desktop
- ✅ **TypeScript Interfaces**: Fully typed components
- ✅ **Modular Architecture**: Easy to extend and maintain
- ✅ **Reusable Icon Components**: Centralized icon library with TypeScript support

## Testing

The project includes:

- Storybook for visual testing
- Interactive stories for manual testing
- TypeScript for compile-time type checking

## Contributing

This is a test assessment project, but feedback is welcome!

## License

This project is created as a test assessment.

## Author

**Helen Ko**

- GitHub: [@HelenKo07](https://github.com/HelenKo07)

## Acknowledgments

- Test assessment requirements provided by the hiring team
- React, TypeScript, and Storybook communities
- Modern UI/UX design principles
