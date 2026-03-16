import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardFooter, CardTitle } from '@/components/ui/card';
import { useLocale } from '@/i18n/intlProviderWrapper';
import { Copy, Edit, Eye, Globe, Mail, Phone, Plus, Radio, Trash2, User } from 'lucide-react';
import React, { useState } from 'react'
import { FormattedMessage, useIntl } from 'react-intl';
import "../../../index.css";
import "../../../assets/fonts/IBM_Plex_Sans_Arabic/IBMPlexSansArabic-Regular.ttf";
import "../../../assets/fonts/IBM_Plex_Sans_Arabic/IBMPlexSansArabic-SemiBold.ttf";
import { map } from 'zod';
import type { ChannelsData } from '../modals/ChannelsModal';
import ChannelsModal from '../modals/ChannelsModal';
import { Link } from '@tanstack/react-router';

interface ChannelsList{
  id:number;
  logo:React.ReactElement;
  title: React.ReactElement;
  status: React.ReactElement;
  statusBGColor:String;
  statusTextColor:String;
  description:React.ReactElement;
}

function CustomerChannels() {
  const { locale } = useLocale();
  const isRTL = locale === 'ar';
  const intl = useIntl();
  const [isChannelssOpen, setIsChannelssOpen]=useState<boolean>(false);
  const [isChannelssEditOpen, setIsChannelssEditOpen]=useState<boolean>(false);
  const handleAddChannels = (ChannelData: ChannelsData) => {
    console.log('New Channels:', ChannelData)
    // Add your API call here
  }

  const channelsList:ChannelsList[]=[
    { id:1,
      logo:<Globe/>,
      title:<FormattedMessage id='customer.Website'/>,
      status:<FormattedMessage id='customer.Leader'/>,
      statusBGColor:"bg-[rgba(219,234,254,1)]",
      statusTextColor:"text-[rgba(20,71,230,1)]",
      description:<FormattedMessage id='customer.MainChannel'/>
    },
    { id:2,
      logo:<Mail/>,
      title:<FormattedMessage id='customer.Email'/>,
      status:<FormattedMessage id='customer.HighSchool'/>,
      statusBGColor:"bg-[rgba(243,232,255,1)]",
      statusTextColor:"text-[rgba(130,0,219,1)]",
      description:<FormattedMessage id='customer.DirectCommunication'/>
    },
    { id:3,
      logo:<Phone/>,
      title:<FormattedMessage id='customer.Phone'/>,
      status:<FormattedMessage id='customer.Support'/>,
      statusBGColor:"bg-[rgba(220,252,231,1)]",
      statusTextColor:"text-[rgba(0,130,54,1)]",
      description:<FormattedMessage id='customer.TechnicalSupport'/>
    },
  ]

  return (
    <div className='px-10 pt-7 bg-[rgba(249,250,251)] min-h-screen' style={{fontFamily:"IBMPlexSansArabic"}}>
      <h5 className='text-[14px] md:text-[16px] lg:text-[18px]'>
        <Link to={'/CustomerTrips'} className='text-[rgba(113,113,130,1)] hover:text-[rgb(99,99,103)]'>
          <FormattedMessage id='customer.CustomerJourney2'/>
        </Link>{isRTL?" < ":" > "}<FormattedMessage id='customer.Channels'/></h5>
      
      <div className='my-5 bg-[rgba(255,255,255)] border border-[rgba(229,231,235)] px-2  md:px-6 py-6 rounded-[10px] items-start flex max-sm:flex-col max-sm:gap-y-5 sm:justify-between sm:items-center'>
        <div className='flex flex-col gap-y-2'>
          <h1 className='text-[14px] sm:text-[16px] md:text-xl lg:text-2xl flex gap-x-3' style={{fontFamily:"IBMPlexSansArabicSemiBold"}}>
            <Link to={'/CustomerTrips'}>{isRTL?" < ":" < "}</Link>
            <Radio className='w-6 h-6 md:w-8 md:h-8 text-[rgba(0,207,138)]'/><FormattedMessage id='customer.Channels'/>
          </h1>
          <p className='rtl:mr-10 text-[rgba(74,85,101,1)] text-[12px] md:text-[14px] lg:text-[16px]'><FormattedMessage id='customer.Communication'/></p>
        </div>

        <button onClick={()=>setIsChannelssOpen(true)} className={`p-2 flex ${isRTL ? 'flex-row-reverse':"flex-row"} 
          text-[12px] md:text-[14px] justify-between items-center xl:transition-all xl:duration-200
        hover:from-[rgb(27,134,98)] hover:to-[rgb(20,135,97)] hover:to-50% cursor-pointer 
          px-4 rounded-xl text-white bg-linear-to-b from-[rgba(0,207,138)] to-[rgba(0,165,110)] to-50%`} style={{fontFamily:"IBMPlexSansArabicSemiBold"}}> 
          <FormattedMessage id='customer.AddChannel'/> <Plus className='w-4 h-4'/>
        </button>

      </div>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5'>
        
        {channelsList.map((channels)=>(
          <Card className='flex flex-col gap-y-5 overflow-hidden group relative
          border-[rgba(229,231,235)] rounded-xl bg-[rgba(255,255,255)] p-4 pt-10' key={channels.id}
          >
                
            <CardTitle className='flex gap-x-5 items-center'>
              <div className='rounded-full p-2 text-white bg-linear-to-b from-[rgba(0,207,138)] to-[rgba(0,165,110)] to-50%'>{channels.logo}</div>
              <h4 className='text-[rgba(3,31,51,1)] text-[18px]' style={{fontFamily:"IBMPlexSansArabicSemiBold"}}>{channels.title}</h4>
            </CardTitle>
            <CardDescription className='flex flex-col items-start'>
              <div className='flex flex-col items-start gap-5'>
                <h4 className={`${channels.statusTextColor} ${channels.statusBGColor} flex text-[16px] rounded-3xl px-3 py-1`} style={{fontFamily:"IBMPlexSansArabicMedium"}}>{channels.status}</h4>
                <p className='text-[16px]'>{channels.description}</p>
              </div>
              
            
            </CardDescription>
            <CardFooter className='border-t gap-2 border-[rgba(243,244,246)] mt-2 flex max-xl:flex-col p-4'>
              <Button className='w-full font-semibold xl:group-hover:w-auto xl:group-hover:min-w-[200px] text-[rgba(54,65,83,1)] 
                max-md:text-[12px] hover:text-white flex items-center justify-center  hover:bg-[rgba(0,207,138,1)] bg-[rgba(243,246,246)] 
                p-3 rounded-xl xl:transition-all xl:duration-500 xl:ease-in-out' style={{fontFamily:"IBMPlexSansArabicSemiBold"}}>
                <Eye/><FormattedMessage id='customer.Offer'/>
              </Button>
              <div className='flex gap-2 xl:opacity-0 xl:translate-x-4 xl:group-hover:opacity-100 xl:group-hover:translate-x-0 xl:transition-all xl:duration-200 xl:ease-in-out'>
                <Button onClick={()=>setIsChannelssEditOpen(true)} className='bg-[rgba(243,246,246)] text-[rgba(54,65,83,1)] hover:text-white p-3 rounded-xl'><Edit/></Button>
                <Button className='bg-[rgba(243,246,246)] text-[rgba(54,65,83,1)] hover:text-white p-3 rounded-xl'><Copy/></Button>
                <Button className='bg-[rgba(254,242,242)] hover:bg-[#9d030b] p-3 rounded-xl'><Trash2 className='text-[rgba(231,0,11,1)]'/></Button>    
              </div>
                    
            </CardFooter>
              
          </Card>
        ))}
        
        
        <Card onClick={()=>setIsChannelssOpen(true)} className={`flex flex-col cursor-pointer xl:hover:bg-[rgba(238,255,238,0.41)] 
          xl:transition-all xl:duration-200 border-2 border-[rgb(0,207,138)] items-center justify-center py-5 min-h-[320px]`}>
          {/* Icon */}
          <div className=" rounded-full bg-[rgba(0,207,138,0.1)] p-4">
            <Plus className="h-6 w-6 text-[rgb(0,207,138)]" />
          </div>
          
          {/* Heading */}
          <h3 className="text-[24px] text-[rgb(0,207,138)] font-semibold text-center mb-2" style={{fontFamily:"IBMPlexSansArabicSemiBold"}}>
            <FormattedMessage id='customer.AddNewChannel'/>
          </h3>
          
        </Card>
      </div>
      <ChannelsModal confirm={<FormattedMessage id='customer.Add'/>} title={<FormattedMessage id='customer.AddNewChannel'/>} miniTitle={<FormattedMessage id='customer.AddNewCommunicationChannel'/>} open={isChannelssOpen} onClose={()=>setIsChannelssOpen(false)} onSubmit={handleAddChannels}/>
      <ChannelsModal confirm={<FormattedMessage id='customer.SaveChanges'/>} title={<FormattedMessage id='customer.ChannelEdit'/>} miniTitle={<FormattedMessage id='customer.UpdateChannel'/>} open={isChannelssEditOpen} onClose={()=>setIsChannelssEditOpen(false)} onSubmit={handleAddChannels}/>
   
    </div>
  )
}

export default CustomerChannels