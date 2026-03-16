import { Award, ChevronLeft, ChevronRight, FileText, Headphones, Heart, HelpCircle, Menu, Network, PlugIcon, Puzzle, Settings, Shield, User, Users } from "lucide-react"
import { BiNetworkChart } from 'react-icons/bi'
import { MdOutlineRoute } from 'react-icons/md'
import TX from '../assets/TX360.svg'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Button } from "./ui/button"
import { useState } from "react"
import { FormattedMessage, useIntl } from "react-intl"
import { useLocale } from "@/i18n/intlProviderWrapper"
import { Link } from "@tanstack/react-router"
import { ErrorBoundary } from 'react-error-boundary';

function ErrorFallback({ error, resetErrorBoundary }: any) {
  return (
    <div className="flex items-center justify-center min-h-screen bg-[rgba(23,37,84,1)] text-white">
      <div className="text-center p-6">
        <h2 className="text-xl font-bold mb-2">
          <FormattedMessage id="error.title" defaultMessage="Something went wrong" />
        </h2>
        <p className="text-sm text-[rgba(245,245,245,0.6)] mb-4">{error.message}</p>
        <button
          onClick={resetErrorBoundary}
          className="px-4 py-2 bg-[rgba(0,207,138,1)] rounded hover:bg-[rgba(0,207,138,0.8)]"
        >
          <FormattedMessage id="error.retry" defaultMessage="Try again" />
        </button>
      </div>
    </div>
  );
}
// Menu items.
const menuItems = [
  {
    title: "sidebar.Strategy",
    icon: BiNetworkChart,
    url: "/",
  },
  {
    title: "sidebar.Organizational",
    icon: Network,
    url: "/",
  },
  {
    title: "sidebar.UserManagement",
    icon: Users,
    url: "/Users",
  },
  {
    title: "sidebar.Customer",
    icon: MdOutlineRoute,
    url: "/CustomerTrips",
  },
  {
    title: "sidebar.Integration",
    icon: PlugIcon,
    url: "/system-integration",
  },
  {
    title: "sidebar.Corperate",
    icon: Heart,
    url: "/organizational-culture",
  },
  {
    title: "sidebar.General",
    icon: Settings,
    url: "/general-settings",
  }
]

const menuItems2 = [
  {
    title: "sidebar.Privacy",
    url: "/system-integration",
  },
  {
    title: "sidebar.Terms",
    url: "/system-integration",
  },
  {
    title: "sidebar.Questions",
    url: "/system-integration",
  },
]

// Separate the sidebar content into its own component for reuse
function SidebarContentComponent({ isCollapsed, setActiveItem, onItemClick }: { 
  isCollapsed: boolean, 
  setActiveItem: (url: string) => void,
  onItemClick?: () => void 
}) {
  return (
    <>
      <SidebarContent className="px-0">
        <SidebarGroup className="px-0 py-5 gap-y-4">
          <SidebarGroupLabel className="p-5">
            <img src={TX} alt="TXhello" />
          </SidebarGroupLabel>
          <SidebarSeparator className="bg-[rgba(255,255,255,0.1)]"/>
          
          <SidebarContent className="pe-10">
            <SidebarMenu className="text-[rgba(255,255,255,0.8)] text-[14px] gap-5">
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    asChild 
                    onClick={() => {
                      setActiveItem(item.url);
                      onItemClick?.();
                    }} 
                    className="hover:bg-[rgba(0,207,138,1)]"
                  >
                    <Link to={item.url}>
                      <item.icon />
                      <FormattedMessage id={item.title} />
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
        </SidebarGroup>
        
        <SidebarSeparator className="bg-[rgba(255,255,255,0.1)]"/>
        
        <SidebarMenu className="text-[rgba(245,245,245,0.6)] text-[14px] gap-y-5">
          {!isCollapsed && menuItems2.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton 
                className="hover:bg-[rgba(245,245,245,0.1)] hover:text-white" 
                asChild
              >
                <a href={item.url} onClick={onItemClick}>
                  <FormattedMessage id={item.title} />
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
          
          <SidebarMenuItem>
            <SidebarMenuButton 
              className="hover:bg-[rgba(245,245,245,0.1)] hover:text-white" 
              asChild
            >
              <a href="/" onClick={onItemClick}>
                <Headphones/>
                <span>
                  <FormattedMessage id="sidebar.Contact" />
                </span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      
      <SidebarSeparator className="bg-[rgba(255,255,255,0.1)]"/>
      
      {!isCollapsed ? (
        <SidebarFooter className="text-[10px] text-center text-[rgba(245,245,245,0.6)]">
          <p>TX360 Platform © 2025</p>
        </SidebarFooter>
      ) : (
        <SidebarFooter className="text-[10px] text-[rgba(245,245,245,0.6)]">
          <p>©2025</p>
        </SidebarFooter>
      )}
    </>
  );
}

export function AppSidebar() {
  const intl = useIntl();
  const [activeItem, setActiveItem] = useState('/org-structure');
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { locale } = useLocale();
  const isRTL = locale === 'ar';
  
  return (
    <ErrorBoundary FallbackComponent={ErrorFallback}
      onReset={() => {
        // Reset app state here if needed
        setActiveItem('/');
        setMobileOpen(false);
      }}>
    <div>
      {/* Mobile Menu Button */}
      <Button
        variant="outline"
        size="icon"
        className="xl:hidden"
        onClick={() => setMobileOpen(true)}
      >
        <Menu className="h-5 w-5" />
      </Button>

      {/* Mobile Sidebar (Sheet) */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent 
          side={isRTL ? "right" : "left"} 
          className="p-0 w-[230px] bg-[rgba(23,37,84,1)] border-0 [&>button]:hidden"
        >
          <Sidebar className="border-0 min-h-screen" collapsible="none">
            <SidebarContentComponent 
              isCollapsed={false}
              setActiveItem={setActiveItem}
              onItemClick={() => setMobileOpen(false)}
            />
          </Sidebar>
        </SheetContent>
      </Sheet>

      {/* Desktop Sidebar */}
      <div className="relative max-xl:hidden">
        <Sidebar collapsible="icon" className="z-0" side={isRTL ? "right" : "left"}>
          <SidebarContentComponent 
            isCollapsed={isCollapsed}
            setActiveItem={setActiveItem}
          />
        </Sidebar>
        
        {/* Desktop collapse trigger button */}
        <button
          className="absolute top-4 -end-4 bg-white rounded-full p-1 border border-[rgba(229,231,235)]
          shadow-[0_2px_4px_-2px_rgba(0,0,0,0.1),0_4px_6px_-1px_rgba(0,0,0,0.1)] z-50 transition-all"
        >
          <SidebarTrigger onClick={() => setIsCollapsed(!isCollapsed)}/> 
        </button>
      </div>
    </div>
    </ErrorBoundary>
  )
}

// import { Award, ChevronLeft, ChevronRight, FileText, Headphones, Heart, HelpCircle, Network, PlugIcon, Puzzle, Settings, Shield } from "lucide-react"
// import { BiNetworkChart } from 'react-icons/bi'
// import { MdOutlineRoute } from 'react-icons/md'
// import TX from '../assets/TX360.svg'
// import closed_TX from '../assets/closed-TX360.svg'
// import {
//   Sidebar,
//   SidebarContent,
//   SidebarFooter,
//   SidebarGroup,
//   SidebarGroupContent,
//   SidebarGroupLabel,
//   SidebarMenu,
//   SidebarMenuButton,
//   SidebarMenuItem,
//   SidebarRail,
//   SidebarSeparator,
//   SidebarTrigger,
//   useSidebar,
// } from "@/components/ui/sidebar"
// import { Button } from "./ui/button"
// import { useState } from "react"
// import { FormattedMessage, useIntl } from "react-intl"
// import { useLocale } from "@/i18n/intlProviderWrapper"
 
// // Menu items.
// const menuItems = [
//   {
//     title: "sidebar.Strategy",
//     icon: BiNetworkChart,
//     url: "/organizational-structure",
//   },
//   {
//     title: "sidebar.Organizational",
//     icon: Network,
//     url: "/الهيكل التنظيمي",
//   },
//   {
//     title: "sidebar.Customer",
//     icon: MdOutlineRoute,
//     url: "/excellence-program",
//   },
//   {
//     title: "sidebar.Integration",
//     icon: PlugIcon,
//     url: "/system-integration",
//   },
//   {
//     title: "sidebar.Corperate",
//     icon: Heart,
//     url: "/organizational-culture",
//   },
//   {
//     title: "sidebar.General",
//     icon: Settings,
//     url: "/general-settings",
//   }
// ]

// const menuItems2 = [
//   {
//     title: "sidebar.Privacy",
//     url: "/system-integration",
//   },
//   {
//     title: "sidebar.Terms",
//     url: "/system-integration",
//   },
//   {
//     title: "sidebar.Questions",
//     url: "/system-integration",
//   },
// ]

// export function AppSidebar() {
//   const intl = useIntl();
//   const [activeItem, setActiveItem] = useState('/org-structure');
//   const [isCollapsed, setIsCollapsed] = useState(false);
//   const { locale } = useLocale();
//   const isRTL = locale === 'ar';
//   return (
//     <div className="relative max-xl:hidden">
//       <Sidebar collapsible="icon" className="z-0 " side={isRTL ? "right" : "left"}>
//         <SidebarContent className="px-0">
//           <SidebarGroup className="px-0 py-5 gap-y-4">
//             <SidebarGroupLabel className="p-5">
              
//               <img src={TX} alt="TXhello" />
              
//             </SidebarGroupLabel>
//             <SidebarSeparator className="bg-[rgba(255,255,255,0.1)]"/>
            
//             <SidebarContent className="pe-10"> {/* Changed pr-10 to pe-10 */}
//               <SidebarMenu className="text-[rgba(255,255,255,0.8)] text-[14px] gap-5">
//                 {menuItems.map((item) => (
//                   <SidebarMenuItem key={item.title}>
//                     <SidebarMenuButton 
//                       asChild 
//                       onClick={() => setActiveItem(item.url)} 
//                       className="hover:bg-[rgba(0,207,138,1)]"
//                     >
//                       <a href={item.url}>
//                         <item.icon />
//                         <FormattedMessage id={item.title} />
//                       </a>
//                     </SidebarMenuButton>
//                   </SidebarMenuItem>
//                 ))}
//               </SidebarMenu>
//             </SidebarContent>
//           </SidebarGroup>
          
//           <SidebarSeparator className="bg-[rgba(255,255,255,0.1)]"/>
          
//           <SidebarMenu className="text-[rgba(245,245,245,0.6)] text-[14px] gap-y-5">
//             {!isCollapsed && menuItems2.map((item) => (
//               <SidebarMenuItem key={item.title}>
//                 <SidebarMenuButton 
//                   className="hover:bg-[rgba(245,245,245,0.1)] hover:text-white" 
//                   asChild
//                 >
//                   <a href={item.url}>
//                     <FormattedMessage id={item.title} />
//                   </a>
//                 </SidebarMenuButton>
//               </SidebarMenuItem>
//             ))}
            
//             <SidebarMenuItem>
//               <SidebarMenuButton 
//                 className="hover:bg-[rgba(245,245,245,0.1)] hover:text-white" 
//                 asChild
//               >
//                 <a href="/">
//                   <Headphones/>
//                   <span>
//                     <FormattedMessage id="sidebar.Contact" />
//                   </span>
//                 </a>
//               </SidebarMenuButton>
//             </SidebarMenuItem>
//           </SidebarMenu>
//         </SidebarContent>
        
//         <SidebarSeparator className="bg-[rgba(255,255,255,0.1)]"/>
        
//         {!isCollapsed ? (
//           <SidebarFooter className="text-[10px] text-center text-[rgba(245,245,245,0.6)]">
//             <p>TX360 Platform © 2025</p>
//           </SidebarFooter>
//         ) : (
//           <SidebarFooter className="text-[10px] text-[rgba(245,245,245,0.6)]">
//             <p>©2025</p>
//           </SidebarFooter>
//         )}
//       </Sidebar>
      
//       {/* RTL-aware trigger button */}
//       <button
//         className="max-md:hidden absolute top-4 -end-4 bg-white rounded-full p-1 border border-[rgba(229,231,235)]
//         shadow-[0_2px_4px_-2px_rgba(0,0,0,0.1),0_4px_6px_-1px_rgba(0,0,0,0.1)] z-50 transition-all"
//       >
//         <SidebarTrigger onClick={() => setIsCollapsed(!isCollapsed)}/> 
//       </button>
//     </div>
//   )
// }