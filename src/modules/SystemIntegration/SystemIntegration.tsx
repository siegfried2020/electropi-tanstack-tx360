import "../../index.css";
import "../../assets/fonts/IBM_Plex_Sans_Arabic/IBMPlexSansArabic-Regular.ttf";
import "../../assets/fonts/IBM_Plex_Sans_Arabic/IBMPlexSansArabic-SemiBold.ttf";
import "../../assets/fonts/IBM_Plex_Sans_Arabic/IBMPlexSansArabic-Medium.ttf";
import { FormattedMessage, useIntl } from 'react-intl';
import briefcase from "../../assets/briefcase.svg"
import calendar from "../../assets/calendar.svg"
import shield from "../../assets/shield.svg"
import clipboard from "../../assets/clipboard-text-edit.svg"
import clockwise from "../../assets/arrow-clockwise-dashes.svg"
import databar from "../../assets/fluent-color_data-bar-vertical-ascending-16.svg"
import appList from "../../assets/fluent-color_apps-list-detail-24.svg"
import dataArea from "../../assets/fluent-color_data-area-20.svg"
import molecule from "../../assets/fluent-color_molecule-16.svg"
import textBullet from "../../assets/fluent-color_text-bullet-list-square-16.svg"
import org from "../../assets/fluent-color_org-16.svg"
import globe from "../../assets/fluent-color_globe-20.svg"
import dataTrending from "../../assets/fluent-color_data-trending-20.svg"
import arrowSync from "../../assets/fluent-color_arrow-sync-16.svg"
import cloud from "../../assets/fluent-color_cloud-16.svg"
import flowChart from "../../assets/flat-color-icons_flow-chart.svg"
import arrowTrending from "../../assets/fluent-color_arrow-trending-lines-24.svg"
import share from "../../assets/fluent-color_share-android-16.svg"
import poll from "../../assets/fluent-color_poll-20.svg"
import premium from "../../assets/fluent-color_premium-16.svg"
import calendarSync from "../../assets/fluent-color_calendar-sync-24.svg"
import library from "../../assets/fluent-color_library-20.svg"
import calendarData from "../../assets/fluent-color_calendar-data-bar-20.svg"
import checkbox from "../../assets/fluent-color_checkbox-16.svg"

import { Search } from "lucide-react";
import React, { useState } from "react";
import { useLocale } from "@/i18n/intlProviderWrapper";
import { Link } from "@tanstack/react-router";

interface Span{
  id: number;
  span: string;
}

interface ImageFirstSet{
  id: number;
  image: React.ReactElement;
}

interface ImageSecondSet{
  id: number;
  image: React.ReactElement;
}

interface Integration{
  id: number;
  Title: string;
  Description: string;
  Spans: Span[];
  ImagesFirst: ImageFirstSet[];
  ImagesSecond: ImageSecondSet[];

}

const IntegrationCards:Integration[]=[
  {
    id:1,
    Title:"ManagementSuite",
    Description:"ToolProjects",
    Spans:[
      { id:1, span:"# MS Project" },
      { id:2, span:"# Tasks" },
      { id:3, span:"# Milestones" },
      { id:4, span:"# Projects" }
    ],
    ImagesFirst:[
      { id:1, image: <img className="w-6 h-6" src={briefcase} alt="briefcase" /> },
      { id:2, image: <img className="w-6 h-6" src={calendar} alt="calendar" /> }
    ],
    ImagesSecond:[
      { id:1, image: <img className="w-6 h-6" src={shield} alt="shield" /> },
      { id:2, image: <img className="w-6 h-6" src={clipboard} alt="clipboard" /> },
      { id:3, image: <img className="w-6 h-6" src={clockwise} alt="clockwise" /> }
    ],
    
  },
  {
    id:2,
    Title:"StrategyPackage",
    Description:"BuildGoals",
    Spans:[
      { id:1, span:"# Vision" },
      { id:2, span:"# Mission" },
      { id:3, span:"# Goals" },
      { id:4, span:"# Core Values" }
    ],
    ImagesFirst:[
      { id:1, image: <img className="w-6 h-6" src={databar} alt="databar" /> },
      { id:2, image: <img className="w-6 h-6" src={appList} alt="appslist" /> }
    ],
    ImagesSecond:[
      { id:1, image: <img className="w-6 h-6" src={dataArea} alt="dataArea" />  },
      { id:2, image: <img className="w-6 h-6" src={molecule} alt="molecule" /> },
      { id:3, image: <img className="w-6 h-6" src={textBullet} alt="textBullet" /> }
    ],
  },

  {
    id:3,
    Title:"EnterprisePackage",
    Description:"ExternalSystems",
    Spans:[
      { id:1, span:"# HR Systems" },
      { id:2, span:"# CRM" },
      { id:3, span:"# ERP" },
      { id:4, span:"# MS Project" }
    ],
    ImagesFirst:[
      { id:1, image: <img className="w-6 h-6" src={org} alt="org" /> },
      { id:2, image: <img className="w-6 h-6" src={globe} alt="globe" /> }
    ],
    ImagesSecond:[
      { id:1, image: <img className="w-6 h-6" src={dataTrending} alt="dataTrending" /> },
      { id:2, image: <img className="w-6 h-6" src={arrowSync} alt="arrowSync" /> },
      { id:3, image: <img className="w-6 h-6" src={cloud} alt="cloud" /> }
    ],
  },
  {
    id:4,
    Title:"AnalysisPackage",
    Description:"DashboardsAndReports",
    Spans:[
      { id:1, span:"# Progress" },
      { id:2, span:"# Reports" },
      { id:3, span:"# Dashboards" },
      { id:4, span:"# KPIs" }
    ],
    ImagesFirst:[
      { id:1, image: <img className="w-6 h-6" src={flowChart} alt="flowChart" />},
      { id:2, image: <img className="w-6 h-6" src={arrowTrending} alt="arrowTrending" /> }
    ],
    ImagesSecond:[{id:1, image: <img className="w-6 h-6" src={share} alt="share" />}, 
      { id:2, image: <img className="w-6 h-6" src={poll} alt="poll" />}, 
      { id:3, image: <img className="w-6 h-6" src={premium} alt="premium" />}
    ],
  },
  {
    id:5,
    Title:"ApplicationPackage",
    Description:"QuickAccess",
    Spans:[
      { id:1, span:"#Custom_Apps" },
      { id:2, span:"#Personal_Tools" },
      { id:3, span:"#Favorites" }
    ],
    ImagesFirst:[
      { id:1, image: <img className="w-6 h-6" src={calendarSync} alt="calendarSync" />},
      { id:2, image: <img className="w-6 h-6" src={library} alt="library" /> }
    ],
    ImagesSecond:[{id:1, image: <img className="w-6 h-6" src={calendarData} alt="calendarData" />}, 
      { id:2, image: <img className="w-6 h-6" src={arrowSync} alt="arrowSync" />}, 
      { id:3, image: <img className="w-6 h-6" src={checkbox} alt="checkbox" />}
    ],
  }, 
  {
    id:6,
    Title:"AllToolsPackage",
    Description:"AllAvailableIntegration",
    Spans:[
      { id:1, span:"#Custom_Apps" },
      { id:2, span:"# HR Systems" },
      { id:3, span:"# Dashboards" }
    ],
    ImagesFirst:[
      { id:1, image: <img className="w-6 h-6" src={premium} alt="premium" />},
      { id:2, image: <img className="w-6 h-6" src={calendarData} alt="calendarData" /> }
    ],
    ImagesSecond:[{id:1, image: <img className="w-6 h-6" src={dataArea} alt="dataArea" />}, 
      { id:2, image: <img className="w-6 h-6" src={arrowSync} alt="arrowSync" />}, 
      { id:3, image: <img className="w-6 h-6" src={clipboard} alt="clipboard" />}
    ],
  }
]

function SystemIntegration(){
  const { locale } = useLocale();
  const isRTL = locale === 'ar';
  const intl = useIntl();
  const [isView, setIsView] = useState<'All' | 'MyTools'>('All');
  return(
    <div className="flex flex-col gap-4 bg-[rgba(249,250,251)] min-h-screen" style={{fontFamily:"IBMPlexSansArabic"}}>
      <section className="pt-5 px-5 md:px-16">
        <h1 className="text-xl sm:text-2xl" style={{fontFamily:"IBMPlexSansArabicSemiBold"}}><FormattedMessage id="IntegrationSystems"/></h1>
        <h5 className="text-[12px] sm:text-[14px] mt-2 text-[rgba(107,114,128,1)]" style={{fontFamily:"IBMPlexSansArabicMedium"}}>
         <FormattedMessage id="ChoosePackage"/>
        </h5>
      </section>
      
      <section className="px-5 md:px-16 flex flex-col sm:flex-row items-start sm:items-center sm:justify-between">
        <div className="flex flex-row items-center gap-4 border sm:w-112.5 min-w-48
          p-2 px-5 bg-[rgba(255,255,255,1)] border-[rgba(229,231,235,1)] rounded-xl"
        >
          <Search className="h-4 w-4"/><input type="text" className="outline-0 w-full" placeholder={intl.formatMessage({ id: 'Search' })}/>
        </div>
        <div className="flex flex-row items-center gap-10 border-b border-[rgba(106,114,130)]">
          <h5 onClick={()=>{setIsView('All')}} className={`cursor-pointer ${isView==='All'? 'text-[rgba(0,207,138,1)] outline-0 border-b-4 border-[rgba(0,207,138,1)]':'hover:outline-0 hover:border-b-4 hover:text-[rgba(0,207,138,1)] hover:border-b-[rgba(0,207,138,1)]'} 
              flex gap-x-3 select-none transition-all duration-300 rounded-[2px] mt-5`}><FormattedMessage id="All"/></h5>
          <h5 onClick={()=>{setIsView('MyTools')}} className={`cursor-pointer ${isView==='MyTools'? 'text-[rgba(0,207,138,1)] outline-0 border-b-4 border-[rgba(0,207,138,1)]':'hover:outline-0 hover:border-b-4 hover:text-[rgba(0,207,138,1)] hover:border-b-[rgba(0,207,138,1)]'} 
              flex gap-x-3 select-none transition-all duration-300 rounded-[2px] mt-5`}><FormattedMessage id="Tools"/></h5>
        </div>
      </section>

      <section className="bg-[rgba(255,255,255)] rounded-2xl pt-4 px-5 md:px-10 lg:px-16 grid grid-cols-1 md:grid-cols-2 gap-5">
        
        {IntegrationCards.map((item)=>(
          <div className="p-3 shadow-[0_0_10px_0_rgba(0,0,0,0.12)] rounded-2xl items-center gap-4 grid grid-cols-1 md:grid-cols-2">
            <div key={item.id} className="flex flex-col gap-2 justify-start items-start">
              <h3 className="text-[14px]" style={{fontFamily:"IBMPlexSansArabicSemiBold"}}><FormattedMessage id={item.Title}/></h3>
              <p className="text-[12px] text-[rgba(74,85,101,1)]" 
                style={{fontFamily:"IBMPlexSansArabicMedium"}}
              >
                <FormattedMessage id={item.Description}/>
              </p>
              <div className="flex gap-2 text-[10px] text-[rgba(127,127,127,1)]">
                {item.Spans.map((Span)=>(
                <span key={Span.id}>{Span.span}</span>))}
              </div>
              <Link to="/SystemIntegration/SystemIntegrationMyApps"><button className="bg-[rgba(0,153,102,1)] hover:bg-[rgb(21,115,84)] max-md:hidden
                duration-300 transition-all cursor-pointer text-[rgba(255,255,255,1)] 
                rounded-xl py-2 px-8"
              >
                <FormattedMessage id="Discover"/>
              </button></Link>
            </div>

            <div className="flex flex-col gap-3 justify-center items-center">
              
              <div className="flex flex-row gap-3 items-center">
                {item.ImagesFirst.map((Images)=>(
                <div key={Images.id} className="shadow-[0_0_10px_0_rgba(0,0,0,0.1)] p-2 rounded-[10px]">
                  {Images.image}
                </div>))}
              </div>
              
              <div className="flex flex-row gap-3 items-center">
                {item.ImagesSecond.map((Images)=>(
                <div key={Images.id} className="shadow-[0_0_10px_0_rgba(0,0,0,0.1)] p-2 rounded-[10px]">
                  {Images.image}
                </div>))}
              </div>
            </div>
            <Link to="/SystemIntegration/SystemIntegrationMyApps"> 
              <button 
                className="bg-[rgba(0,153,102,1)] hover:bg-[rgb(21,115,84)] 
                duration-300 transition-all cursor-pointer text-[rgba(255,255,255,1)] md:hidden
                rounded-xl py-2 px-8"
              >
                <FormattedMessage id="Discover"/>
              </button>   
            </Link>
          </div>
        ))}
        
      
      </section>
    </div>
  )
}

export default SystemIntegration