import { useLocale } from '@/i18n/intlProviderWrapper';
import { CircleAlert, Eye, Lightbulb, Radio, Target, User, Users } from 'lucide-react';
import React, { useEffect, useState } from 'react'
import circle_within from '../../assets/circle-within.svg'
import { FormattedMessage, useIntl } from 'react-intl'
import "../../index.css";
import "../../assets/fonts/IBM_Plex_Sans_Arabic/IBMPlexSansArabic-Regular.ttf";
import "../../assets/fonts/IBM_Plex_Sans_Arabic/IBMPlexSansArabic-SemiBold.ttf";
import { Link } from '@tanstack/react-router';
interface ProgressBarProps {
  percentage: number;
  showArrow?: boolean;
  animated?: boolean;
  rgba:String;
  rgbaSec:String;
}

interface gridCustomer{
  id:number;
  logo:React.ReactElement;
  title:React.ReactElement;
  link: string;
  description:React.ReactElement;

}

const Customer:gridCustomer[]=[
  { id:1,
    logo:<User className='w-8 h-8 md:w-8 md:h-8'/>,
    title:<FormattedMessage id='customer.Personality'/>,
    link:"/CustomerTrips/CustomerTripsCategories/CustomerPersonalities/",
    description:<FormattedMessage id='customer.Patterns'/>
  },
  
  { id:2,
    logo:<Users className='w-8 h-8 md:w-8 md:h-8'/>,
    title:<FormattedMessage id='customer.Stakeholders'/>,
    link:"/CustomerTrips/CustomerTripsCategories/CustomerStakeholders/",
    description:<FormattedMessage id='customer.ManageStakeholders'/>
  },
  
  { id:3,
    logo:<Radio className='w-8 h-8 md:w-8 md:h-8'/>,
    title:<FormattedMessage id='customer.Channels'/>,
    link:"/CustomerTrips/CustomerTripsCategories/CustomerChannels/",
    description:<FormattedMessage id='customer.Communication'/>
  },
  
  { id:4,
    logo:<CircleAlert className='w-8 h-8 md:w-8 md:h-8'/>,
    title:<FormattedMessage id='customer.Pain'/>,
    link:"/CustomerTrips/CustomerTripsCategories/CustomerPains/",
    description:<FormattedMessage id='customer.Identifying'/>
  },
  
  { id:5,
    logo:<Target className='w-8 h-8 md:w-8 md:h-8'/>,
    title:<FormattedMessage id='customer.KeyPerformance'/>,
    link:"/CustomerTrips/CustomerTripsCategories/CustomerKeyPerformance/",
    description:<FormattedMessage id='customer.Measuring'/>
  },
  
  { id:6,
    logo:<Lightbulb className='w-8 h-8 md:w-8 md:h-8'/>,
    title:<FormattedMessage id='customer.Ideas'/>,
    link:"/CustomerTrips/CustomerTripsCategories/CustomerIdeas/",
    description:<FormattedMessage id='customer.IdeasAndImprovements'/>
  },

  { id:7,
    logo:<Eye className='w-8 h-8'/>,
    title:<FormattedMessage id='customer.Visions'/>,
    link:"/CustomerTrips/CustomerTripsCategories/CustomerVisions/",
    description:<FormattedMessage id='customer.Insights'/>
  }
]

const ProgressBar = ({ 
  percentage, 
  showArrow = true,
  animated = true,
  rgba,
  rgbaSec,
}: ProgressBarProps) => {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (animated) {
      // Animate from 0 to target percentage
      const timer = setTimeout(() => setWidth(percentage), 100);
      return () => clearTimeout(timer);
    } else {
      setWidth(percentage);
    }
  }, [percentage, animated]);

  return (
    <div className=""> 
      <div className='flex justify-between gap-x-2 text-[14px]'>
        <div className='flex gap-x-3'>
          {showArrow && percentage > 0 }
          <h2><FormattedMessage id='customer.ProgressBar'/></h2>
        </div>
        <span style={{color:`${rgba}`, fontWeight:'Bold'}}>{percentage}%</span>
      </div>

      <div className="w-full mt-2 bg-gray-200 rounded-full h-3 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-1000 ease-out`}
          style={{ width: `${width}%`, background: `linear-gradient(to right, ${rgba}, ${rgbaSec})` }}
        />
      </div>

    </div>
    
  );
};


function CustomerTrips() {
  const { locale } = useLocale();
  const isRTL = locale === 'ar';
  const intl = useIntl();
  return (
    <div className='px-5 pt-7 bg-[rgba(249,250,251)] min-h-screen' style={{fontFamily:"IBMPlexSansArabic"}}>
      <h5><FormattedMessage id='customer.CustomerJourney'/>{isRTL?" < ":" > "}<FormattedMessage id='customer.CustomerJourney2'/></h5>
      
      <div className='my-5 bg-[rgba(255,255,255)] border border-[rgba(229,231,235)] px-6 py-6 rounded-[10px]'>
        <h1 className='text-[16px] md:text-xl lg:text-2xl' style={{fontFamily:"IBMPlexSansArabicSemiBold"}}>{isRTL?" > ":" < "}<FormattedMessage id='customer.CustomerJourney2'/></h1>
        <h3 className={`${isRTL ? "text-left":"text-right"} text-[rgba(74,85,101)] text-[12px] md:text-[16px]`}><FormattedMessage id='customer.FirstTrip'/></h3>
      </div>

      <div className='my-5 bg-[rgba(255,255,255)] border border-[rgba(229,231,235)] px-6 py-6 rounded-[10px]'>
        <ProgressBar percentage={25} showArrow={true} animated={true} rgba={"rgba(0, 207, 138)"} rgbaSec={"rgba(0, 232, 155)"}/>
      </div>
      
      <div className='my-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8' style={{fontFamily:"IBMPlexSansArabic"}}>
        { Customer.map((customer)=>(
          <div key={customer.id} className='bg-[rgba(255,255,255)] border border-[rgba(229,231,235)] px-6 pt-4 pb-2 flex flex-col items-start justify-between rounded-[10px]'> 
            <div className='flex flex-row items-start justify-items-start gap-x-5 mb-3'>
                
              <div className='bg-linear-to-b from-[rgba(0,207,138)] to-[rgba(0,165,110)] mt-2 to-50% text-white p-1 md:p-2 rounded-[10px]'>
                {customer.logo}
              </div>
              <div className='flex flex-col gap-y-2 justify-items-start mt-0'>
                <h3 className='text-[14px] md:text-[16px] lg:text-[18px]' style={{fontFamily:"IBMPlexSansArabicSemiBold"}}>{customer.title}</h3>
                <h4 className='text-[12px] md:text-[12px] lg:text-[14px] text-[rgba(74,85,101)]'>{customer.description}</h4>
              </div>
            </div>
            <Link to={customer.link} className='text-[rgba(0,207,138)] mt-auto'>
              <FormattedMessage id='customer.Viewdetails'/>  
            </Link>
          </div>
          ))
        }
      </div>
      
    </div>
  )
}

export default CustomerTrips