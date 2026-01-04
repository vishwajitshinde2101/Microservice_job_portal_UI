# @job-portal/shared-ui

Shared UI component library for Job Portal applications.

## Installation

```bash
npm install @job-portal/shared-ui
```

## Usage

```tsx
import { Button, Input, Card } from '@job-portal/shared-ui';

function MyComponent() {
  return (
    <Card>
      <Input label="Email" type="email" />
      <Button variant="primary">Submit</Button>
    </Card>
  );
}
```

## Available Components

### Components
- **Button** - Primary UI button with variants
- **Input** - Form input with label and error handling
- **Card** - Container component
- **Badge** - Status indicator
- **Spinner** - Loading indicator

### Hooks
- **useDebounce** - Debounce values
- **useLocalStorage** - Persist state to localStorage

### Utils
- **cn()** - Merge Tailwind classes

## Development

```bash
# Build library
npm run build

# Watch mode
npm run dev

# Type check
npm run type-check
```

## Versioning

This library follows semantic versioning:
- **MAJOR**: Breaking changes
- **MINOR**: New features
- **PATCH**: Bug fixes
