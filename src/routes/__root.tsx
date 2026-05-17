import * as React from 'react'
import { Outlet, createRootRoute } from '@tanstack/react-router'
import { SidebarProvider } from '@/components/ui/sidebar'
import { AppSidebar } from '@/components/app-sidebar'
import Navbar from '@/components/navbar'
import { OnboardingProvider } from '@/context/OnboardingContext';
export const Route = createRootRoute({
  component: ()=>(
    <React.Fragment>
      <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <div className="sidebar-desktop max-xl:hidden">
          <AppSidebar />
        </div>
        <main className="w-full flex-1">
          <Navbar />
          <OnboardingProvider>
            <Outlet /> {/* ← child routes render here */}
          </OnboardingProvider>
        </main>
      </div>
    </SidebarProvider>
    </React.Fragment>
  ),
  notFoundComponent: () => (
    <div className="flex items-center justify-center min-h-screen">
      <h1>404 - Page Not Found</h1>
    </div>
  ),
})


