import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ThemeToggle from './components/ThemeToggle';

function App() {
    return (
        <BrowserRouter>
            <div className="container mt-4">
                <div className="d-flex justify-content-end mb-3">
                    <ThemeToggle />
                </div>
                <Routes>
                    <Route path="/" element={<h1>Welcome to the Plantilla Fullstack App!</h1>} />
                </Routes>
            </div>
        </BrowserRouter>
    )
}

export default App;
