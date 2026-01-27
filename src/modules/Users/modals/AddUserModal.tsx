import { useState, useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { X } from 'lucide-react'
import { useLocale } from '@/i18n/intlProviderWrapper'
import { FormattedMessage, useIntl } from 'react-intl'

// Define Zod schema
const useUserSchema = () => {
  const intl = useIntl()

  return useMemo(
    () =>
      z.object({
        fullName: z
          .string()
          .min(10, intl.formatMessage({ id: 'users.fullNameMinSchema' }))
          .max(40,  intl.formatMessage({ id: 'users.fullNameMaxSchema' }))
          .regex(
            /^[a-zA-Z\u0600-\u06FF\s-]+$/,
             intl.formatMessage({ id: 'users.fullNameregexSchema' })
          ),
        email: z
          .string()
          .email( intl.formatMessage({ id: 'users.EmailSchema' }))
          .min(10,  intl.formatMessage({ id: 'users.EmailMinSchema' })),
        role: z
          .string()
          .min(5,  intl.formatMessage({ id: 'users.RoleSchema' })),
        department: z
          .string()
          .min(5,  intl.formatMessage({ id: 'users.departmentMinSchema' }))
          .max(20,  intl.formatMessage({ id: 'users.departmentMaxSchema' })),
      }),
    [intl]
  )
}


export type UserFormData = {
  fullName: string
  email: string
  role: string
  department: string
}
interface AddUserModalProps {
  open: boolean
  onClose: () => void
  onSubmit: (userData: UserFormData) => void
}

export function AddUserModal({ open, onClose, onSubmit }: AddUserModalProps) {
  const intl = useIntl()
  const { locale } = useLocale()
  const isRTL = locale === 'ar'
  const userSchema = useUserSchema()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    setValue,
    watch
  } = useForm<UserFormData>({
    resolver: zodResolver(userSchema),
    defaultValues: {
      fullName: '',
      email: '',
      role: '',
      department: ''
    }
  })

  const roleValue = watch('role')

  const onSubmitForm = async (data: UserFormData) => {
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
      <DialogContent className="sm:max-w-[700px] top-5 translate-y-10 mb-24 p-0 bg-white [&>button]:hidden">
        {/* Header with custom styling */}
        <DialogHeader className="bg-emerald-500 px-6 py-4 rounded-t-lg">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-white font-bold text-xl">
              <FormattedMessage id='users.AddUser'/>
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
          <div className="space-y-4 pt-4 px-7">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-bold mb-2">
                <FormattedMessage id='users.Name'/>
              </label>
              <Input
                placeholder="Ahmed Al-Mansouri"
                {...register('fullName')}
                className={errors.fullName ? 'border-red-500' : ''}
              />
              {errors.fullName && (
                <p className="text-red-500 text-sm mt-1">{errors.fullName.message}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-bold mb-2">
                <FormattedMessage id='users.Email'/>
              </label>
              <Input
                type="email"
                placeholder="ahmed.mansouri@company.sa"
                {...register('email')}
                className={errors.email ? 'border-red-500' : ''}
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
              )}
            </div>

            {/* Role */}
            <div>
              <label className="block text-sm font-bold mb-2">
                <FormattedMessage id='users.Role'/>
              </label>
              <Select 
                value={roleValue} 
                onValueChange={(val) => setValue('role', val, { shouldValidate: true })}
              >
                <SelectTrigger className={`w-full ${errors.role ? 'border-red-500' : ''}`}>
                  <SelectValue placeholder="System Admin" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">System Admin</SelectItem>
                  <SelectItem value="user">User</SelectItem>
                  <SelectItem value="manager">Manager</SelectItem>
                </SelectContent>
              </Select>
              {errors.role && (
                <p className="text-red-500 text-sm mt-1">{errors.role.message}</p>
              )}
            </div>

            {/* Department */}
            <div>
              <label className="block text-sm font-bold mb-2">
                <FormattedMessage id='users.Department'/>
              </label>
              <Input
                placeholder="Finance"
                {...register('department')}
                className={errors.department ? 'border-red-500' : ''}
              />
              {errors.department && (
                <p className="text-red-500 text-sm mt-1">{errors.department.message}</p>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <DialogFooter className={`flex ${isRTL?'max-md:flex-col-reverse':'max-md:flex-col'} gap-3 py-4 px-4 rounded-b-lg border bg-[rgba(249,250,251)] justify-end`}>
            <Button 
              type={isRTL ? 'button' : 'submit'}
              onClick={isRTL ? handleClose : undefined}
              variant={'outline'}
              className={isRTL ? "" : "bg-emerald-500 hover:bg-emerald-600 font-bold"}
              disabled={isSubmitting}
            >
              {isRTL ? <FormattedMessage id='users.Cancel'/> : <FormattedMessage id='users.Add'/>}
            </Button>
            <Button 
              type={isRTL ? 'submit' : 'button'}
              onClick={isRTL ? undefined : handleClose}
              variant="outline"
              className={isRTL ? "bg-emerald-500 hover:bg-emerald-600 font-bold" : ''}
              disabled={isSubmitting}
            >
              {isRTL ? <FormattedMessage id='users.Add'/> : <FormattedMessage id='users.Cancel'/>}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}


