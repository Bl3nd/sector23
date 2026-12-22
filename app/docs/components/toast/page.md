---
title: Toast
nextjs:
  metadata:
    title: Toast
---

# Toast

A brief notification that appears to share status or confirm an action.

{% demo name="ToastDefault" /%}

## Installation

{% callout %}
Complete [Get started](/docs/getting-started) and set up your project before installing this component.
{% /callout %}

{% install name="toast" /%}

## Usage

### Stacked usage

```tsx
import {
  ToastClose,
  ToastContent,
  ToastDescription,
  ToastHeader,
  ToastPortal,
  ToastProvider,
  Toast,
  ToastTitle,
  ToastViewport,
  useToastManager,
} from "@/components/ui/toast";
```

```tsx
<ToastProvider>
  <ToastButton />
  <ToastPortal>
    <ToastViewport>
      <ToastList />
    </ToastViewport>
  </ToastPortal>
</ToastProvider>
```

```tsx
function ToastButton() {
  const toastManager = useToastManager();
  const [count, setCount] = useState(0);

  function createToast() {
    setCount((prev) => prev + 1);
    toastManager.add({
      title: `Toast ${count + 1} created`,
      description: "This is a toast notification.",
    });
  }

  return (
    <Button variant="outline" onClick={createToast}>
      Create toast
    </Button>
  );
}

function ToastList() {
  const { toasts } = useToastManager();

  return toasts.map((toast) => (
    <Toast key={toast.id} toast={toast}>
      <ToastContent>
        <ToastHeader>
          <ToastTitle />
          <ToastDescription />
        </ToastHeader>
        <ToastClose render={<Button variant="ghost" />} aria-label="Close">
          <X />
        </ToastClose>
      </ToastContent>
    </Toast>
  ));
}
```

### Anchored usage

```tsx
import {
  createToastManager,
  Toast,
  ToastArrow,
  ToastContent,
  ToastPortal,
  ToastPositioner,
  ToastProvider,
  ToastTitle,
  ToastViewport,
  useToastManager,
} from "@/components/ui/toast";
```

```tsx
const anchoredToastManager = createToastManager();
```

```tsx
<ToastProvider toastManager={anchoredToastManager}>
  <CopyButton />
  <ToastPortal>
    <ToastViewport>
      <ToastList />
    </ToastViewport>
  </ToastPortal>
</ToastProvider>
```

```tsx
function CopyButton() {
  const [copied, setCopied] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  function handleCopy() {
    setCopied(true);
    anchoredToastManager.add({
      title: "Copied",
      positionerProps: {
        anchor: buttonRef.current,
        sideOffset: 8,
      },
      timeout: 1500,
      onClose() {
        setCopied(false);
      },
    });
  }

  return (
    <Button
      ref={buttonRef}
      variant="outline"
      size="icon-medium"
      onClick={handleCopy}
      aria-label="Copy to clipboard"
      disabled={copied}
      focusableWhenDisabled
    >
      {copied ? <Check /> : <Copy />}
    </Button>
  );
}

function ToastList() {
  const { toasts } = useToastManager();

  return toasts.map((toast) => (
    <ToastPositioner key={toast.id} toast={toast}>
      <Toast toast={toast}>
        <ToastArrow />
        <ToastContent>
          <ToastTitle />
        </ToastContent>
      </Toast>
    </ToastPositioner>
  ));
}
```

## Examples

### Position

#### Down right

_Note:_ This position is by default.

{% demo name="ToastDownRight" /%}

#### Down

{% demo name="ToastDown" /%}

#### Down left

{% demo name="ToastDownLeft" /%}

#### Left

{% demo name="ToastLeft" /%}

#### Up left

{% demo name="ToastUpLeft" /%}

#### Up

{% demo name="ToastUp" /%}

#### Up right

{% demo name="ToastUpRight" /%}

### Anchored

{% demo name="ToastAnchored" /%}

## API reference

### ToastHeader

Renders a `div` element.

| Prop     | Type                 | Default |
| -------- | -------------------- | ------- |
| `render` | `React.ReactElement` | -       |

To see more information about the `render` prop, visit Base UI's [`useRender`](https://base-ui.com/react/utils/use-render) function documentation.

## Credits

### Base UI

To view the full API reference and more information about the `Toast` component, please visit [Base UI Toast](https://base-ui.com/react/components/toast).
