import React, { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { SidebarProvider, SidebarTrigger } from './components/ui/sidebar.tsx'
import { AppSidebar } from './components/app-sidebar.tsx'
import Navbar from './components/navbar.tsx'
import { IntlProviderWrapper } from './i18n/intlProviderWrapper.tsx'


createRoot(document.getElementById('root')!).render(
  
  <React.StrictMode>
    <IntlProviderWrapper>
      <SidebarProvider>
        <div className='flex min-h-screen w-full'>
          <div className='sidebar-desktop max-lg:hidden'>
            <AppSidebar/> 
          </div>
          {/* <SidebarTrigger className='-translate-x-3 '/> */}
          <main className='w-full flex-1'>
            
            <Navbar/>
            <App />
          </main>
        </div>
      </SidebarProvider>
    </IntlProviderWrapper>
  </React.StrictMode>,
)
