import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger} from "@/components/ui/dropdown-menu"
import { useLocale } from "@/i18n/intlProviderWrapper";
import { DropdownMenuLabel } from "@radix-ui/react-dropdown-menu";
import { ChevronDown, ChevronUp, Globe, LogOut, Settings, User } from "lucide-react";
import { useState } from "react";
import { FormattedMessage } from "react-intl";

export default function DropdownProfile() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { locale } = useLocale();
  const isRTL = locale === 'ar';
  return (
  <DropdownMenu>
    <DropdownMenuTrigger onClick={() => setIsCollapsed(!isCollapsed)} className="flex items-center gap-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors outline-none">
      <h4 className="bg-[rgba(153,163,175)] p-2 px-3 rounded-full text-[12px] text-white">M</h4>
      <div className="flex flex-col justify-start items-start max-md:sr-only">
        <h5 className="text-[rgb(157,156,156)] text-[12px] "><FormattedMessage id="nav.profileHello"/></h5>
        <h1 className="text-[14px] me-1">Mahmoud</h1>
      </div>
      <ChevronDown className="max-md:hidden" size={20} /> 
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end" sideOffset={10}  >
      <DropdownMenuLabel><FormattedMessage id="nav.profileAccount"/></DropdownMenuLabel>
      <DropdownMenuSeparator/>
      <DropdownMenuItem className={`${isRTL ? "text-end":'text-start'}`}>
        <User className={`${isRTL ? "hidden":''}`}/>
        <FormattedMessage id="nav.profile"/>
        <User className={`${isRTL ? "":"hidden"}`}/>
      </DropdownMenuItem>

      <DropdownMenuItem className={`${isRTL ? "justify-end":'text-start'}`}>
        <Settings className={`${isRTL ? "hidden":''}`}/>
        <FormattedMessage id="nav.profileSettings"/>
        <Settings className={`${isRTL ? "":"hidden"}`}/>
      </DropdownMenuItem>

      <DropdownMenuItem className={`${isRTL ? "text-end":'text-start'}`}>
        <LogOut className={`${isRTL ? "hidden":''}`}/>
        <FormattedMessage id="nav.profileLogOut"/>
        <LogOut className={`${isRTL ? "": "hidden"}`}/>
      </DropdownMenuItem>

    </DropdownMenuContent>
  </DropdownMenu>);
}