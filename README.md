# Rover UI & CSS Library

Multi-brand tokenized core UI and CSS library for the Rover interface and Lunar page builder.

## Installation

```bash
npm install rover
# or via GitHub
npm install github:designersayap/rover
```

## Usage

### 1. React Components (with TypeScript & Next.js App Router support)

```tsx
import { AppShell, MainContent, Sidebar, SidebarRail, Canvas } from 'rover';

export default function PageBuilder() {
  return (
    <AppShell brand="lunar">
      <Sidebar>
        <SidebarRail
          items={[
            { id: 'elements', label: 'Layers', icon: <LayersIcon /> },
            { id: 'seo', label: 'SEO', icon: <SearchIcon /> },
          ]}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
      </Sidebar>
      <MainContent>
        <Canvas>...</Canvas>
      </MainContent>
    </AppShell>
  );
}
```

### 2. Standalone CSS Tokens & Styling

Import the styles directly if using custom markup:

```javascript
import 'rover';
// or
import 'rover/styles';
// or specific token brand
import 'rover/tokens/apollo.css';
```

## Multi-Brand Architecture

Rover provides a modular token architecture:

1. **Base Foundations (`src/base.css`)**: Layout grid primitives, flexbox/grid helpers, and atomic utility classes.
2. **Brand Themes (`src/tokens/`)**: Brand identity mappings, spacing scale (`--rv-space-*`), layout dimensions, and component aliases.

### Switching Brands

Brands are scoped using the `data-rv-brand` attribute on `<html>`, `<body>`, or any container:

```html
<!-- Default Lunar Brand -->
<body data-rv-brand="lunar">

<!-- Switch to Apollo Brand -->
<body data-rv-brand="apollo">

<!-- Switch to Kasta Brand (Light Mode) -->
<body data-rv-brand="kasta">

<!-- Nested Preview (e.g. previewing another brand inside a canvas) -->
<div data-rv-brand="apollo">
    ...
</div>
```

If no `data-rv-brand` attribute is specified, Rover automatically defaults to the `lunar` brand theme.

### Adding a New Brand

1. Copy `src/tokens/template.css` to `src/tokens/<my-brand>.css`.
2. Define your brand's primary colors, font, and button radius:

```css
[data-rv-brand="my-brand"] {
    --rv-brand-primary:        #ff5722;
    --rv-brand-primary-hover:  #f4511e;
    --rv-brand-primary-active: #e64a19;
    --rv-brand-primary-subtle: #fbe9e7;
    --rv-brand-font:           'Inter', sans-serif;
    --rv-brand-radius-button:  4px;
}
```

3. Import the file or include it in `index.css`.

## Components & Primitives

- **Shell & Navigation**: `AppShell`, `MainContent`, `Canvas`, `CanvasInner`, `CanvasScroll`, `Topbar`, `TopbarLeft`, `TopbarRight`, `TopbarLogo`, `SidebarToggle`, `Sidebar`, `SidebarRail`, `SidebarBody`, `SidebarPanel`, `MobileSidebarDrawer`, `ResizeHandle`.
- **Overlays & Dialogs**: `Popover`, `Tooltip`, `Modal`, `Dialog`, `Menu`.
- **UI Primitives**: `MasonryGrid` (responsive column binning), `MediaCard` (dynamic aspect ratio & tile/list variants), `Chip` & `ChipGroup`, `Dropzone`, `SplitButton`.

## Project Structure

- `src/tokens/`: Brand identity definitions (`lunar.css`, `apollo.css`, `kasta.css`, `template.css`) including spacing scale, layout dimensions, and component aliases.
- `src/base.css`: Layout primitives, flex/grid helpers, and atomic utility classes.
- `src/shell.css`: App containers, canvas viewport, and workspace interaction states.
- `src/sidebar.css`: Floating sidebar, rails, tree layers, and tab modules.
- `src/topbar.css`: Main navigation topbar.
- `src/notification.css`: 3D card-to-card notification stacks.
- `src/components.css`: Atomic UI building blocks (buttons, inputs, toggles, list items, cards, badges, loaders, masonry grid).
- `src/overlays.css`: Popovers, tooltips, selection overlay badges, floating action bars, and contextual toolbars.
- `src/index.css`: Main bundle.
