# babylonjs-vite-ts-github-starter

A modern starter template combining BabylonJS for 3D rendering with plain TypeScript, without a UI framework.

[![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://github.com/codespaces/new?repo=axeljaeger/babylonjs-vite-ts-github-starter)

[![Checked with Biome](https://img.shields.io/badge/Checked_with-Biome-60a5fa?style=flat&logo=biome)](https://biomejs.dev)

## Features

- 🎮 **BabylonJS 3D Rendering** - Powerful 3D engine with tree-shakeable imports
- 🍦 **No framework** - Plain HTML, CSS and TypeScript
- 🚀 **Vite** - Lightning-fast development and optimized production builds
- 📘 **TypeScript** - Full type safety and IntelliSense support
- 🎨 **Modern UI** - Styled overlay components that interact with the 3D scene
- 🔧 **Biome** - Fast formatting and linting
- 📦 **GitHub Pages Ready** - Automatic deployment workflow included

## What's Included

This starter demonstrates:

- Full-screen 3D canvas with BabylonJS
- Interactive HTML controls overlaying the 3D scene
- Control panel to manipulate the scene
- FPS counter displaying real-time frame rate
- Sphere color changing (red, green, blue)
- Camera reset functionality
- Proper TypeScript typing throughout
- A module that keeps BabylonJS separate from the user interface

## Getting Started

### Prerequisites

- Node.js 20.19+, 22.12+ or 24+ (24 recommended)
- npm or yarn

### Installation

1. **Use this template** to create a new repository (or clone it):

   ```bash
   git clone https://github.com/axeljaeger/babylonjs-vite-ts-github-starter.git
   cd babylonjs-vite-ts-github-starter
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Start the development server**:

   ```bash
   npm run dev
   ```

4. **Open your browser** and navigate to `http://localhost:5173`

The dev server is only reachable from your own machine. To open the app on another device in a network you trust, run `npm run dev -- --host`.

## Development Commands

- `npm run dev` - Start the development server with hot reload
- `npm run build` - Check the types and build for production
- `npm run build:analyze` - Build and write a [Sonda](https://sonda.dev/) bundle size report to `dist/bundle-report.html`. Every pull request gets the same report from [bundle-report-action](https://github.com/axeljaeger/bundle-report-action), linked in a comment that also shows how the sizes change. It is also in the **Artifacts** tab, once you enable **Pull Request Artifacts** in the feature preview of your GitHub account
- `npm run preview` - Preview the production build locally
- `npm run test:e2e` - Build the app, open it in a real browser and check that the 3D scene appears. Install the browser once with `npx playwright install chromium`. The same test runs for every pull request and before every deployment.
- `npm run lint` - Run Biome linter
- `npm run format` - Check the formatting with Biome
- `npm run format:fix` - Format code with Biome

## Project Structure

```
babylonjs-vite-ts-github-starter/
├── .github/
│   └── workflows/
│       ├── biome.yml             # Linting and formatting
│       ├── browser-test.yml      # Checks the 3D scene in a real browser
│       ├── bundle-report.yml     # Bundle size report for pull requests
│       ├── publish-to-pages.yml  # GitHub Pages deployment workflow
│       └── pull-request.yml      # Browser test and automatic dependency updates
├── .devcontainer/
│   └── devcontainer.json       # Dev container configuration
├── .vscode/
│   └── extensions.json         # Recommended VS Code extensions
├── e2e/
│   └── app.spec.ts            # Browser test
├── src/
│   ├── babylon-scene.ts       # BabylonJS engine, scene and render loop
│   ├── main.ts                # Entry point - connects the scene with the control panel
│   ├── style.css              # Styles
│   └── vite-env.d.ts          # Vite type definitions
├── public/
│   └── favicon.svg
├── index.html                  # HTML entry point
├── package.json                # Dependencies and scripts
├── tsconfig.json               # TypeScript configuration
├── vite.config.ts              # Vite configuration
├── playwright.config.ts        # Browser test configuration
├── biome.json                  # Biome configuration
└── README.md                   # Documentation
```

## How It Works

### BabylonJS Scene

The 3D scene lives in the function `createBabylonScene` in `src/babylon-scene.ts`. It includes:

- An ArcRotateCamera that orbits the sphere
- HemisphericLight for illumination
- A sphere with a material
- A ground plane

### Integration Pattern

```ts
const babylon = createBabylonScene(canvas);

colorForm.addEventListener('change', applyColor);
resetCameraButton.addEventListener('click', babylon.resetCamera);
```

The control panel is plain HTML in `index.html`. `babylon-scene.ts` knows nothing about it.

### Why It Is Built This Way

- **A function instead of a class**: `createBabylonScene` keeps the engine, camera and material to itself and only returns what the UI needs. Without a framework, there is nothing else to integrate with.
- **HTML holds the state**: The checked radio button in `index.html` is the initial color, so there is no second copy in TypeScript.
- **No cleanup**: The scene lives as long as the page. If you remove the canvas while the page stays open, call `engine.dispose()`, disconnect the `ResizeObserver` and stop the timer.

## Deployment to GitHub Pages

The repository includes a GitHub Actions workflow that automatically builds and deploys your project to GitHub Pages on every push to the default branch.

### Setup

1. Go to your repository **Settings** → **Pages**
2. Under "Source", select **GitHub Actions**
3. Push to your default branch, and the workflow will automatically deploy

The workflow file is located at `.github/workflows/publish-to-pages.yml`

The build uses relative paths, so it works for any repository name.

## Customization

### Adopting the Template

In your own project:

1. Update the `name` field in `package.json`
2. Update the title in `index.html`
3. Update the repository link in `index.html`

### Modifying the 3D Scene

Edit `src/babylon-scene.ts` to add more objects, lights, or change the scene setup. BabylonJS has extensive documentation and examples at [babylonjs.com](https://www.babylonjs.com/).

## Automatic Dependency Upgrades

[Dependabot](https://github.com/dependabot) creates pull requests for outdated dependencies. In your own project, updates are not merged automatically. To let `.github/workflows/pull-request.yml` merge minor and patch updates as soon as all workflows succeed, open **Settings** → **Secrets and variables** → **Actions** → **Variables** and create the variable `DEPENDABOT_AUTO_MERGE` with the value `true`.

## Technologies Used

- [BabylonJS](https://www.babylonjs.com/) - 3D rendering engine
- [Vite](https://vite.dev/) - Build tool and dev server
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Biome](https://biomejs.dev/) - Linting and formatting

## Related Work

- [babylonjs-angular-github-starter](https://github.com/axeljaeger/babylonjs-angular-github-starter) - BabylonJS + Angular
- [babylon-lite-angular-github-starter](https://github.com/axeljaeger/babylon-lite-angular-github-starter) - Babylon Lite + Angular
- [babylonjs-react-github-starter](https://github.com/axeljaeger/babylonjs-react-github-starter) - BabylonJS + React
- [babylonjs-svelte-github-starter](https://github.com/axeljaeger/babylonjs-svelte-github-starter) - BabylonJS + Svelte
- [babylonjs-lit-github-starter](https://github.com/axeljaeger/babylonjs-lit-github-starter) - BabylonJS + Lit
- [babylonjs-vite-boilerplate](https://github.com/paganaye/babylonjs-vite-boilerplate) - Similar starter by paganaye, without tree-shakeable imports and GitHub workflows
- [BabylonJS Playground](https://playground.babylonjs.com/) - Online BabylonJS editor

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Contributing

Contributions are welcome! Feel free to submit issues or pull requests.
