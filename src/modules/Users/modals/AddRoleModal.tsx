import { useState, useMemo } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { X } from 'lucide-react'
import { useLocale } from '@/i18n/intlProviderWrapper'
import { FormattedMessage, useIntl } from 'react-intl'
import { Label } from '@/components/ui/label'

// Define permission options
const PERMISSIONS = [
  { id: 'rolePermissionManagement', labelEn: 'Role and Permission Management', labelAr: 'إدارة الأدوار والصلاحيات' },
  { id: 'userManagement', labelEn: 'User Management (Add / Edit / Delete)', labelAr: 'إدارة المستخدمين (إضافة / تعديل / حذف)' },
  { id: 'systemSettings', labelEn: 'System Settings Control', labelAr: 'التحكم في إعدادات النظام' },
  { id: 'reportGeneration', labelEn: 'Report Generation', labelAr: 'إنشاء التقارير' },
  { id: 'dataExport', labelEn: 'Data Export', labelAr: 'تصدير البيانات' },
  { id: 'auditLogs', labelEn: 'Audit Logs Access', labelAr: 'الوصول إلى سجلات التدقيق' }
] as const

// Define Zod schema
const roleSchema = () =>{
  const intl =useIntl();
  return useMemo ( 
    ()=> 
      z.object({
    RoleName: z.string()
      .min(5, intl.formatMessage({ id: 'users.RoleNameMinSchema' }))
      .max(30, intl.formatMessage({ id: 'users.RoleNameMaxSchema' }))
      .regex(/^[a-zA-Z\u0600-\u06FF\s-]+$/, intl.formatMessage({id:'users.RoleNameRegexSchema'})),
    Description: z.string()
      .min(5, intl.formatMessage({id:'users.DescriptionMinSchema'}))
      .max(100, intl.formatMessage({id:'users.DescriptionMaxSchema'})),
    permissions: z.array(z.string())
      .min(1, intl.formatMessage({id:'users.PermissionsSchema'}))
  }),
  [intl]
  )
}
export type RoleFormData = {
  RoleName:string,
  Description: string,
  permissions: string[]
}

interface AddRoleModalProps {
  open: boolean
  onClose: () => void
  onSubmit: (userData: RoleFormData) => void
}

export function AddRoleModal({ open, onClose, onSubmit }: AddRoleModalProps) {
  const { locale } = useLocale()
  const intl = useIntl()
  const isRTL = locale === 'ar'
  const userRoleSchema =roleSchema()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    control,
    watch
  } = useForm<RoleFormData>({
    resolver: zodResolver(userRoleSchema),
    defaultValues: {
      RoleName: '',
      Description: '',
      permissions: []
    }
  })

  const selectedPermissions = watch('permissions')

  const onSubmitForm = async (data: RoleFormData) => {
    try {
      await onSubmit(data)
      reset()
      onClose()
    } catch (error) {
      console.error('Error submitting form:', error)
    }
  }

  const handleClose = () => {
    reset()
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[600px] top-5 translate-y-10 p-0 my-0 bg-white [&>button]:hidden">
        {/* Header with custom styling */}
        <DialogHeader className="bg-emerald-500 px-6 py-4 rounded-t-lg">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-white font-bold text-xl">
              <FormattedMessage id='users.AddNewRole'/>
            </DialogTitle>
            <button 
              onClick={handleClose}
              className="text-white hover:bg-emerald-600 rounded p-1"
              type="button"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </DialogHeader>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmitForm)}>
          <div className="space-y-4 pt-4 px-2 sm:px-7">
            {/* Role Name */}
            <div className='px-3'>
              <label className="block text-sm font-bold mb-2">
                <FormattedMessage id='users.RoleName'/>
              </label>
              <Input
                placeholder="System Administrator"
                {...register('RoleName')}
                className={errors.RoleName ? 'border-red-500' : ''}
              />
              {errors.RoleName && (
                <p className="text-red-500 text-sm mt-1">{errors.RoleName.message}</p>
              )}
            </div>

            {/* Description */}
            <div className='px-3'>
              <label className="block text-sm font-bold mb-2">
                <FormattedMessage id='users.Description'/>
              </label>
              <Input
                type="text"
                placeholder="Full system access and management capabilities"
                {...register('Description')}
                className={errors.Description ? 'border-red-500' : ''}
              />
              {errors.Description && (
                <p className="text-red-500 text-sm mt-1">{errors.Description.message}</p>
              )}
            </div>

            {/* Permissions */}
            <div>
              <label className="block text-sm font-bold mb-2 px-3">
                <FormattedMessage id='users.Permissions'/>
              </label>
              <div className='grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-0 px-3'>
                {PERMISSIONS.map((permission) => (
                  <Controller
                    key={permission.id}
                    name="permissions"
                    control={control}
                    render={({ field }) => (
                      <div className="flex items-center gap-3">
                        <Checkbox 
                          id={permission.id}
                          checked={field.value?.includes(permission.id)}
                          onCheckedChange={(checked) => {
                            const updatedPermissions = checked
                              ? [...(field.value || []), permission.id]
                              : field.value?.filter((val) => val !== permission.id) || []
                            field.onChange(updatedPermissions)
                          }}
                        />
                        <Label 
                          htmlFor={permission.id} 
                          className='text-[12px] sm:text-[14px] cursor-pointer'
                        >
                          {isRTL?permission.labelAr :permission.labelEn}
                        </Label>
                      </div>
                    )}
                  />
                ))}
              </div>
              {errors.permissions && (
                <p className="text-red-500 text-sm mt-2 px-3">{errors.permissions.message}</p>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <DialogFooter className={`flex ${isRTL?'max-md:flex-col-reverse':'max-md:flex-col'} gap-3 py-4 px-4 rounded-b-lg border bg-[rgba(249,250,251)] md:justify-end`}>
            <Button 
              type={isRTL ? 'button' : 'submit'}
              onClick={isRTL ? handleClose : undefined}
              variant={'outline'}
              className={isRTL ? "" : "bg-emerald-500 hover:bg-emerald-600 font-bold"}
              disabled={isSubmitting}
            >
              {isRTL ? <FormattedMessage id='users.Cancel'/> : <FormattedMessage id='users.AddNewRole'/>}
            </Button>
            <Button 
              type={isRTL ? 'submit' : 'button'}
              onClick={isRTL ? undefined : handleClose}
              variant="outline"
              className={isRTL ? "bg-emerald-500 hover:bg-emerald-600 font-bold" : ''}
              disabled={isSubmitting}
            >
              {isRTL ? <FormattedMessage id='users.AddNewRole'/> : <FormattedMessage id='users.Cancel'/>}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}


// import { useState } from 'react'
// import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
// import { Checkbox } from "@/components/ui/checkbox"
// import { Input } from '@/components/ui/input'
// import { Button } from '@/components/ui/button'
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
// import { X } from 'lucide-react'
// import { useLocale } from '@/i18n/intlProviderWrapper'
// import { FormattedMessage } from 'react-intl'
// import { Label } from '@/components/ui/label'

// interface AddUserModalProps {
//   open: boolean
//   onClose: () => void
//   onSubmit: (userData: any) => void
// }

// export function AddRoleModal({ open, onClose, onSubmit }: AddUserModalProps) {
//   const { locale } = useLocale();
//   const isRTL = locale === 'ar';
//   const [formData, setFormData] = useState({
//     RoleName: '',
//     Description: ''
//   })

//   const handleSubmit = () => {
//     onSubmit(formData)
//     onClose()
//     // Reset form
//     setFormData({ RoleName: '', Description: ''})
//   }

//   return (
//     <Dialog open={open} onOpenChange={onClose}>
//       <DialogContent className="sm:max-w-[600px] top-5 translate-y-10 p-0 my-0 bg-white [&>button]:hidden">
//         {/* Header with custom styling */}
//         <DialogHeader className="bg-emerald-500 px-6 py-4 rounded-t-lg">
//           <div className="flex items-center justify-between">
//             <DialogTitle className="text-white font-bold text-xl"><FormattedMessage id='users.AddNewRole'/></DialogTitle>
//             <button 
//               onClick={onClose}
//               className="text-white hover:bg-emerald-600 rounded p-1"
//             >
//               <X className="w-5 h-5" />
//             </button>
//           </div>
//         </DialogHeader>

//         {/* Form */}
//         <div className="space-y-4 pt-4 px-2 sm:px-7">
//           <div className='px-3'>
//             <label className="block text-sm font-bold mb-2"><FormattedMessage id='users.RoleName'/></label>
//             <Input
//               placeholder="Ahmed Al-Mansouri"
//               value={formData.RoleName}
//               onChange={(e) => setFormData({...formData, RoleName: e.target.value})}
//             />
//           </div>

//           <div className='px-3'>
//             <label className="block text-sm font-bold mb-2"><FormattedMessage id='users.Description'/></label>
//             <Input
//               type="text"
//               placeholder="ahmed.mansouri@company.sa"
//               value={formData.Description}
//               onChange={(e) => setFormData({...formData, Description: e.target.value})}
//             />
//           </div>
//           <div>
//             <label className="block text-sm font-bold mb-2 px-3"><FormattedMessage id='users.Permissions'/></label>
//             <div className='grid grid-cols-2 gap-y-3 gap-x-0'>
              
//               <div className="flex items-center gap-3">
//                 <Checkbox id="terms" />
//                 <Label htmlFor="terms" className='text-[12px] sm:text-[16px]'>Role and Permission Management</Label>
//               </div>
              
//               <div className="flex items-center gap-3">
//                 <Checkbox id="terms" />
//                 <Label htmlFor="terms" className='text-[12px] sm:text-[16px]'>User Management (Add / Edit / Delete)</Label>
//               </div>
              
//               <div className="flex items-center gap-3">
//                 <Checkbox id="terms" />
//                 <Label htmlFor="terms" className='text-[12px] sm:text-[16px]'>System Settings Control</Label>
//               </div>
              
//               <div className="flex items-center gap-3">
//                 <Checkbox id="terms" />
//                 <Label htmlFor="terms" className='text-[12px] sm:text-[16px]'>Role and Permission Management</Label>
//               </div>
              
//               <div className="flex items-center gap-3">
//                 <Checkbox id="terms" />
//                 <Label htmlFor="terms" className='text-[12px] sm:text-[16px]'>User Management (Add / Edit / Delete)</Label>
//               </div>
              
//               <div className="flex items-center gap-3">
//                 <Checkbox id="terms" />
//                 <Label htmlFor="terms" className='text-[12px] sm:text-[16px]'>User Management (Add / Edit / Delete)</Label>
//               </div>
//             </div>
//           </div>


          
//         </div>
//         {/* Action Buttons */}
//         <DialogFooter className={`flex ${isRTL?'max-md:flex-col-reverse':'max-md:flex-col'} gap-3 py-4 px-4 rounded-b-lg border bg-[rgba(249,250,251)] md:justify-end`}>
//           <Button 
//             onClick={isRTL?onClose:handleSubmit}
//             variant={'outline'}
//             className={isRTL?"":"bg-emerald-500  hover:bg-emerald-600 font-bold"}
//           >
//             {isRTL?<FormattedMessage id='users.Cancel'/>:<FormattedMessage id='users.AddNewRole'/>}
//           </Button>
//           <Button 
//             onClick={isRTL?handleSubmit:onClose}
//             variant="outline"
//             className={isRTL?"bg-emerald-500  hover:bg-emerald-600 font-bold":''}
//           >
//             {isRTL?<FormattedMessage id='users.AddNewRole'/>:<FormattedMessage id='users.Cancel'/>}
//           </Button>
//         </DialogFooter>
//       </DialogContent>
      
//     </Dialog>
//   )
// }




