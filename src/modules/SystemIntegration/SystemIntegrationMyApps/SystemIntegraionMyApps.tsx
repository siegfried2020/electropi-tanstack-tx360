import "../../../index.css";
import "../../../assets/fonts/IBM_Plex_Sans_Arabic/IBMPlexSansArabic-Regular.ttf";
import "../../../assets/fonts/IBM_Plex_Sans_Arabic/IBMPlexSansArabic-SemiBold.ttf";
import "../../../assets/fonts/IBM_Plex_Sans_Arabic/IBMPlexSansArabic-Medium.ttf";
import diamond from "../../../assets/diamond.png";
import rocket from "../../../assets/rocket.png";
import dart from "../../../assets/dart.png"
import React, { useState } from 'react'
import { Search, SlidersVertical, SlidersVerticalIcon } from "lucide-react";
import { useLocale } from "@/i18n/intlProviderWrapper";
import { FormattedMessage, useIntl } from "react-intl";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

function SystemIntegraionMyApps() {
  const { locale } = useLocale();
  const isRTL = locale === 'ar';
  const [isGreen, setIsGreen]=useState<"All" | "Active" | "Inactive" | "Flaw">("All");
  const intl = useIntl();
  return (
    <div className='flex flex-col pt-5 gap-3 bg-[rgba(249,250,251)] min-h-screen' style={{fontFamily:"IBMPlexSansArabic"}}>
      
      <section className="flex flex-col px-10 gap-3">
        <h1 className="text-xl text-[rgba(3,31,51,1)] sm:text-2xl" style={{fontFamily:"IBMPlexSansArabicSemiBold"}}>My apps</h1>
        <h4 className="text-[rgba(118,118,118,1)] text-[18px]">Monitor and manage your integration communications</h4>
      </section>
      
      <section className="flex flex-row px-10 justify-between">
        <div className="flex flex-row items-center gap-3">
          <div className="flex flex-row items-center gap-4 border sm:w-112.5 min-w-48
            p-2 px-5 bg-[rgba(255,255,255,1)] border-[rgba(229,231,235,1)] rounded-xl"
            >
            <Search className="h-4 w-4"/><input type="text" className="outline-0 w-full" placeholder={intl.formatMessage({ id: 'Search' })}/>
          </div>
          <div className="flex flex-row gap-4" style={{fontFamily:"IBMPlexSansArabicMedium"}}>
            
            <Button onClick={()=>{setIsGreen("All")}} className={`border border-[rgba(0,0,0,0.1)] cursor-pointer ${isGreen==="All" ?
            'bg-[rgba(0,136,91,1)] text-white hover:bg-[#076646]':
            'bg-[white] text-black hover:bg-[#076646] hover:text-[rgb(255,255,255)]'}`}
            >
              All
            </Button>
            
            <Button onClick={()=>{setIsGreen("Active")}} className={`border border-[rgba(0,0,0,0.1)] cursor-pointer
              ${isGreen==="Active" ? 'bg-[rgba(0,136,91,1)] text-white hover:bg-[#076646]':
              'bg-[white] text-black hover:bg-[#076646] hover:text-[rgb(255,255,255)]'}`}
            >
              Active
            </Button>
            
            <Button onClick={()=>{setIsGreen("Inactive")}} className={`border border-[rgba(0,0,0,0.1)] cursor-pointer ${isGreen==="Inactive" ? 
              'bg-[rgba(0,136,91,1)] text-white hover:bg-[#076646]':
              'bg-[white] text-black hover:bg-[#076646] hover:text-[rgb(255,255,255)]'}`}
            >
              Inactive
            </Button>
            
            <Button onClick={()=>{setIsGreen("Flaw")}} className={`border border-[rgba(0,0,0,0.1)] cursor-pointer ${isGreen==="Flaw" ?
              'bg-[rgba(0,136,91,1)] text-white hover:bg-[#076646]':
              'bg-[white] text-black hover:bg-[#076646] hover:text-[rgb(255,255,255)]'}`}
            >
              Flaw
            </Button>
            
          </div>
        </div>

        <div>
          <Button className="flex flex-row bg-white text-[rgba(0,172,115,1)] px-4 py-2 
            text-[18px] hover:bg-[#f0f0f0] cursor-pointer shadow-[0_0_6px_0_rgba(0,0,0,0.08)]" 
            style={{fontFamily:"IBMPlexSansArabicSemiBold"}}
          >
            <SlidersVertical/>
            Filter
          </Button> 
        </div>
      </section>
      <section className="bg-[rgba(255,255,255)] rounded-2xl pt-4 px-5 md:px-10 
      lg:px-16 grid grid-cols-2 lg:grid-cols-3 gap-5">
        <div className="shadow-[0_0_10px_0_rgba(0,0,0,0.12)] rounded-2xl p-4">
          <div className="flex flex-row justify-between items-center">
            <div className="flex gap-2 items-center">
              <div className="bg-linear-to-b from-[rgba(249,250,251,1)] to-[rgba(243,244,246,1)] rounded-[10px] p-2">
                <img src={diamond} alt="diamond" />
              </div>
              Values FrameWork
            </div>

            <Badge variant="warning" className='rounded-4xl border-[0.8px] px-3 py-1 text-[12px]' 
            style={{fontFamily:"IBMPlexSansArabicMedium"}}>warning</Badge>
          </div>
        </div>
      </section>
    </div>
  )
}

export default SystemIntegraionMyApps