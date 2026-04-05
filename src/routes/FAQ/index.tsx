import { createFileRoute } from '@tanstack/react-router'
import "../../index.css";
import "../../assets/fonts/IBM_Plex_Sans_Arabic/IBMPlexSansArabic-Regular.ttf";
import "../../assets/fonts/IBM_Plex_Sans_Arabic/IBMPlexSansArabic-SemiBold.ttf";
import "../../assets/fonts/IBM_Plex_Sans_Arabic/IBMPlexSansArabic-Medium.ttf";
import { FormattedMessage, useIntl } from 'react-intl';
import { useLocale } from '@/i18n/intlProviderWrapper';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { useState } from 'react';
import { MessageCircle } from 'lucide-react';

const items = [
  {
    value: "item-1",
    trigger: "TX360Platform",
    content:
      "StrategyManagement",
  },
  {
    value: "item-2",
    trigger: "NewStrategy",
    content:
      "StrategyManagement",
  },
  {
    value: "item-3",
    trigger: "ExportReports",
    content:
      "StrategyManagement",
  },
  {
    value: "item-4",
    trigger: "TechnicalSupport",
    content:
      "StrategyManagement",
  },
  {
    value: "item-5",
    trigger: "DataSafe",
    content:
      "StrategyManagement",
  }
]

export const Route = createFileRoute('/FAQ/')({
  component: RouteComponent,
})

function RouteComponent() {
  const { locale } = useLocale();
  // const [rounded, setRounded]=useState<boolean>(true);
  const [openItems, setOpenItems] = useState<string[]>([]);
  const isRTL = locale === 'ar';
  const intl = useIntl();

  return (
  <div className='p-4 md:p-6 bg-[rgba(249,250,251)] min-h-screen' style={{fontFamily:"IBMPlexSansArabic"}}>
    <section className='flex flex-col'>
      <h1 className='lg:text-2xl md:text-xl text-[18px] text-[rgba(3,31,51,1)]' 
      style={{fontFamily:"IBMPlexSansArabicSemiBold"}}
      >
        <FormattedMessage id='FrequentlyQuestions'/>
      </h1>
      <h4 className='lg:text-[16px] text-[14px] text-[rgba(74,85,101,1)]'><FormattedMessage id='FrequentlyQuestionsAnswers'/></h4>
    </section>
    <section className='flex lg:flex-row flex-col justify-center max-lg:items-center gap-5 mt-5'>

      <Accordion type="multiple" className="w-full flex flex-col gap-y-5" onValueChange={(val) => setOpenItems(val)}>
        {items.map((item) => {
          const isOpen = openItems.includes(item.value);
          return(
            <AccordionItem className='lg:text-[16px] text-[14px] border-0' key={item.value} value={item.value}>
            <AccordionTrigger style={{fontFamily:"IBMPlexSansArabicMedium"}} className={`cursor-pointer border rounded-[10px] 
            lg:text-[16px] text-[14px]  px-5 duration-[100px] 
            ${isOpen? 'border-b-0 rounded-b-none' :'border-b rounded-b-[10px]'}`}><FormattedMessage id={item.trigger}/></AccordionTrigger>
            <AccordionContent className={`border rounded-[10px] lg:text-[16px] text-[14px] 
              text-[rgba(74,85,101,1)] px-5 duration-[100px] 
              ${isOpen? 'border-t-0 rounded-t-none' :'border-t rounded-t-[10px]'}`}><FormattedMessage id={item.content}/></AccordionContent>
          </AccordionItem>
        )})}
      </Accordion>
      {/* Contact Us Box */}
      <div className='Contact-Us-Box bg-[rgba(3,31,51,1)] flex flex-col px-4 py-5 text-center
      gap-y-5 justify-center items-center max-h-64 rounded-xl max-w-80'
      >
        <div className='Comment bg-[rgba(0,207,138,1)] p-3 rounded-full'>
          <MessageCircle/>
        </div>
        <div className='flex flex-col gap-y-2'>
          <p style={{fontFamily:"IBMPlexSansArabicSemiBold"}} className='text-[rgba(255,255,255,1)]'><FormattedMessage id={"FindAnswer"}/></p>
          <p className='text-[rgba(255,255,255,0.8)]'><FormattedMessage id={"SupportTeam"}/></p>
        </div>
        <button style={{fontFamily:"IBMPlexSansArabicMedium"}} className='bg-[rgba(255,255,255)] px-4 py-2 rounded-[10px] cursor-pointer w-full items-stretch'><FormattedMessage id={"ContactUs"}/></button>
      </div>
    
    </section>
  </div>)
}
