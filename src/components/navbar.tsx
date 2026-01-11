import { Bell, Search } from 'lucide-react';
import logo from '../assets/saudi-logo.svg'
import DropdownLaguage from './Dropdown-Language';
import DropdownProfile from './Dropdown-Profile';
import { FormattedMessage, useIntl } from 'react-intl';
import { useLocale } from '@/i18n/intlProviderWrapper';


export default function Navbar() {
  const intl = useIntl();
  const { locale } = useLocale();
  const isRTL = locale === 'ar';
  
  return (
    <div className='w-full p-5'>
      <div className='flex items-center gap-4 w-full'>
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
          <Search className="text-gray-400 md:hidden" />
          <div className='py-1 px-4 border max-md:hidden border-[rgb(199,199,199)] rounded-xl flex items-center max-w-md w-full'>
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

// import { Bell, Search } from 'lucide-react';
// import logo from '../assets/saudi-logo.svg'
// import DropdownLaguage from './Dropdown-Language';
// import DropdownProfile from './Dropdown-Profile';
// import { FormattedMessage, useIntl } from 'react-intl';
// // import { useLocale } from '@/i18n/IntlProviderWrapper';
// import { useLocale } from '@/i18n/intlProviderWrapper';
// import {
//   NavigationMenu,
//   NavigationMenuItem,
//   NavigationMenuList,
// } from "@/components/ui/navigation-menu"

// export default function Navbar() {
//   const intl = useIntl();
//   const { locale } = useLocale();
//   const isRTL = locale === 'ar';
  
//   return (
//     <NavigationMenu className='p-5 w-full'>
//       <div className='grid grid-cols-3 gap-4 items-center w-full'>
//         {/* Logo Section */}
//         <NavigationMenuList className={isRTL ? 'justify-end' : 'justify-start'}>
//           <NavigationMenuItem className="flex flex-row gap-5 items-center">
//             <img src={logo} alt="Entity Logo" className='w-12 h-12' />
//             <div className="text-start">
//               <h5 className="text-sm font-semibold">
//                 <FormattedMessage id="nav.entity.arabic" defaultMessage="شعار الجهة" />
//               </h5>
//               <h5 className="text-xs text-gray-600">
//                 <FormattedMessage id="nav.entity.english" defaultMessage="Entity Logo" />
//               </h5>
//             </div>
//           </NavigationMenuItem>
//         </NavigationMenuList>
        
//         {/* Search Bar - Center */}
//         <NavigationMenuList className='flex justify-center'>
//           <NavigationMenuItem className='py-1 px-4 border border-[rgb(199,199,199)] rounded-xl flex items-center max-w-md w-full'>
//             <Search className="text-gray-400" />
//             <input 
//               type="search" 
//               placeholder={intl.formatMessage({ 
//                 id: 'nav.search.placeholder',
//                 defaultMessage: 'ابحث عن استراتيجية...'
//               })} 
//               className='py-2 px-4 border-0 outline-none w-full bg-transparent' 
//             />
//           </NavigationMenuItem>
//         </NavigationMenuList>
        
//         {/* Actions */}
//         <NavigationMenuList className={`flex items-center gap-4 ${isRTL ? 'justify-start' : 'justify-end'}`}>
//           <NavigationMenuItem className='flex items-center gap-4 px-4 border-s border-e border-gray-200'>
//             <div className="relative">
//               <Bell className='w-5 h-5 text-gray-600'/>
//               <span className="absolute -top-1 -end-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
//                 3
//               </span>
//             </div>
//             <DropdownLaguage/>  
//           </NavigationMenuItem>
          
//           <NavigationMenuItem className='ps-6'>
//             <DropdownProfile/>
//           </NavigationMenuItem>
//         </NavigationMenuList>
//       </div>
//     </NavigationMenu>
//   );
// }