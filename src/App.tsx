import { useEffect, useState } from 'react'
import { BrowserRouter, createBrowserRouter, Route, RouterProvider, Routes } from "react-router-dom";
import './App.css'
import { FormattedMessage, useIntl } from 'react-intl'
import { useLocale } from './i18n/intlProviderWrapper'
import Strategy from './modules/Strategy/Strategy'
import MasterLayout from './modules/shared/MasterLayout';
import Users from './modules/Users/Users';
import UserDetails from './modules/Users/UserDetails';
import CustomerTrips from './modules/CustomerTrips/CustomerTrips';


function App() {
  // const [isView, setIsView] = useState('grid');
  const { locale } = useLocale();
  const isRTL = locale === 'ar';
  const intl = useIntl();
 
  return (
    <BrowserRouter>
        <Routes>
          <Route path="/" element={<Strategy />} />
          <Route path="/users" element={<Users />} />
          <Route path="/users/userDetails" element={<UserDetails />} />
          <Route path="/Customer-Trip" element={<CustomerTrips/>}/>
        </Routes>
      
    </BrowserRouter>
  )
}

    
// import { Bold, Calendar, CheckCircle, Copy, Edit, Eye, Grid, List, PersonStanding, Plus, Sidebar, Trash, Trash2, TrendingUp } from 'lucide-react'
// import profile from '../src/assets/profile.svg'
// import { Button } from './components/ui/button'
// import { Card, CardDescription, CardFooter, CardTitle } from './components/ui/card'

// interface ProgressBarProps {
  //   percentage: number;
  //   showArrow?: boolean;
  //   animated?: boolean;
  //   isView: String;
  //   rgba:String;
  //   rgbaSec:String;
  // }
  
  // const ProgressBar = ({ 
    //   percentage, 
    //   showArrow = true,
    //   animated = true,
    //   isView,
    //   rgba,
    //   rgbaSec,
    // }: ProgressBarProps) => {
//   const [width, setWidth] = useState(0);

//   useEffect(() => {
//     if (animated) {
//       // Animate from 0 to target percentage
//       const timer = setTimeout(() => setWidth(percentage), 100);
//       return () => clearTimeout(timer);
//     } else {
//       setWidth(percentage);
//     }
//   }, [percentage, animated]);

//   return (
//     <div className={`${isView === 'grid'?(`w-full`):(`min-w-3xs flex flex-col lg:items-center lg:justify-center`)}`}> 
//       <div className='flex justify-between gap-x-2 text-[14px] max-md:text-[11px]'>
//         <div className='flex gap-x-3'>
//           {showArrow && percentage > 0 && (
//           <TrendingUp className='w-5'/> )}
//           <h2><FormattedMessage id='home.percent'/></h2>
//         </div>
//         <span style={{color:`${rgba}`, fontWeight:'Bold'}}>{percentage}%</span>
//       </div>

//       <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
//         <div
//           className={`h-full rounded-full transition-all duration-1000 ease-out`}
//           style={{ width: `${width}%`, background: `linear-gradient(to right, ${rgba}, ${rgbaSec})` }}
//         />
//       </div>

//     </div>
    
//   );
// };

// const card_contents=[
//   {
//     headerEn: "Customer experience strategy 2020-2023",
//     headerAr: "2020-2023 استراتيجية تجربة العميل",
//     user_professionEn:"The advisor",
//     user_professionAr:"المستشار",
//     user_NameEn:"Dima Ahmed",
//     user_NameAr:"ديمة أحمد",
//     calender:"28/12/2023",
//     statusAr:"مكتملة",
//     statusEn:"completed",
//     progress:35,
//     rgba:'rgba(0, 102, 255)',
//     rgbaSec:'rgba(0, 61, 153)'
//   },
//   {
//     headerEn: "Customer experience strategy 2020-2023",
//     headerAr: "2020-2023 استراتيجية تجربة العميل",
//     user_professionEn:"The advisor",
//     user_professionAr:"المستشار",
//     user_NameEn:"Dima Ahmed",
//     user_NameAr:"ديمة أحمد",
//     calender:"28/12/2023",
//     statusEn:"Active",
//     statusAr:"مفعلة",
//     progress:85,
//     rgba:`rgba(0,207,138,1)`,
//     rgbaSec:`rgba(0, 204, 136)`
//   }
// ]



{/* <div className='px-5 min-h-screen bg-gradient-to-r from-emerald-100/70 via-emerald-50/60 to-white w-full'>
      
      <h1 className='lg:text-2xl text-xl font-bold'><FormattedMessage id="home.Strategy"/></h1>
      <div className='flex flex-col-reverse gap-y-5 text-[14px] mt-5 xl:flex-row xl:justify-between xl:items-center'>
        <div className='categories flex max-lg:flex-col gap-x-5 text-start'>
          <h4 className='text-rgba(54,65,83,1) xl:text-[12px] p-2'><FormattedMessage id='home.Status'/>:</h4>
          <div className='text-[12px] xl:text-[14px]'>
            <button className='category'><FormattedMessage id='home.All'/> <span>(2)</span></button>
            <button className='category'><FormattedMessage id='home.Draft'/> <span>(0)</span></button>
            <button className='category'><FormattedMessage id='home.Under'/> <span>(0)</span></button>
            <button className='category'><FormattedMessage id='home.Active'/> <span>(1)</span></button>
            <button className='category'><FormattedMessage id='home.Complete'/> <span>(1)</span></button>
          </div>
        </div>

        <div className='list-names grid-flex-list-icons flex gap-x-5'>
          <div className='p-2 bg-[rgba(0,207,138,1)] text-white px-5 rounded-xl'>
            <button className='flex items-center justify-center gap-x-2 text-[12px] md:text-[12px] lg:text-[14px]'><FormattedMessage id='home.AddCard'/><Plus className='w-3 h-3 md:w-5 md:h-5'/></button>
          </div>
          <div className='grid-list flex gap-x-3 justify-center items-center bg-[rgba(243,244,246,1)] p-1 rounded-[8px]'>
            <div><button onClick={()=>setIsView("grid")} className={`grid-list-button ${isView ==='grid'? ("bg-[rgba(255,255,255)] text-[rgba(0,207,138,1)] shadow-[0_2px_4px_-2px_rgba(0,0,0,0.1),0_4px_6px_-1px_rgba(0,0,0,0.1)]"):("")}`}><Grid className='w-3 h-3 xl:w-4 xl:h-4'/></button></div>
            <div><button onClick={()=>setIsView("flex")} className={`grid-list-button ${isView ==='grid'? (""):("bg-[rgba(255,255,255)] text-[rgba(0,207,138,1)] shadow-[0_2px_4px_-2px_rgba(0,0,0,0.1),0_4px_6px_-1px_rgba(0,0,0,0.1)]")}`}><List className='w-3 h-3 xl:w-4 xl:h-4'/></button></div>
          </div>
        </div>

      </div>
      
      <div className={`${isView ==='grid'? (`grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5`):(`flex flex-col gap-y-5`)} mt-20`}>
        
        {card_contents.map((content)=>(  
          // overflow-hidden helps prevents from going outside the border of card
          <Card className={`${isView==='grid' ?(`border-[0.8px] flex flex-col gap-y-5 overflow-hidden group relative
            border-[rgba(229,231,235)] rounded-xl bg-[rgba(255,255,255)] p-4 pt-10 `)
            :(`border-[0.8px] flex flex-col w-full gap-y-5 border-[rgba(229,231,235)] rounded-xl bg-[rgba(255,255,255)] p-4 pt-5`)}`}>
          
            <CardTitle className="text-[18px] font-bold max-md:text-[16px]">{isRTL ? (content.headerAr):(content.headerEn)}</CardTitle>
            <CardDescription className={`${isView==='grid' ? (`flex flex-col gap-y-5`):(`flex flex-col lg:flex-row gap-3`)}`}>
              <div className='profile flex flex-row gap-x-3 items-center'>
                <div className='bg-[rgba(233,249,248)] border border-[rgba(204,204,204)] p-2 rounded-full'>
                  <img src={profile} alt="profile" className='w-7 h-7'/>
                </div>
                <div className='max-md:text-[12px]'>
                  <h4>{isRTL?(content.user_professionAr):(content.user_professionEn)}</h4>
                  <h4>{isRTL?(content.user_NameAr):(content.user_NameAr)}</h4>
                </div>
                
                <div className={`flex items-center gap-x-3 max-md:text-[12px] ${isView==='grid'?('hidden'):('lg:hidden')}`}>
                  <Calendar/>
                  <p><FormattedMessage id='home.modified'/>: {content.calender}</p>
                </div>
              </div>
              <div className={`flex items-center gap-x-3 ${isView==='grid'?'text-[12px] lg:text-[14px]':'max-lg:hidden'}`}>
                <Calendar/>
                <p><FormattedMessage id='home.modified'/>: {content.calender}</p>
              </div>
              <ProgressBar percentage={content.progress} showArrow={true} animated={true} isView={isView} rgba={content.rgba} rgbaSec={content.rgbaSec}/>
              <CardTitle className={`${isView==='grid' ?('flex items-center gap-x-2 text-[12px] lg:text-[14px]'):('hidden')}`}>
                <CheckCircle className='max-lg:w-4'/> <FormattedMessage id='home.Status'/>:      
                <span className={`${content.statusEn==='completed'?('text-[rgba(0,153,102)] rounded-2xl bg-[rgba(236,253,245)] p-1 px-2 lg:p-2 lg:px-3'):('hidden')}`}>{isRTL?content.statusAr :content.statusEn}</span>
                <span className={`${content.statusEn==='Active' ?('text-[rgba(0,146,184)] rounded-2xl bg-[rgba(236,254,255)] p-1 px-2 lg:p-2 lg:px-3'):('hidden')}`}>{isRTL?content.statusAr :content.statusEn}</span>
              </CardTitle>
            
              {isView==='grid' ? (
                <CardFooter className='border-t gap-2 border-[rgba(243,244,246)] mt-2 flex max-xl:flex-col p-4'>
                  <Button className='w-full xl:group-hover:w-auto xl:group-hover:min-w-[200px] text-[rgba(54,65,83,1)] max-md:text-[12px] hover:text-white flex items-center justify-center font-bold hover:bg-[rgba(0,207,138,1)] bg-[rgba(243,246,246)] p-3 rounded-xl xl:transition-all xl:duration-500 xl:ease-in-out'><Eye/><FormattedMessage id='home.Review'/></Button>
                  <div className='flex gap-2 xl:opacity-0 xl:translate-x-4 xl:group-hover:opacity-100 xl:group-hover:translate-x-0 xl:transition-all xl:duration-200 xl:ease-in-out'>
                    <Button className='bg-[rgba(243,246,246)] text-[rgba(54,65,83,1)] hover:text-white p-3 rounded-xl'><Edit/></Button>
                    <Button className='bg-[rgba(243,246,246)] text-[rgba(54,65,83,1)] hover:text-white p-3 rounded-xl'><Copy/></Button>
                    <Button className='bg-[rgba(254,242,242)] hover:bg-[#9d030b] p-3 rounded-xl'><Trash2 className='text-[rgba(231,0,11,1)]'/></Button>    
                  </div>
                  
                </CardFooter>
              ):
              (
              <CardFooter className='flex p-0 lg:p-4 gap-x-1 sm:gap-x-3'>
                <Button className='flex items-center max-md:text-[12px] text-[rgba(54,65,83,1)] hover:bg-[rgba(0,207,138,1)] hover:text-white justify-center font-bold bg-[rgba(243,246,246)] p-3 rounded-xl min-w-[100px]'><Eye/><FormattedMessage id='home.Review'/></Button>
                <Button className='bg-[rgba(243,246,246)] text-[rgba(54,65,83,1)] hover:text-white p-3 rounded-xl'><Edit/></Button>
                <Button className='bg-[rgba(243,246,246)] text-[rgba(54,65,83,1)] hover:text-white p-3 rounded-xl'><Copy/></Button>
                <Button className='bg-[rgba(254,242,242)] hover:bg-[#9d030b] p-3 rounded-xl'><Trash2 className='text-[rgba(231,0,11,1)]'/></Button>            
              </CardFooter>
            )}
          </CardDescription>
          <CardTitle className={`${isView==='grid' ?('hidden'):('flex max-md:text-[12px] items-center gap-x-2')}`}><CheckCircle className='max-md:w-4'/> <FormattedMessage id='home.Status'/>: 
            <span className={`${content.statusEn==='completed' ?('text-[rgba(0,153,102)] rounded-2xl bg-[rgba(236,253,245)] p-2 px-3'):('hidden')}`}>{isRTL?content.statusAr :content.statusEn}</span>
            <span className={`${content.statusEn==='Active' ?('text-[rgba(0,146,184)] rounded-2xl bg-[rgba(236,254,255)] p-2 px-3'):('hidden')}`}>{isRTL?content.statusAr :content.statusEn}</span>
          </CardTitle>
            
        </Card>
        ))}
*/}
    //     <Card className={'flex flex-col border-2 border-dashed border-[#0aaa1c] items-center justify-center p-5 min-h-[300px]'}>
    //       {/* Icon */}
    //       <div className=" rounded-full bg-teal-100 p-4">
    //         <Plus className="h-6 w-6 text-teal-600" />
    //       </div>
          
    //       {/* Heading */}
    //       <h3 className="text-xl font-semibold text-center mb-2">
    //         <FormattedMessage id='home.AddCard'/>
    //       </h3>
          
    //       {/* Description */}
    //       <p className="text-sm text-muted-foreground text-center">
    //         <FormattedMessage id='home.Click'/>
    //       </p>
    //     </Card>
          
    //   </div>
    // </div> 

export default App
