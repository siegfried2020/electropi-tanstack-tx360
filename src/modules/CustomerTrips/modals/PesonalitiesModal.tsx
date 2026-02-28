import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { X } from 'lucide-react'
import { useLocale } from '@/i18n/intlProviderWrapper'
import { FormattedMessage, useIntl } from 'react-intl'
import * as z from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMemo, useState } from 'react'
import { Textarea } from '@/components/ui/textarea'

const userEditSchema=()=>{
  const intl =useIntl();
  
  return useMemo(
    ()=>
      z.object({
        
        PersonName: z
        .string()
        .min(5, intl.formatMessage({id:'customer.MinPersonName'}))
        .max(20, intl.formatMessage({id:'customer.MaxPersonName'})),
        ageGroup: z
        .number()
        .min(35, intl.formatMessage({id:'customer.MinAge'}, {min:35}))
        .max(40, intl.formatMessage({id:'customer.MaxAge'}, {max:40})),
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
    
export type PersonalityData = {
  PersonName: string;
  ageGroup: number;
  profession:string;
  goals:string;
  challenges:string;
  description:string;
}
  interface PersonalitiesModalProps {
    confirm: React.ReactElement;
    title:React.ReactElement;
    miniTitle:React.ReactElement;
    open: boolean;
    onClose: () => void;
    onSubmit: (userData: PersonalityData) => void
  }

function PesonalitiesModal({confirm, title, miniTitle, open, onClose, onSubmit }: PersonalitiesModalProps) {
  const { locale } = useLocale();
  const isRTL = locale === 'ar';
  const userSchema = userEditSchema()
      const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
        setValue,
        watch
      } = useForm<PersonalityData>({
        resolver: zodResolver(userSchema),
        defaultValues: {
          PersonName: '',
          ageGroup: 35,
          profession:'',
          goals:'',
          challenges:'',
          description:''

        }
      })
  
      const roleValue = watch('ageGroup');
  
    const onSubmitForm = async (data: PersonalityData) => {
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
              <span className="text-white font-bold text-[14px]">{miniTitle}</span>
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
            
            <div>
              <label className="block text-sm font-bold mb-2">{<FormattedMessage id='customer.CharacterName'/>}</label>
              <Input
                type="text"
                placeholder={`${isRTL?"أحمد - العميل المحترف":"Example: Ahmed - The Professional Client"}`}
                {...register('PersonName')}
                className={errors.PersonName? 'border-red-500' : ''}
              />
              {errors.PersonName && (
                <p className="text-red-500 text-sm mt-1">{errors.PersonName.message}</p>
              )}
            </div>

            <div className='flex flex-row gap-x-5 items-center'>
              <div className='w-full'>
                <label className="block text-sm font-bold mb-2">{<FormattedMessage id='customer.AgeGroup'/>}</label>
                <Input
                  type="text"
                  placeholder={`${isRTL?"35-45":"Example: 35-45"}`}
                  {...register('ageGroup')}
                  className={errors.ageGroup? 'border-red-500' : ''}
                />
                {errors.ageGroup && (
                  <p className="text-red-500 text-sm mt-1">{errors.ageGroup.message}</p>
                )}
              </div>
              <div className='w-full'>
                <label className="block text-sm font-bold mb-2"><FormattedMessage id='customer.Profession'/></label>
                <Input
                  type="text"
                  placeholder={`${isRTL?"مدير تنفيذي":"Example: CEO"}`}
                  {...register('profession')}
                  className={errors.profession? 'border-red-500' : ''}
                />
                {errors.profession && (
                  <p className="text-red-500 text-sm mt-1">{errors.profession.message}</p>
                )}
              </div>
            </div>
           
            <div className='w-full'>
              <label className="block text-sm font-bold mb-2"><FormattedMessage id='customer.Goals'/></label>
              <Textarea
                placeholder={`${isRTL?"ما الذي يسعى العميل لتحقيقه؟":"What is the client trying to achieve?"}`}
                {...register('goals')}
                className={`${errors.goals? 'border-red-500' : ''} w-full resize-none rounded-xl`}
              />
              {errors.goals && (
                <p className="text-red-500 text-sm mt-1">{errors.goals.message}</p>
              )}
            </div>
            <div className='w-full'>
              <label className="block text-sm font-bold mb-2">{<FormattedMessage id='customer.Challenges'/>}</label>
              <Textarea 
                placeholder={`${isRTL?"ما هي التحديات التي يواجهها؟":"What challenges does he face?"}`}
                {...register('challenges')}
                className={`${errors.challenges? 'border-red-500' : ''} w-full resize-none rounded-xl`}
              />
              {errors.challenges && (
                <p className="text-red-500 text-sm mt-1">{errors.challenges.message}</p>
              )}
            </div>
            <div className='w-full'>
              <label className="block text-sm font-bold mb-2"><FormattedMessage id='customer.Description'/></label>
              <Textarea
                placeholder={`${isRTL ? "وصف إضافي للشخصية":"Additional character description"}`}
                {...register('description')}
                className={`${errors.description? 'border-red-500' : ''} w-full resize-none rounded-xl`}
              />
              {errors.description && (
                <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>
              )}
            </div>
            

          </div>
          {/* Action Buttons */}
          <DialogFooter className={`flex ${isRTL?'max-md:flex-col-reverse':'max-md:flex-col'} shrink-0 gap-3 py-4 px-4 rounded-b-lg border bg-[rgba(249,250,251)] justify-end`}>
            <Button 
              type={isRTL ? 'button' : 'submit'}
              onClick={isRTL ? handleClose : undefined}
              variant={'outline'}
              className={isRTL ? "" : "bg-emerald-500 text-white hover:text-white hover:bg-emerald-600 font-bold"}
              disabled={isSubmitting}
            >
              {isRTL?<FormattedMessage id='users.Cancel'/>:confirm}
            </Button>
            <Button 
              type={isRTL ? 'submit' : 'button'}
              onClick={isRTL ? undefined : handleClose}
              variant="outline"
              className={isRTL ? "bg-emerald-500 text-white hover:text-white hover:bg-emerald-600 font-bold" : ''}
              disabled={isSubmitting}
            >
              {isRTL?confirm:<FormattedMessage id='users.Cancel'/>}
            
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default PesonalitiesModal