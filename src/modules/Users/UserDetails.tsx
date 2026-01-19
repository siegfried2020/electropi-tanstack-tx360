import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Plus, User2, UserCircle } from 'lucide-react'
import React from 'react'

function UserDetails() {
  return (
    <div>
      <div className='flex justify-between my-20 px-10'>
        
        <div className='flex gap-4 justify-center items-center'>
          <div className='bg-[rgba(222,238,233,1)] rounded-full p-5'><User2 className='w-15 h-15 text-[rgba(0,207,138)]'/></div>
          <div>
            <h1 className='text-[26px] text-[rgba(3,31,51)]'>أحمد المنصوري</h1>
            <h5 className='text-[14px]'>ahmed.mansouri@company.sa</h5>
          </div>
        </div>

        <Button className='flex hover:bg-[#118760] text-[16px] my-5 text-white bg-[rgba(0,207,138)]'>
          <Plus/>
          <span>Edit user data</span>
        </Button>

      </div>

      <div className='mt-10 mx-15'>
        <h1 className='text-[rgba(92,92,92)] text-[16px]'>Basic Information</h1>
        <div className='shadow-[0_0_10.6px_1px_rgba(0,0,0,0.04)] mt-2 grid grid-cols-2 p-5 rounded-xl'>
          
          <div className='flex flex-col gap-y-2'>
            
            <div>
              <Label className='text-[rgba(106,114,130)] text-[16px]'>Full Name</Label>
              <h1 className='text-[20px] text-[rgba(3,31,51,)]'>Ahmed Mohammed Abdullah Al Mansouri</h1>
            </div>
            
            <div>
              <Label className='text-[rgba(106,114,130)] text-[16px]'>Email</Label>
              <h1 className='text-[20px] text-[rgba(3,31,51,)]'>a.elmansoury</h1>
            </div>
            
            <div>
              <Label className='text-[rgba(106,114,130)] text-[16px]'>الجهة</Label>
              <h1 className='text-[20px] text-[rgba(3,31,51,)]'>وزارة السياحة</h1>
            </div>

          </div>

          <div className='flex flex-col gap-y-2'>
            <div>
              <Label className='text-[rgba(106,114,130)] text-[16px]'>القسم</Label>
              <h1 className='text-[20px] text-[rgba(3,31,51,)]'>الشئون المالية</h1>
            </div>
            
            <div>
              <Label className='text-[rgba(106,114,130)] text-[16px]'>اسم المستخدم</Label>
              <h1 className='text-[20px] text-[rgba(3,31,51,)]'>a.elmansoury</h1>
            </div>
            
            <div>
              <Label className='text-[rgba(106,114,130)] text-[16px]'>حالة المستخدم</Label>
              <h1 className='bg-[rgba(189,255,213)] sm:max-w-[80px] px-2 rounded-2xl text-center text-[20px] text-[rgba(1,194,73)]'>نشط</h1>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default UserDetails