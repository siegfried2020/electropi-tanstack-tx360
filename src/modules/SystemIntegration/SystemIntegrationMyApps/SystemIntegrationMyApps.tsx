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
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import FilterMenu from "@/components/FilterButton";
import { Link } from "@tanstack/react-router";


interface integrationCard{
  id: number;
  img:React.ReactElement;
  title:string;
  badge:"warning" | "error" | "active" | "inactive";
  badgestring:string;
  synchronization:string;
  repetition:string;
  reason:string;
  reasonColor:string;

}

const IntegrationCard:integrationCard[]=[
  {
    id:1,
    img:<img src={diamond} alt="diamond" />,
    title:"Values",
    badge:"warning",
    badgestring:"Warning",
    synchronization:"Hour",
    repetition:"Every30min",
    reason:"SlowResponse",
    reasonColor:"text-[rgba(187,77,0,1)]"
  },
  {
    id:2,
    img:<img src={dart} alt="dart" />,
    title:"VisionBuilder",
    badge:"active",
    badgestring:"Active",
    synchronization:"2min",
    repetition:"Every15min",
    reason:"",
    reasonColor:"text-[rgba(193,0,7,1)]"
  },
  {
    id:3,
    img:<img src={rocket} alt="rocket" />,
    title:"MissionCreator",
    badge:"error",
    badgestring:"Error",
    synchronization:"3Hour",
    repetition:"Every20min",
    reason:"AuthFailed", 
    reasonColor:"text-[rgba(193,0,7,1)]"
  },
  {
    id:4,
    img:<img src={diamond} alt="diamond" />,
    title:"Values",
    badge:"inactive",
    badgestring:"InActive",
    synchronization:"Hour",
    repetition:"Every30min",
    reason:"A slow response time was detected.",
    reasonColor:"text-[rgba(187,77,0,1)]"
  },
  {
    id:5,
    img:<img src={dart} alt="dart" />,
    title:"VisionBuilder",
    badge:"active",
    badgestring:"active",
    synchronization:"2min",
    repetition:"Every15min",
    reason:"",
    reasonColor:"text-[rgba(193,0,7,1)]"
  },
  {
    id:6,
    img:<img src={rocket} alt="rocket" />,
    title:"MissionCreator",
    badge:"error",
    badgestring:"error",
    synchronization:"3Hour",
    repetition:"Every20min",
    reason:"AuthFailed",
    reasonColor:"text-[rgba(193,0,7,1)]"
  }]



function SystemIntegrationMyApps() {
  const { locale } = useLocale();
  const isRTL = locale === 'ar';
  const [isGreen, setIsGreen]=useState<"All" | "Active" | "Inactive" | "Flaw">("All");
  const intl = useIntl();
  return (
    <div className='flex flex-col pt-5 gap-3 bg-[rgba(249,250,251)] min-h-screen' style={{fontFamily:"IBMPlexSansArabic"}}>
      
      <section className="flex flex-col px-5 md:px-10 gap-3">
        <Link to="/SystemIntegration">
          <button className="flex gap-2 cursor-pointer text-[rgba(64,85,101,1) text-[16px]">
            <span>{isRTL?"<":"<"}</span><FormattedMessage id="ReturnCategories"/>
          </button>
        </Link>
        <h1 className="text-xl text-[rgba(3,31,51,1)] sm:text-2xl" style={{fontFamily:"IBMPlexSansArabicSemiBold"}}><FormattedMessage id="MyApps"/></h1>
        <h4 className="text-[rgba(118,118,118,1)] text-[18px]"><FormattedMessage id="Monitor"/></h4>
      </section>
      
      <section className="flex flex-col gap-y-4 lg:flex-row px-5 md:px-10 lg:justify-between">
        <div className="flex flex-col lg:flex-row lg:items-center gap-3">
          <div className="flex flex-row items-center gap-4 border sm:w-112.5 min-w-48
            p-2 px-5 bg-[rgba(255,255,255,1)] border-[rgba(229,231,235,1)] rounded-xl"
            >
            <Search className="h-4 w-4"/><input type="text" className="outline-0 w-full" placeholder={intl.formatMessage({ id: 'Search' })}/>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4" style={{fontFamily:"IBMPlexSansArabicMedium"}}>
            
            <Button onClick={()=>{setIsGreen("All")}} className={`border border-[rgba(0,0,0,0.1)] cursor-pointer ${isGreen==="All" ?
            'bg-[rgba(0,136,91,1)] text-white hover:bg-[#076646]':
            'bg-[white] text-black hover:bg-[#076646] hover:text-[rgb(255,255,255)]'}`}
            >
              <FormattedMessage id="All"/>
            </Button>
            
            <Button onClick={()=>{setIsGreen("Active")}} className={`border border-[rgba(0,0,0,0.1)] cursor-pointer
              ${isGreen==="Active" ? 'bg-[rgba(0,136,91,1)] text-white hover:bg-[#076646]':
              'bg-[white] text-black hover:bg-[#076646] hover:text-[rgb(255,255,255)]'}`}
            >
              <FormattedMessage id="Active"/>
            </Button>
            
            <Button onClick={()=>{setIsGreen("Inactive")}} className={`border border-[rgba(0,0,0,0.1)] cursor-pointer ${isGreen==="Inactive" ? 
              'bg-[rgba(0,136,91,1)] text-white hover:bg-[#076646]':
              'bg-[white] text-black hover:bg-[#076646] hover:text-[rgb(255,255,255)]'}`}
            >
              <FormattedMessage id="InActive"/>
            </Button>
            
            <Button onClick={()=>{setIsGreen("Flaw")}} className={`border border-[rgba(0,0,0,0.1)] cursor-pointer ${isGreen==="Flaw" ?
              'bg-[rgba(0,136,91,1)] text-white hover:bg-[#076646]':
              'bg-[white] text-black hover:bg-[#076646] hover:text-[rgb(255,255,255)]'}`}
            >
              <FormattedMessage id="Error"/>
            </Button>
            
          </div>
        </div>

        <div>
          {/* <Button className="flex flex-row bg-white text-[rgba(0,172,115,1)] px-4 py-2 
            text-[18px] hover:bg-[#f0f0f0] cursor-pointer shadow-[0_0_6px_0_rgba(0,0,0,0.08)]" 
            style={{fontFamily:"IBMPlexSansArabicSemiBold"}}
          >
            <SlidersVertical/>
            <FormattedMessage id="Filter"/>
          </Button>  */}

          <FilterMenu />
        </div>
      </section>
      <section className="bg-[rgba(255,255,255)] rounded-2xl pt-4 px-5 md:px-10 
      lg:px-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {IntegrationCard.map((item)=>(
        <Card key={item.id} className="shadow-[0_0_10px_0_rgba(0,0,0,0.12)]">
          <CardHeader className="flex flex-row justify-between items-center px-3">
            <CardTitle className="flex gap-2 items-center">
              <CardDescription className="bg-linear-to-b from-[rgba(249,250,251,1)] to-[rgba(243,244,246,1)] rounded-[10px] p-2">
                {item.img}
              </CardDescription>
              <CardDescription className="text-[rgba(3,31,51,1)]" style={{fontFamily:"IBMPlexSansArabicMedium"}}><FormattedMessage id={item.title}/></CardDescription>
            </CardTitle>

            <Badge variant={item.badge} className='rounded-4xl border-[0.8px] px-3 py-1 text-[12px]' 
            style={{fontFamily:"IBMPlexSansArabicMedium"}}><FormattedMessage id={item.badgestring}/></Badge>
          </CardHeader>
          <CardContent className="flex flex-col text-[12px] gap-3 text-[rgba(54,65,83,1)] px-3">
            <p className="flex gap-1"><FormattedMessage id="Synchronization"/><span className="text-[rgba(3,31,51,1)]" style={{fontFamily:"IBMPlexSansArabicSemiBold"}}><FormattedMessage id={item.synchronization}/></span></p>
            <p className="flex gap-1"><FormattedMessage id="Repetition"/><span className="text-[rgba(3,31,51,1)]" style={{fontFamily:"IBMPlexSansArabicSemiBold"}}><FormattedMessage id={item.repetition}/></span></p>
            {item.reason===""?<div className="mt-5"></div>:<p className={`${item.reasonColor}`} style={{fontFamily:"IBMPlexSansArabicMedium"}}><FormattedMessage id={item.reason}/></p>}
          </CardContent>
          <CardFooter className="text-[14px] flex flex-col  gap-2 px-3" style={{fontFamily:"IBMPlexSansArabicMedium"}}>
            <Link className="w-full" to="/SystemIntegration/SystemIntegrationMyApps/SystemIntegrationMyAppsDetails">
              <Button className="w-full bg-[rgba(0,153,102,1)] text-[rgba(255,255,255)] hover:bg-[rgb(40,118,92)] min-w-52"><FormattedMessage id="ViewDetails"/></Button>
            </Link>
            <Button className="w-full bg-[rgba(255,255,255,1)] border-[0.8px] border-[rgba(0,0,0,0.1)] 
            text-[rgb(0,0,0)] hover:bg-[rgb(211,211,211)] min-w-52"><FormattedMessage id="CancelLink"/></Button>
          </CardFooter>
        </Card>))}
      </section>
    </div>
  )
}

export default SystemIntegrationMyApps