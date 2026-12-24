# ankitdhaka.site

My portfolio site: [ankitdhaka.site](https://ankitdhaka.site)

![Ankit Dhaka, Backend Software Engineer](assets/og-image.png)

Plain HTML, CSS and JavaScript. There is no build step and nothing to install.

## Things to try

- **Click the background at the top.** The nearest service sends a burst of packets through the network.
- **Press Ctrl+K** (Cmd+K on a Mac) to jump to any section, project or profile.
- **Type in the terminal** in the About section. `help` lists the commands, Tab completes them, and `open pulsewatch` opens a project.
- **Filter the projects** by backend, full stack or AI.

## Run it locally

Open `index.html` in a browser, or serve the folder. For example, with JDK 18 or newer:

```
jwebserver -p 8000
```

## Where things are

| Feature | Files |
|---|---|
| Colours, buttons, menu, scroll reveal | `css/style.css`, `js/main.js` |
| Hero and service network | `css/hero.css`, `js/hero.js` |
| Experience | `css/experience.css` |
| Projects, filter and demo video | `css/projects.css`, `js/projects.js`, `js/demo.js`, `assets/projects` |
| Skills | `css/skills.css`, `assets/icons` |
| About and terminal | `css/about.css`, `js/terminal.js` |
| Ratings, education, GitHub snake | `css/achievements.css`, `js/achievements.js` |
| Contact, copy email, footer | `css/contact.css`, `js/contact.js` |
| Quick jump | `css/palette.css`, `js/palette.js` |

The terminal and quick jump both read their links from `js/site-data.js`. When you add a project, add it there and as a card in `index.html`.

The GitHub snake is redrawn daily by a workflow in my [profile repo](https://github.com/dhakas9360/dhakas9360).

## Deploying

Vercel publishes the `main` branch to ankitdhaka.site.

## Credits

Skill icons are from [skill-icons](https://github.com/tandpfun/skill-icons) (MIT). The snake is made by [Platane/snk](https://github.com/Platane/snk).
