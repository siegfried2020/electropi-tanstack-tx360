'use client'
import * as React from 'react';
import { Search } from 'lucide-react';
import { useIntl } from 'react-intl';
import { useLocation } from '@tanstack/react-router';

import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { useSearch } from '@/context/SearchContext';
import { getSearchTarget } from '@/lib/search-target';

export default function MobileSearch() {
  const [open, setOpen] = React.useState(false);
  const { query, setQuery } = useSearch();
  const intl = useIntl();
  const location = useLocation();

  const target = getSearchTarget(location.pathname);
  const placeholder = intl.formatMessage(
    { id: 'nav.search.placeholder', defaultMessage: 'Search for {target}...' },
    {
      target: intl.formatMessage({
        id: `nav.search.target.${target}`,
        defaultMessage: target,
      }),
    }
  );

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="search"
          aria-expanded={open}
          className="min-w-10 justify-end shadow-none lg:hidden"
        >
          <Search className="text-gray-400" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-72 p-2" align="end">
        <div className="flex items-center gap-2 border border-[rgb(199,199,199)] rounded-md px-2">
          <Search className="w-4 h-4 text-gray-400" />
          <input
            autoFocus
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            className="py-2 outline-none w-full bg-transparent text-sm"
          />
        </div>
      </PopoverContent>
    </Popover>
  );
}




















// "use client"

// import * as React from "react"
// import { Check, ChevronsUpDown, Search } from "lucide-react"

// import { cn } from "@/lib/utils"
// import { Button } from "@/components/ui/button"
// import {
//   Command,
//   CommandEmpty,
//   CommandGroup,
//   CommandInput,
//   CommandItem,
//   CommandList,
// } from "@/components/ui/command"
// import {
//   Popover,
//   PopoverContent,
//   PopoverTrigger,
// } from "@/components/ui/popover"

// const frameworks = [
//   {
//     value: "next.js",
//     label: "Next.js",
//   },
//   {
//     value: "sveltekit",
//     label: "SvelteKit",
//   },
//   {
//     value: "nuxt.js",
//     label: "Nuxt.js",
//   },
//   {
//     value: "remix",
//     label: "Remix",
//   },
//   {
//     value: "astro",
//     label: "Astro",
//   },
// ]



// export default function MobileSearch() {
//   const [open, setOpen] = React.useState(false);
//   const [value, setValue] = React.useState("");
//   return (
//     <Popover open={open} onOpenChange={setOpen} >
//       <PopoverTrigger asChild>
//         <Button
//           variant="outline"
//           role="combobox"
//           aria-expanded={open}
//           className="min-w-10 justify-end shadow-none lg:hidden"
//         >
//           {value
//             ? frameworks.find((framework) => framework.value === value)?.label
//             : <Search className="text-gray-400 text-2xl" />}
//         </Button>
//       </PopoverTrigger>
//       <PopoverContent className="min-w-50 p-0">
//         <Command>
//           <CommandInput placeholder="Search..." className="h-9" />
//           <CommandList>
//             <CommandEmpty>No framework found.</CommandEmpty>
//             <CommandGroup>
//               {frameworks.map((framework) => (
//                 <CommandItem
//                   key={framework.value}
//                   value={framework.value}
//                   onSelect={(currentValue) => {
//                     setValue(currentValue === value ? "" : currentValue)
//                     setOpen(false)
//                   }}
//                 >
//                   {framework.label}
//                   <Check
//                     className={cn(
//                       "ml-auto",
//                       value === framework.value ? "opacity-100" : "opacity-0"
//                     )}
//                   />
//                 </CommandItem>
//               ))}
//             </CommandGroup>
//           </CommandList>
//         </Command>
//       </PopoverContent>
//     </Popover>
//   )
// }