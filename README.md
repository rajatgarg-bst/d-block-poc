# D-Block POC

A Next.js proof of concept project demonstrating D-Block script integration with client-side rendering capabilities.

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed on your machine:

- **Node.js** (version 14.x or higher)
- **npm** or **yarn** package manager
- **Git**

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/rajatgarg-bst/d-block-poc.git
   cd d-block-poc
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```
   or
   ```bash
   yarn install
   ```

### Running the Project

#### Development Mode

To start the development server with hot reloading:

```bash
npm run dev
```
or
```bash
yarn dev
```

The application will be available at [http://localhost:3000](http://localhost:3000)

#### Production Build

To build the project for production:

```bash
npm run build
```
or
```bash
yarn build
```

#### Start Production Server

To start the production server:

```bash
npm run start
```
or
```bash
yarn start
```

### Code Quality

#### Linting

To check for linting errors:

```bash
npm run lint
```

To automatically fix linting errors:

```bash
npm run lint:fix
```

## 📁 Project Structure

```
d-block-poc/
├── components/
│   └── d-block-script/
│       └── index.tsx          # D-Block script component
├── hooks/
│   └── useClientRendering.ts  # Client-side rendering hook
├── pages/
│   ├── _app.tsx              # Next.js app component
│   └── index.tsx             # Home page
├── public/                   # Static assets
├── styles/
│   ├── globals.css           # Global styles
│   └── Home.module.css       # Home page styles
├── next.config.js            # Next.js configuration
├── tsconfig.json            # TypeScript configuration
├── package.json             # Project dependencies and scripts
└── README.md               # Project documentation
```

## 🛠️ Technologies Used

- **Next.js 15.4.4** - React framework for production
- **React 18.3.1** - JavaScript library for building user interfaces
- **TypeScript 4.1.3** - Typed superset of JavaScript
- **ESLint** - Code linting and formatting

## 🎯 Features

- **D-Block Script Integration** - Custom component for D-Block functionality
- **Client-Side Rendering Hook** - Ensures proper hydration and client-side rendering
- **TypeScript Support** - Full type safety throughout the application
- **ESLint Configuration** - Code quality and consistency
- **Next.js 15** - Latest features and optimizations

## 📝 Development Notes

- The project uses Next.js with TypeScript for type safety
- Client-side rendering is handled through a custom hook to prevent hydration issues
- ESLint is configured for code quality and consistency
- Telemetry is disabled for privacy

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is a proof of concept and is available for educational and demonstration purposes.

---

For any questions or issues, please open an issue on the GitHub repository.