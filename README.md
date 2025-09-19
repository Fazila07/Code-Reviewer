# Code Reviewer

A web application that allows users to input code, send it to an AI backend for review, and display the feedback with syntax highlighting.

## Features

- Live code editor with syntax highlighting
- AI-powered code review via backend API
- Markdown rendering for review feedback

## Technologies Used

- React (frontend)
- Vite (development server)
- react-simple-code-editor (code editor)
- prismjs & rehype-highlight (syntax highlighting)
- react-markdown (markdown rendering)
- Express (backend)
- axios (HTTP requests)
- dotenv, cors (backend utilities)

## Getting Started

### Prerequisites

- Node.js and npm installed

### Installation

#### 1. Clone the repository

```sh
git clone <your-repo-url>
cd code reviewer
```

#### 2. Install backend dependencies

```sh
cd backend
npm install
```

#### 3. Install frontend dependencies

```sh
cd frontend
npm install
```

### Running the Application

#### 1. Start the backend server

```sh
cd backend
npm start
```

#### 2. Start the frontend development server

```sh
cd frontend
npm run dev
```

- Frontend will run on [http://localhost:5173](http://localhost:5173) (or another port if 5173 is busy)
- Backend will run on [http://localhost:3000](http://localhost:3000)

## Usage

1. Enter your code in the editor.
2. Click the **Review** button.
3. View the AI-generated feedback on the right.

## API

- **POST** `/api/ai/get-review`
  - Request body: `{ "code": "<your code here>" }`
  - Response: AI-generated review (string or markdown)

## License

MIT
