import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger} from "@/components/ui/dropdown-menu"
import { useLocale } from "@/i18n/intlProviderWrapper";
import { ChevronDown, ChevronUp, Globe } from "lucide-react";
import { useState } from "react";

export default function DropdownLanguage() {
  const languages = [
    { code: 'en' as const, name: 'English'},
    { code: 'ar' as const, name: 'العربية' },
  ];
  
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { locale, setLocale } = useLocale(); // Use the hook from IntlProviderWrapper

  const handleLanguageChange = (langCode: 'en' | 'ar') => {
    setLocale(langCode); // This will automatically handle RTL, localStorage, and translations
  }

  const selectedLanguage = languages.find(lang => lang.code === locale);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger 
        onClick={() => setIsCollapsed(!isCollapsed)} 
        className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors outline-none"
      >
        <Globe className="w-5 h-5 max-md:hidden" />
        <span className="font-medium text-[12px] md:text-[14px] lg:text-[16px]">{selectedLanguage?.name}</span>
        <ChevronDown size={20} className="max-md:hidden" />
      </DropdownMenuTrigger>
      
      <DropdownMenuContent align="end" className="w-48">
        {languages.map((lang) => (
          <DropdownMenuItem
            key={lang.code}
            onClick={() => handleLanguageChange(lang.code)}
            className={`flex items-center justify-between cursor-pointer ${
              locale === lang.code ? 'bg-accent' : ''
            }`}
          >
            <div className="flex items-center gap-2">
              <span>{lang.name}</span>
            </div>
            {locale === lang.code && (
              <span className="text-primary">✓</span>
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}