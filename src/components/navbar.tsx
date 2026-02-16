'use client'
import { Bell, Headphones, Heart, Network, PlugIcon, Search, Settings } from 'lucide-react';
import logo from '../assets/saudi-logo.svg'
import DropdownLaguage from './Dropdown-Language';
import DropdownProfile from './Dropdown-Profile';
import { FormattedMessage, useIntl } from 'react-intl';
import { useLocale } from '@/i18n/intlProviderWrapper';
import MobileSearch from './mobileSearch';
import { useState } from 'react';
import { MdOutlineRoute } from 'react-icons/md';
import { BiNetworkChart } from 'react-icons/bi';
import { AppSidebar } from './app-sidebar';


export default function Navbar() {
  const intl = useIntl();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { locale } = useLocale();
  const isRTL = locale === 'ar';

  return (
    <div className='w-full p-5 border-b border-[rgba(229,231,235)]'>
      <div className='flex items-center gap-4 w-full'>
        <div className='xl:hidden'>
          <AppSidebar/>
        </div>
        

        {/* Logo Section - Will automatically move based on dir */}
        <div className="flex items-center gap-5">
          <img src={logo} alt="Entity Logo" className='w-12 h-12' />
          <div className="text-start">
            <h5 className="text-sm font-semibold max-md:hidden">
              <FormattedMessage id="nav.entity.arabic" defaultMessage="شعار الجهة" />
            </h5>
            <h5 className="text-xs text-gray-600 max-md:hidden">
              <FormattedMessage id="nav.entity.english" defaultMessage="Entity Logo" />
            </h5>
          </div>
        </div>
        
        {/* Search Bar - Center */}
        <div className='flex-1 flex justify-end'>
          <MobileSearch/>
          <div className='py-1 px-4 border max-lg:hidden border-[rgb(199,199,199)] rounded-xl flex items-center max-w-md w-full'>
            <Search className="text-gray-400" />
            <input 
              type="search" 
              placeholder={intl.formatMessage({ 
                id: 'nav.search.placeholder',
                defaultMessage: 'ابحث عن استراتيجية...'
              })} 
              className='py-2 px-4 border-0 outline-none w-full bg-transparent' 
            />
          </div>
        </div>
        
        {/* Actions - Will automatically move based on dir */}
        <div className='flex items-center gap-x-2 lg:gap-4'>
          <div className='flex items-center md:gap-4 md:px-4 md:border-s md:border-e border-gray-200'>
            <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Bell className='w-5 h-5 text-gray-600'/>
            <span className="absolute top-1 end-1 bg-red-500 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center font-semibold">
              3
            </span>
          </button>
            <DropdownLaguage/>  
          </div>
          
          <div className=''>
            <DropdownProfile/>
          </div>
        </div>
      </div>
    </div>
  );
}


//   const menuItems = [
//   {
//     key: 1,
//     title: "sidebar.Strategy",
//     icon: BiNetworkChart,
//     url: "/organizational-structure",
//   },
//   { 
//     key: 2,
//     title: "sidebar.Organizational",
//     icon: Network,
//     url: "/الهيكل التنظيمي",
//   },
//   {
//     key: 3,
//     title: "sidebar.Customer",
//     icon: MdOutlineRoute,
//     url: "/excellence-program",
//   },
//   {
//     key: 4,
//     title: "sidebar.Integration",
//     icon: PlugIcon,
//     url: "/system-integration",
//   },
//   {
//     key: 5,
//     title: "sidebar.Corperate",
//     icon: Heart,
//     url: "/organizational-culture",
//   },
//   {
//     key: 6,
//     title: "sidebar.General",
//     icon: Settings,
//     url: "/general-settings",
//   }
// ]

// const menuItems2 = [
//   {
//     key: 1,
//     title: "sidebar.Privacy",
//     url: "/system-integration",
//   },
//   {
//     key: 2,
//     title: "sidebar.Terms",
//     url: "/system-integration",
//   },
//   {
//     key: 3,
//     title: "sidebar.Questions",
//     url: "/system-integration",
//   },
// ]



{/* Mobile menu */}
        {/* <div className="lg:hidden">

          <button
              className="shrink-0 lg:hidden text-[var(--navbar-button)] focus:outline-none p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>

          
        </div>
        <div
        className={`
        lg:hidden mt-4 absolute top-20 left-0 w-full z-50
        backdrop-blur-sm bg-[#ffffff] border border-white/20 rounded-xl 
        p-4 sm:p-6 shadow-lg
        transition-all duration-300 ease-in-out origin-top
        ${
          isMenuOpen
            ? "opacity-100 scale-y-100 translate-y-0"
            : "opacity-0 scale-y-95 -translate-y-2 pointer-events-none h-0 overflow-hidden p-0 mt-0"
        }
      `}
      >
        <div className="flex flex-col gap-2 sm:gap-4 mb-2">
          {menuItems.map((item) => {
            
            return (
              <a
                key={item.key}
                href={item.url}
                className={`text-base flex gap-x-2 sm:text-lg font-extralight transition hover:text-blue-400 px-3 py-2 rounded-full`}
                onClick={() => setIsMenuOpen(false)}
                suppressHydrationWarning
              >
                <item.icon className='w-5 h-5'/>
                <FormattedMessage id={item.title} />
              </a>
            );
          })}
          <a href="/" className='text-base flex gap-x-2 sm:text-lg font-extralight transition hover:text-blue-400 px-3 py-2 rounded-full'>
            <Headphones/>
            <span>
              <FormattedMessage id="sidebar.Contact" />
            </span>
          </a>
        </div>

        <div className="flex flex-col gap-3 pt-4 border-t border-t-white/20">
          {menuItems2.map((item) => (
            <a href={item.url} className='text-base flex gap-x-2 sm:text-lg font-extralight transition hover:text-blue-400 px-3 py-2 rounded-full'>
              <FormattedMessage id={item.title} />
            </a>
          ))
          }
        </div>
      </div> */}