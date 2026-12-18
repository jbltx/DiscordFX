# DiscordFX

[DocFX](https://dotnet.github.io/docfx/index.html) template to create documentation similar to [Discord](https://discord.com/developers/docs/intro)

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

#### **Colors**

You can change any color which are used by the template.

They are defined in the `styles/colors.css` file.

To change it, just override the value in your own `styles/main.css` file for example.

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
  --link-color: #0050b3;
}
```

## Todos

- [ ] Add documentation versioning

## Disclaimer

Notice of Non-Affiliation and Disclaimer

> We are not affiliated, associated, authorized, endorsed by, or in any way officially connected with Discord, or any of its subsidiaries, partners or its affiliates. The official Discord website can be found at https://discord.com/. "Discord", Discord logos, and other Discord trademarks are trademarks or registered trademarks of Discord or its affiliates in the U.S. and elsewhere.
