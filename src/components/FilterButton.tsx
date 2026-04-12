// FilterMenu.tsx
import { useState } from "react";
import { SlidersHorizontal, X, ChevronUp, SlidersVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { FormattedMessage } from "react-intl";
import { useLocale } from "@/i18n/intlProviderWrapper";

type FilterOption = {
  label: string;
  value: string;
};

const options: FilterOption[] = [
  { label: "All", value: "all" },
  { label: "AnalysisReports", value: "analytics" },
  { label: "Planning", value: "planning" },
  { label: "Projects", value: "projects" },
  { label: "Content", value: "content" },
  { label: "Applications", value: "apps" },
];

type Props = {
  onFilterChange?: (value: string) => void;
};

export default function FilterMenu({ onFilterChange }: Props) {
  const { locale } = useLocale();
  const isRTL = locale === 'ar';
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState("all");
  const [committed, setCommitted] = useState("all");

  const handleOpenChange = (next: boolean) => {
    if (!next) {
      // Popover closing without save → revert
      setSelected(committed);
    }
    setOpen(next);
  };

  const handleSave = () => {
    setCommitted(selected);
    onFilterChange?.(selected);
    setOpen(false);
  };

  return (
    <div>
      <Popover open={open} onOpenChange={handleOpenChange}>
        <PopoverTrigger asChild>
          <Button className="flex flex-row bg-white text-[rgba(0,172,115,1)] px-4 py-2 
            text-[18px] hover:bg-[#f0f0f0] cursor-pointer shadow-[0_0_6px_0_rgba(0,0,0,0.08)]" 
            style={{fontFamily:"IBMPlexSansArabicSemiBold"}}>
            <SlidersVertical className="h-4 w-4" />
            <FormattedMessage id="Filter"/>
          </Button>
        </PopoverTrigger>

        <PopoverContent
          className="w-64 p-0"
          align="end"
          side="bottom"
          sideOffset={8}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3">
            <span className="font-semibold text-sm"><FormattedMessage id="AdjustingTheValue"/></span>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6 text-muted-foreground"
              onClick={() => handleOpenChange(false)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          

          {/* Section label */}
          <div className="flex items-center gap-2 px-4 py-2">
            <span className="text-sm font-medium text-foreground"> <FormattedMessage id="AllTools"/></span>
            <hr className="flex-1 h-px bg-border border-[rgba(158,158,158,1)]"/>
            <Button variant="ghost" size="icon" className="h-5 w-5 text-muted-foreground">
              <ChevronUp className="h-3 w-3" />
            </Button>
          </div>

          

          {/* Radio options */}
          <RadioGroup
            value={selected}
            onValueChange={setSelected}
            dir={isRTL?"rtl":"ltr"}
            className="flex flex-col gap-0 px-2 py-2"
          >
            {options.map((opt) => (
              <div
                key={opt.value}
                className="flex items-center gap-2 rounded-lg px-2 py-2 hover:bg-muted/50 cursor-pointer"
                onClick={() => setSelected(opt.value)}
              >
                <RadioGroupItem
                  value={opt.value}
                  id={opt.value}
                  className="border-gray-300 text-green-500 data-[state=checked]:border-green-500 "
                />
                <Label
                  htmlFor={opt.value}
                  className="cursor-pointer text-sm text-foreground"
                >
                  <FormattedMessage id={opt.label}/>
                </Label>
              </div>
            ))}
          </RadioGroup>

          {/* Save button */}
          <div className="px-4 py-3">
            <Button
              className="w-full bg-green-500 hover:bg-green-600 text-white"
              onClick={handleSave}
            >
              <FormattedMessage id="Save"/>
            </Button>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}