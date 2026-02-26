import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { X } from 'lucide-react'
import { useLocale } from '@/i18n/intlProviderWrapper'
import { FormattedMessage, useIntl } from 'react-intl'
import * as z from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMemo } from 'react'
import { Textarea } from '@/components/ui/textarea'

const KeySchema=()=>{
  const intl =useIntl();
  
  return useMemo(
    ()=>
      z.object({
        
        Name: z
        .string()
        .min(5, intl.formatMessage({id:'customer.MinPersonName'}))
        .max(20, intl.formatMessage({id:'customer.MaxPersonName'})),
        Impact: z
        .string()
        .min(5, intl.formatMessage({id:'customer.MinAge'}))
        .max(20, intl.formatMessage({id:'customer.MaxAge'})),
        profession: z
        .string()
        .min(5, intl.formatMessage({id: "customer.MinProf"}))
        .max(20, intl.formatMessage({id:"customer.Maxprof"})),
        goals: z
        .string()
        .min(5,   intl.formatMessage({id:"customer.MinGoals"}))
        .max(20,  intl.formatMessage({id:"customer.MaxGoals"})),
        challenges: z
        .string()
        .min(5,  intl.formatMessage({id:"customer.MinChallenges"}))
        .max(20, intl.formatMessage({id:"customer.MaxChallenges"})),
        description: z
        .string()
        .min(5,  intl.formatMessage({id:"customer.MinDescription"}))
        .max(20, intl.formatMessage({id:"customer.MaxDescription"}))
        
      }),
      [intl]
    )
  }
    
export type KeyData = {
  Name: string;
  Impact: string;
  profession:string;
  goals:string;
  challenges:string;
  description:string;
}
  interface KeyModalProps {
    confirm: React.ReactElement;
    title:React.ReactElement;
    open: boolean;
    onClose: () => void;
    onSubmit: (userData: KeyData) => void
  }

function KeyModal({confirm, title, open, onClose, onSubmit }: KeyModalProps) {
  const { locale } = useLocale();
  const isRTL = locale === 'ar';
  const userSchema = KeySchema()
    const {
      register,
      handleSubmit,
      formState: { errors, isSubmitting},
      reset,
    } = useForm<KeyData>({
      resolver: zodResolver(userSchema),
      defaultValues: {
        Name: '',
        Impact: '',
        profession:'',
        goals:'',
        challenges:'',
        description:''
      }
    })

    
    const onSubmitForm = async (data: KeyData) => {
      try{
      await onSubmit(data)
      reset()
      onClose()
    }catch(error){
      console.error('Error submitting form:', error)
    }
      
    }
  
    const handleClose = () => {
      reset()
      onClose()
    }
    return (
      <Dialog open={open} onOpenChange={handleClose}>
        <DialogContent className="sm:max-w-150 p-0 bg-white [&>button]:hidden
             max-h-[90vh] flex flex-col
             top-1/2 -translate-y-1/2" style={{fontFamily:"IBMPlexSansArabic"}}>
          {/* Header with custom styling */}
          <DialogHeader className="bg-emerald-500 px-6 py-4 rounded-t-lg">
            <div className="flex items-center justify-between">
              <div className='flex flex-col items-start'>
                <DialogTitle className={`text-white font-bold text-xl ${isRTL?"text-right":""}`} style={{fontFamily:"IBMPlexSansArabicSemiBold"}}>{title}</DialogTitle>
                <span className={`${ isRTL ? "text-white font-bold text-[14px]":"text-white font-bold text-[14px]"}`}></span>
              </div>
              <button 
                onClick={handleClose}
                className="text-white hover:bg-emerald-600 rounded p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </DialogHeader>
  
          {/* Form */}
          <form onSubmit={handleSubmit(onSubmitForm)} className="flex flex-col flex-1 overflow-hidden min-h-0">
            <div className="overflow-y-auto max-h-[65vh] space-y-4 pt-4 px-5 py-3">
              
              <div className='flex flex-col sm:flex-row items-center gap-3'>
                <div className='w-full'>
                  <label className="block text-sm font-bold mb-2"><FormattedMessage id='customer.IndicatorName'/></label>
                  <Input
                    type="text"
                    {...register('Name')}
                    className={errors.Name? 'border-red-500' : ''}
                    />
                  {errors.Name && (
                    <p className="text-red-500 text-sm mt-1">{errors.Name.message}</p>
                  )}
                </div>
 
                <div className='w-full'>
                  <label className="block text-sm font-bold mb-2"><FormattedMessage id='customer.Type'/></label>
                  <Input
                    type="text"
                    {...register('Impact')}
                    className={errors.Impact? 'border-red-500' : ''}
                  />
                  {errors.Impact && (
                    <p className="text-red-500 text-sm mt-1">{errors.Impact.message}</p>
                  )}
                </div>
              </div>
              <div className='flex flex-col sm:flex-row items-center gap-3'>
                <div className='w-full'>
                  <label className="block text-sm font-bold mb-2">{<FormattedMessage id='customer.PresentValue'/>}</label>
                  <Input
                    type="text"
                    {...register('challenges')}
                    className={errors.challenges? 'border-red-500' : ''}
                  />
                  {errors.challenges && (
                    <p className="text-red-500 text-sm mt-1">{errors.challenges.message}</p>
                  )}
                </div>
                <div className='w-full'>
                  <label className="block text-sm font-bold mb-2">{<FormattedMessage id='customer.TargetValue'/>}</label>
                  <Input
                    type="text"
                    {...register('challenges')}
                    className={errors.challenges? 'border-red-500' : ''}
                  />
                  {errors.challenges && (
                    <p className="text-red-500 text-sm mt-1">{errors.challenges.message}</p>
                  )}
                </div>
              </div>

              <div className='w-full'>
                <label className="block text-sm font-bold mb-2">{<FormattedMessage id='customer.Trend'/>}</label>
                <Input
                  type="text"
                  {...register('challenges')}
                  className={errors.challenges? 'border-red-500' : ''}
                />
                {errors.challenges && (
                  <p className="text-red-500 text-sm mt-1">{errors.challenges.message}</p>
                )}
              </div>
              
              <div className='w-full'>
                <label className="block text-sm font-bold mb-2"><FormattedMessage id='customer.Description'/></label>
                  <Textarea
                    {...register('profession')}
                    className={`${errors.profession? 'border-red-500' : ''} w-full resize-none  rounded-xl`}
                  />
                {errors.profession && (
                  <p className="text-red-500 text-sm mt-1">{errors.profession.message}</p>
                )}
              </div>

  
            </div>
            {/* Action Buttons */}
            <DialogFooter className={`flex ${isRTL?'max-md:flex-col-reverse':'max-md:flex-col'} shrink-0 gap-3 py-4 px-4 rounded-b-lg border bg-[rgba(249,250,251)] justify-end`}>
              <Button 
                type={isRTL ? 'button' : 'submit'}
                onClick={isRTL ? handleClose : undefined}
                variant={'outline'}
                className={isRTL ? "" : "bg-emerald-500 text-white hover:bg-emerald-600 font-bold"}
                // disabled={isSubmitting}
              >
                {isRTL?<FormattedMessage id='users.Cancel'/>:confirm}
              </Button>
              <Button 
                type={isRTL ? 'submit' : 'button'}
                onClick={isRTL ? undefined : handleClose}
                variant="outline"
                className={isRTL ? "bg-emerald-500 text-white hover:text-white hover:bg-emerald-600 font-bold" : ''}
                // disabled={isSubmitting}
              >
                {isRTL?confirm:<FormattedMessage id='users.Cancel'/>}
              
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    )
}

export default KeyModal