import React from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.tsx'
// import { SidebarProvider, SidebarTrigger } from './components/ui/sidebar.tsx'
// import { AppSidebar } from './components/app-sidebar.tsx'
// import Navbar from './components/navbar.tsx'
import { IntlProviderWrapper } from './i18n/intlProviderWrapper.tsx'
// import { BrowserRouter, Route, Routes } from 'react-router-dom'
// import Strategy from './modules/Strategy/Strategy.tsx'
// import UserDetails from './modules/Users/UserDetails.tsx'
// import CustomerTrips from './modules/CustomerTrips/CustomerTrips.tsx'
// import Users from './modules/Users/Users.tsx'
// import CustomerChannels from './modules/CustomerTrips/CustomerTripsCategories/CustomerChannels.tsx'
// import CustomerPersonalities from './modules/CustomerTrips/CustomerTripsCategories/CustomerPersonalities.tsx'
// import CustomerStakeholder from './modules/CustomerTrips/CustomerTripsCategories/CustomerStakeholder.tsx'
// import CustomerPains from './modules/CustomerTrips/CustomerTripsCategories/CustomerPains.tsx'
// import CustomerKeyPerformance from './modules/CustomerTrips/CustomerTripsCategories/CustomerKeyPerformance.tsx'
// import CustomerIdeas from './modules/CustomerTrips/CustomerTripsCategories/CustomerIdeas.tsx'
// import CustomerVisions from './modules/CustomerTrips/CustomerTripsCategories/CustomerVisions.tsx'
import { createRouter, RouterProvider } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen.ts'

const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
  interface Register { router: typeof router }
}
createRoot(document.getElementById('root')!).render(
  
  <React.StrictMode>
    <IntlProviderWrapper>
      
      <RouterProvider router={router} />
      {/* <BrowserRouter>
        <SidebarProvider>
          <div className='flex min-h-screen w-full'>
            <div className='sidebar-desktop max-xl:hidden'>
              <AppSidebar/> 
            </div>
            <main className='w-full flex-1'>      
              <Navbar/>
              <Routes>
                <Route path="/" element={<Strategy />} />
                <Route path="/users" element={<Users />} />
                <Route path="/users/userDetails" element={<UserDetails />} />
                <Route path="/Customer-Trip" element={<CustomerTrips/>}/>
                <Route path="/Customer-Trip/CustomerPersonalities" element={<CustomerPersonalities/>}/>
                <Route path="/Customer-Trip/Stakeholders" element={<CustomerStakeholder/>}/>
                <Route path="/Customer-Trip/Channels" element={<CustomerChannels/>}/>
                <Route path="/Customer-Trip/PainPoints" element={<CustomerPains/>}/>
                <Route path="/Customer-Trip/keyPerformance" element={<CustomerKeyPerformance/>}/>
                <Route path="/Customer-Trip/Ideas" element={<CustomerIdeas/>}/>
                <Route path="/Customer-Trip/Visions" element={<CustomerVisions/>}/>
              </Routes>
            </main>
          </div>
        </SidebarProvider>
      </BrowserRouter> */}
      
    </IntlProviderWrapper>
  </React.StrictMode>,
)
