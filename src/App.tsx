import { useEffect, useState } from 'react'
import { BrowserRouter, createBrowserRouter, Route, RouterProvider, Routes } from "react-router-dom";
import './App.css'
import { FormattedMessage, useIntl } from 'react-intl'
import { useLocale } from './i18n/intlProviderWrapper'
import Strategy from './modules/Strategy/Strategy'
import MasterLayout from './modules/shared/MasterLayout';
import Users from './modules/Users/Users';
import UserDetails from './modules/Users/UserDetails';
import CustomerTrips from './modules/CustomerTrips/CustomerTrips';


function App() {
  // const [isView, setIsView] = useState('grid');
  const { locale } = useLocale();
  const isRTL = locale === 'ar';
  const intl = useIntl();
 
  return (
    <BrowserRouter>
        <Routes>
          <Route path="/" element={<Strategy />} />
          <Route path="/users" element={<Users />} />
          <Route path="/users/userDetails" element={<UserDetails />} />
          <Route path="/Customer-Trip" element={<CustomerTrips/>}/>
          {/* <Route path="/Customer-Trip/" element={<CustomerTrips/>}/> */}
          
        </Routes>
      
    </BrowserRouter>
  )
}



export default App
