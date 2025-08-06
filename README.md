# Project Setup

## Prerequisites

This project uses Yarn v4.7.0 as the package manager. Make sure you have it installed globally.

## Installation

Install dependencies:

```bash
yarn install
```

## Available Scripts

### Development Server

To run the development server:

```bash
yarn dev
```

The application will be available at `http://localhost:3004`

### Build

To create a production build:

```bash
yarn build
```

The build artifacts will be stored in the `dist` directory.

To preview the production build locally:

```bash
yarn preview
```

## Package Manager

This project uses Yarn v4.7.0 with node_modules linker (not Plug'n'Play). The configuration can be found in `.yarnrc.yml`.

To ensure you're using the correct version of Yarn:

```bash
yarn set version 4.7.0
```

## Additional Information

- Built with Vite
- Uses TypeScript
- Node.js version: 18+ recommended
