import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import {BrowserRouter} from "react-router-dom";
import {AuthProvider} from "@/providers/AuthContext.tsx";
import AuthProviderComp from "@/providers/AuthProviderComp.tsx";

createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <AuthProvider>
        <AuthProviderComp>
          <BrowserRouter>
            <App/>
          </BrowserRouter>
        </AuthProviderComp>
      </AuthProvider>
    </StrictMode>,
)
