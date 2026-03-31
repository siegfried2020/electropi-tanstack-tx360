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
    trigger: "What is the TX360 platform?",
    content:
      "TX360 is an integrated strategy management and customer experience improvement platform that helps organizations effectively build and monitor their strategies using AI-powered tools.",
  },
  {
    value: "item-2",
    trigger: "How can I start creating a new strategy?",
    content:
      "Yes, you can upgrade or downgrade your plan at any time from your account settings. Changes will be reflected in your next billing cycle.",
  },
  {
    value: "item-3",
    trigger: "Can I export reports and strategies?",
    content:
      "We accept all major credit cards, PayPal, and bank transfers. All payments are processed securely through our payment partners.",
  },
  {
    value: "item-4",
    trigger: "How can I contact technical support?",
    content:
      "We accept all major credit cards, PayPal, and bank transfers. All payments are processed securely through our payment partners.",
  },
  {
    value: "item-5",
    trigger: "Is my data safe on the platform?",
    content:
      "We accept all major credit cards, PayPal, and bank transfers. All payments are processed securely through our payment partners.",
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
    <div className='flex flex-col'>
      <h1 className='lg:text-2xl md:text-xl text-[18px] text-[rgba(3,31,51,1)]' 
      style={{fontFamily:"IBMPlexSansArabicSemiBold"}}
      >
        Frequently Asked Questions
      </h1>
      <h4 className='lg:text-[16px] text-[14px] text-[rgba(74,85,101,1)]'>Answers to the most frequently asked questions about the platform</h4>
    </div>
    <div className='grid grid-cols-1 lg:grid-cols-2 gap-5 mt-5'>

      <Accordion type="multiple" className="max-w flex flex-col gap-y-5" onValueChange={(val) => setOpenItems(val)}>
        {items.map((item) => {
          const isOpen = openItems.includes(item.value);
          return(
            <AccordionItem className='lg:text-[16px] text-[14px] border-0' key={item.value} value={item.value}>
            <AccordionTrigger style={{fontFamily:"IBMPlexSansArabicMedium"}} className={`cursor-pointer border rounded-[10px] px-5 duration-[100px] ${isOpen? 'border-b-0 rounded-b-none' :'border-b rounded-b-[10px]'}`}>{item.trigger}</AccordionTrigger>
            <AccordionContent className={`border rounded-[10px] lg:text-[16px] text-[14px] text-[rgba(74,85,101,1)] px-5 duration-[100px] ${isOpen? 'border-t-0 rounded-t-none' :'border-t rounded-t-[10px]'}`}>{item.content}</AccordionContent>
          </AccordionItem>
        )})}
      </Accordion>
      {/* Contact Us Box */}
      <div className='Contact-Us-Box bg-[rgba(3,31,51,1)] flex flex-col md:px-10 px-2 py-5 text-center
      gap-y-5 justify-center items-center max-h-64 rounded-xl'
      >
        <div className='Comment bg-[rgba(0,207,138,1)] p-3 rounded-full'>
          <MessageCircle/>
        </div>
        <div className='flex flex-col gap-y-2'>
          <p style={{fontFamily:"IBMPlexSansArabicSemiBold"}} className='text-[rgba(255,255,255,1)]'>Didn't you find an answer to your question?</p>
          <p className='text-[rgba(255,255,255,0.8)]'>Our support team is ready to help you at any time. Feel free to contact us.</p>
        </div>
        <button style={{fontFamily:"IBMPlexSansArabicMedium"}} className='bg-[rgba(255,255,255)] px-4 py-2 rounded-[10px] cursor-pointer w-full items-stretch'>Contact us</button>
      </div>
    
    </div>
  </div>)
}
