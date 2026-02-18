# shadcn/ui → Drupal SDC Components

Converted components from [shadcn/ui](https://ui.shadcn.com) into
[Drupal Single Directory Components (SDC)](https://www.drupal.org/docs/develop/theming-drupal/using-single-directory-components)
format, compatible with the [sdc-addon Storybook integration](https://github.com/speedandfunction/sdc-addon).

---

## Components

| Component    | Stories                                          | JS Required |
|--------------|--------------------------------------------------|-------------|
| `accordion`  | default, multiple                                | ✅           |
| `alert`      | default, destructive, warning, success, noTitle  | —           |
| `avatar`     | withImage, fallback, small, large                | —           |
| `badge`      | default, secondary, destructive, outline         | —           |
| `breadcrumb` | default, short                                   | —           |
| `button`     | default, destructive, outline, secondary, ghost, link, small, large, disabled | — |
| `card`       | basic, noFooter, contentOnly                     | —           |
| `checkbox`   | default, checked, disabled, disabledChecked      | —           |
| `input`      | default, email, password, disabled               | —           |
| `pagination` | default                                          | —           |
| `progress`   | partial, complete, empty                         | —           |
| `separator`  | horizontal, vertical                             | —           |
| `skeleton`   | line, rectangle, avatar, card                    | —           |
| `switch`     | off, on, disabled                                | ✅           |
| `tabs`       | default                                          | ✅           |
| `textarea`   | default, noLabel, disabled                       | —           |

---

## File structure

Each component follows the standard SDC structure:

```
{component}/
  {component}.component.yml   ← Schema, props, slots, and Storybook stories
  {component}.twig             ← Template
  {component}.css              ← Styles (no Tailwind dependency)
  {component}.js               ← Drupal behaviour (only where interaction is needed)
```

---

## Installation

1. Copy the component folders into your theme's `components/` directory.
2. Clear the Drupal cache: `drush cr`
3. Enable the sdc-addon in Storybook to preview stories automatically.

Each component uses a `sdcn-` CSS prefix to avoid conflicts with existing theme styles.

---

## Design tokens

All components use a minimal set of hardcoded CSS values matching the shadcn/ui
default (zinc) theme. To theme them via CSS custom properties, replace the
hardcoded hex values with variables, e.g.:

```css
:root {
  --sdcn-foreground: #18181b;
  --sdcn-border: #e4e4e7;
  --sdcn-muted: #f4f4f5;
  --sdcn-muted-foreground: #71717a;
  --sdcn-destructive: #ef4444;
}
```

---

## Namespace

By default, components are registered under your theme's namespace (e.g. `mytheme:button`).
Update `component` references in story slots accordingly.

---

## Accessibility

- Accordion, Tabs — full keyboard navigation (arrow keys, Home/End), ARIA roles.
- Switch — `role="switch"`, `aria-checked` toggled via JS.
- Checkbox — native `<input type="checkbox">`.
- Breadcrumb — `<nav aria-label>` + `aria-current="page"`.
- Pagination — `aria-label` on nav and each link.
- Progress — `role="progressbar"` with `aria-valuenow/min/max`.
