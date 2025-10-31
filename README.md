# Ask BBC

This is a Next.js application that provides a trusted Q&A and companion bot experience, with content grounded in BBC's journalism and archives. It is built with Next.js, TypeScript, Tailwind CSS, ShadCN UI, and Genkit for AI capabilities.

## Getting Started

To get the application running on your local machine, follow these steps.

### Prerequisites

- Node.js (v18 or later recommended)
- npm

### Installation

1.  **Install dependencies:**
    Open your terminal and navigate to the project's root directory. Then, run the following command to install the necessary packages:

    ```bash
    npm install
    ```

### Running the Application

This project consists of two main parts: the Next.js frontend and the Genkit AI flows backend. You will need to run both for the application to function fully. It's recommended to run them in two separate terminal windows.

1.  **Run the Next.js App:**
    This command starts the web application.

    ```bash
    npm run dev
    ```

    The application will be available at `http://localhost:9002`.

2.  **Run the Genkit Flows:**
    This command starts the Genkit development server, which runs the AI logic for the application.

    ```bash
    npm run genkit:watch
    ```

    This will start the Genkit flows and watch for any changes you make to the flow files.

Once both are running, you can access the application in your browser and use the Q&A and Companion Bot features.