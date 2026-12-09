import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import 'bootstrap/dist/css/bootstrap.min.css';

import App from './App.jsx'
import { AuthProvider } from './context/AuthContext.jsx';
import { SaveProvider } from './context/SaveContext.jsx';
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <QueryClientProvider client={queryClient}>
            <AuthProvider>
                <SaveProvider>
                    <App />
                </SaveProvider>
            </AuthProvider>
        </QueryClientProvider>
    </StrictMode>,
)