import { useLocale } from '@/i18n/intlProviderWrapper';
import { CircleAlert, Eye, Lightbulb, Radio, User, Users } from 'lucide-react';
import React, { useEffect, useState } from 'react'
import circle_within from '../../assets/circle-within.svg'
import { FormattedMessage, useIntl } from 'react-intl'
import "../../index.css";
import "../../assets/fonts/IBM_Plex_Sans_Arabic/IBMPlexSansArabic-Regular.ttf";
import "../../assets/fonts/IBM_Plex_Sans_Arabic/IBMPlexSansArabic-SemiBold.ttf";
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
  personality:React.ReactElement,
  patterns:React.ReactElement,

}

const Customer:gridCustomer[]=[
  { id:1,
    logo:<User className='w-8 h-8'/>,
    personality:<FormattedMessage id='customer.Personality'/>,
    patterns:<FormattedMessage id='customer.Patterns'/>
  },
  
  { id:2,
    logo:<Users className='w-8 h-8'/>,
    personality:<FormattedMessage id='customer.Personality'/>,
    patterns:<FormattedMessage id='customer.Patterns'/>
  },
  
  { id:3,
    logo:<Radio className='w-8 h-8'/>,
    personality:<FormattedMessage id='customer.Personality'/>,
    patterns:<FormattedMessage id='customer.Patterns'/>
  },
  
  { id:4,
    logo:<CircleAlert className='w-8 h-8'/>,
    personality:<FormattedMessage id='customer.Personality'/>,
    patterns:<FormattedMessage id='customer.Patterns'/>
  },
  
  { id:5,
    logo:<img src={circle_within} className='w-8 h-8'/>,
    personality:<FormattedMessage id='customer.Personality'/>,
    patterns:<FormattedMessage id='customer.Patterns'/>
  },
  
  { id:6,
    logo:<Lightbulb className='w-8 h-8'/>,
    personality:<FormattedMessage id='customer.Personality'/>,
    patterns:<FormattedMessage id='customer.Patterns'/>
  },

  { id:7,
    logo:<Eye className='w-8 h-8'/>,
    personality:<FormattedMessage id='customer.Personality'/>,
    patterns:<FormattedMessage id='customer.Patterns'/>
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
    <div className='px-10 bg-[rgba(249,250,251)] min-h-screen'>
      <h5><FormattedMessage id='customer.CustomerJourney'/><FormattedMessage id='customer.CustomerJourney2'/></h5>
      
      <div className='my-5 bg-[rgba(255,255,255)] border border-[rgba(229,231,235)] px-6 py-6 rounded-[10px]'>
        <h1 className='text-2xl'><FormattedMessage id='customer.CustomerJourney2'/></h1>
        <h3 className='text-right'>The customer's first trip to the main product</h3>
      </div>

      <div className='my-5 bg-[rgba(255,255,255)] border border-[rgba(229,231,235)] px-6 py-6 rounded-[10px]'>
        <ProgressBar percentage={25} showArrow={true} animated={true} rgba={"rgba(0, 102, 255)"} rgbaSec={"rgba(0, 102, 255)"}/>
      </div>
      
      <div className='my-5 grid grid-cols-3 gap-5' style={{fontFamily:"IBMPlexSansArabic"}}>
        { Customer.map((customer)=>(
          <div key={customer.id} className='bg-[rgba(255,255,255)] border border-[rgba(229,231,235)] px-6 pt-2 pb-5 rounded-[10px]'> 
            <div className='flex flex-row items-center gap-x-3'>
                
                <div className='bg-linear-to-b from-[rgba(0,207,138)] to-[rgba(0,165,110)] to-50% text-white p-2 rounded-[10px]'>
                  {customer.logo}
                </div>
                <div>
                  <h3 className='text-[16px] '>{customer.personality}</h3>
                  <h4 className='text-[14px]'>{customer.patterns}</h4>
                </div>
            </div>
            <p className='text-[rgba(0,207,138)]'>
              <FormattedMessage id='customer.Viewdetails'/>  
            </p>
          </div>
          ))
        }
      </div>
      
    </div>
  )
}

export default CustomerTrips