# DiscordFX

[DocFX](https://dotnet.github.io/docfx/index.html) template to create documentation similar to [Discord](https://docs.discord.com/developers/intro)

### [Live Demo](https://jbltx.com/DiscordFX)

![DiscordFX - Desktop Screenshot](./demo/images/discordfx-screenshot01.png)

![DiscordFX - Mobile Screenshots](./demo/images/discordfx-mobile-screenshots.png) 

## Installation 

This template is tested with DocFX 2.82, which needs .NET 10. If you use an older DocFX, stay on [v0.5](https://github.com/jbltx/DiscordFX/releases).

1. Download the source or the zipped file from the [releases page](https://github.com/jbltx/DiscordFX/releases).
2. In your DocFX project folder, create a new directory named `templates`, if it doesn't already exist.
3. Copy the `discordfx` folder from this repository into your `templates` folder.
4. In your `docfx.json` configuration file, add `templates/discordfx` path into `build.template` property
   ```json
   {
       "build": {
           "template": ["default", "templates/discordfx"]
       }
   }
   ```

## Customization

Put your overrides in your own `styles/main.css`. It is loaded last.

#### **Colors**

Every color is a `--dfx-*` variable defined in `styles/colors.css`. The main ones:

| Variable | Used for |
|---|---|
| `--dfx-bg` | Page background, shared by the header, the sidebar and the content |
| `--dfx-text` | Body text and navigation entries |
| `--dfx-text-strong` | Headings, link text, active tab |
| `--dfx-text-muted` | Breadcrumb, footer, placeholders |
| `--dfx-accent` | Current page in the navigation, link underline, focus ring |
| `--dfx-border` | Rules and table rows |
| `--dfx-code-bg` | Code blocks |
| `--dfx-glow` | Soft glow behind the top of the page (dark scheme only) |

```css
:root {
  --dfx-accent: #57f287;
}
```

Callouts use `--dfx-note-*`, `--dfx-tip-*`, `--dfx-important-*`, `--dfx-warning-*` and `--dfx-caution-*` (`border`, `bg`, `text`). Code highlighting uses `--dfx-syntax-*`.

#### **Light mode**

Set `_colorScheme` in the `globalMetadata` of your `docfx.json`:

- `dark` (or not set): dark theme only. This is the default.
- `light`: light theme only.
- `auto`: follows the visitor's system setting and shows a button to switch. The visitor's choice is saved in the browser.

```json
"globalMetadata": {
  "_colorScheme": "auto"
}
```

Light colors are defined under `:root[data-theme="light"]` in `styles/colors.css`. Override them the same way in your `styles/main.css`:

```css
:root[data-theme="light"] {
  --dfx-accent: #3b46c4;
}
```

#### **Font and sizes**

The template loads [Figtree](https://fonts.google.com/specimen/Figtree) from Google Fonts. Fonts and layout sizes are variables in `styles/discord.css`:

```css
:root {
  --dfx-font: "My Font", sans-serif;
  --dfx-font-mono: "My Mono Font", monospace;
  --dfx-sidebar-width: 17rem;
  --dfx-content-width: 50rem;
}
```

#### **"In this article" rail**

On wide screens, the headings of the current page are listed on the right. Set `"_disableAffix": true` in `globalMetadata` to remove it.

#### **Upgrading from 0.6 or older**

The old color variables still work. Each new variable reads the old one first when your site sets it:

| Old variable | New variable |
|---|---|
| `--main-bg-color` | `--dfx-bg` |
| `--topbar-bg-color` | `--dfx-header-bg` |
| `--sidebar-bg-color` | `--dfx-sidebar-bg` |
| `--text-color` | `--dfx-text` |
| `--link-active-color` | `--dfx-text-strong` |
| `--muted-text-color` | `--dfx-text-muted` |
| `--link-active-bg-color` | `--dfx-accent` |
| `--link-color` | `--dfx-link`, `--dfx-link-underline` |
| `--link-hover-color` | `--dfx-link-hover` |
| `--separator-color` | `--dfx-border` |
| `--input-border-color` | `--dfx-field-border` |
| `--code-bg-color` | `--dfx-code-bg` |
| `--blockquote-border-color`, `--blockquote-bg-color` | `--dfx-quote-border`, `--dfx-quote-bg` |
| `--alert-info-*` | `--dfx-note-*` |
| `--alert-tip-*` | `--dfx-tip-*` |
| `--alert-warning-*` | `--dfx-warning-*` |
| `--alert-danger-*` | `--dfx-caution-*`, `--dfx-important-*` |
| `--blackout-bg-color` | `--dfx-overlay` |
| `--mark-bg-color`, `--mark-color` | `--dfx-mark-bg`, `--dfx-mark-text` |
| `--scrollbar-thumb-bg-color` | `--dfx-scrollbar-thumb` |

An old variable set on `:root` now applies to both color schemes. To keep it to one, set it under `:root:not([data-theme="light"])` or `:root[data-theme="light"]`.

These variables no longer have an effect, because the parts they colored are gone: `--footer-bg-color`, `--footer-color`, `--table-strip-bg-color`, `--table-header-*`, `--h3-color`, `--h4-color`, `--h5-color`, `--button-color`, `--sidebar-item-color`, `--sidebar-item-2nd-color`, `--sidebar-item-3rd-color`, `--sidebar-active-color`, `--breadcrumb-bg-color`, `--scrollbar-bg-color`, `--scrollbar-thumb-border-color`, `--expand-arrow-color`, `--theme-toggle-color` and the `--code-*-color` set.

The logo and the search box moved from the sidebar to a header at the top of the page, and the page now scrolls as a whole. If your `main.css` targets `.top-navbar`, `.sidebar`, `.sidebar-item-separator` or `.main-panel` scrolling, review those rules.

## Todos

- [ ] Add documentation versioning

## Disclaimer

Notice of Non-Affiliation and Disclaimer

> We are not affiliated, associated, authorized, endorsed by, or in any way officially connected with Discord, or any of its subsidiaries, partners or its affiliates. The official Discord website can be found at https://discord.com/. "Discord", Discord logos, and other Discord trademarks are trademarks or registered trademarks of Discord or its affiliates in the U.S. and elsewhere.
