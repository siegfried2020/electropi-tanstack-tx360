import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger} from "@/components/ui/dropdown-menu"
import { DropdownMenuLabel } from "@radix-ui/react-dropdown-menu";
import { ChevronDown, ChevronUp, Globe, LogOut, Settings, User } from "lucide-react";
import { useState } from "react";
import { FormattedMessage } from "react-intl";

export default function DropdownProfile() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  return (
  <DropdownMenu>
    <DropdownMenuTrigger onClick={() => setIsCollapsed(!isCollapsed)} className="flex items-center gap-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors outline-none">
      <h4 className="bg-[rgba(153,163,175)] p-2 px-3 rounded-full text-white">M</h4>
      <div className="flex flex-col justify-start items-start">
        <h5 className="text-[rgb(157,156,156)] text-[12px]"><FormattedMessage id="nav.profileHello"/></h5>
        <h1 className="text-[14px] me-1">Mahmoud</h1>
      </div>
      {!isCollapsed ? <ChevronDown size={20} /> : <ChevronUp size={20} />}
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end" sideOffset={10}  >
      <DropdownMenuLabel><FormattedMessage id="navbar.ProfileAccount"/></DropdownMenuLabel>
      <DropdownMenuSeparator/>
      <DropdownMenuItem className="me-1">
        <User className=""/>
        <FormattedMessage id="navbar.profile"/>
      </DropdownMenuItem>

      <DropdownMenuItem className="me-1">
        <Settings className=""/>
        <FormattedMessage id="navbar.profileSettings"/>
      </DropdownMenuItem>

      <DropdownMenuItem className="me-1">
        <LogOut className=""/>
        LogOut
      </DropdownMenuItem>

    </DropdownMenuContent>
  </DropdownMenu>);
}