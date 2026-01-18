'use client'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Edit, Eye, UsersRound, ReplyAll, Orbit, Trash2, Plus, User2 } from 'lucide-react'
import React, { useState } from 'react'
import { FormattedMessage } from 'react-intl'
import { AddUserModal } from './modals/AddUserModal'
import { EditUserModal } from './modals/EditUserModal'
import { Link } from 'react-router-dom'
import { AddRoleModal } from './modals/AddRoleModal'
// import { Almarai, Rubik } from 'vite/font/google';


const user_contents=[
  {
    FullName:"Ahmed Al-Mansouri",
    Email:"ahmed.mansouri@company.sa",
    Role:"System Admin",
    Department:"Finance ",
    Status:"Deleted",
  },
  {
    FullName:"Ahmed Al-Mansouri",
    Email:"ahmed.mansouri@company.sa",
    Role:"System Admin",
    Department:"Finance ",
    Status:"Deactivated",
  },
  {
    FullName:"Ahmed Al-Mansouri",
    Email:"ahmed.mansouri@company.sa",
    Role:"System Admin",
    Department:"Finance ",
    Status:"Active",
  }
]

const user_roles=[
  {
    header:'System Admin',
    desc:'Responsible for the administrative supervision of system operations within the government entity',
    num_users:4
  },
  {
    header:'System Admin',
    desc:'Responsible for the administrative supervision of system operations within the government entity',
    num_users:4
  },
  {
    header:'System Admin',
    desc:'Responsible for the administrative supervision of system operations within the government entity',
    num_users:4
  },
  {
    header:'System Admin',
    desc:'Responsible for the administrative supervision of system operations within the government entity',
    num_users:4
  }
]

function Users() {
  const [isView, setIsView] = useState('Users');
  const [isAddUserOpen, setisAddUserOpen] = useState(false);
  const [isEditOpen, setIsEditOpen]=useState(false);
  const [isAddRoleOpen, setisAddRoleOpen]=useState(false);
  const handleAddUser = (userData: any) => {
    console.log('New user:', userData)
    // Add your API call here
  }
//   const rubik = Rubik({ 
//   subsets: ['latin'],
//   weight: ['300', '400', '500', '600', '700', '800', '900']
// });

// const almarai = Almarai({ 
//   subsets: ['latin'],
//   weight: ['300', '400', '700', '800']
// });
  return (
    <div className='text-[16px]'>
      <div className='flex justify-between px-5 border-y border-[rgba(194,194,194)]'>
        <div className='flex justify-between gap-x-5'>
          <h3 onClick={()=>{setIsView('Users')}} className={`${isView==='Users'? 'text-[rgba(0,207,138,1)] outline-0 border-b-4 border-[rgba(0,207,138,1)]':'hover:outline-0 hover:border-b-4 hover:text-[rgba(0,207,138,1)] hover:border-[rgba(0,207,138,1)]'} 
            flex gap-x-3 select-none transition-all duration-300 rounded-[2px] mt-5`}>
              <UsersRound/><FormattedMessage id='users.All_Users'/>
          </h3>
          <h3 onClick={()=>{setIsView('Roles')}} className={`${isView==='Roles'? 'text-[rgba(0,207,138,1)] outline-0 border-b-4 border-[rgba(0,207,138,1)]':'hover:outline-0 hover:border-b-4 hover:text-[rgba(0,207,138,1)] hover:border-[rgba(0,207,138,1)]'} 
            flex gap-x-3 select-none transition-all duration-300 rounded-[2px] mt-5`}>
              <Orbit/><FormattedMessage id='users.Roles'/>
          </h3>
        </div>
        <Button onClick={() => setisAddUserOpen(true)} className={isView==='Users'?'flex hover:bg-[#118760] text-[16px] my-5 justify-between gap-10 text-white bg-[rgba(0,207,138)]':'hidden'}>
          <Plus/>
          <span><FormattedMessage id='users.AddUser'/></span>
        </Button>
        <Button onClick={() => setisAddRoleOpen(true)} className={isView==='Roles'?'flex hover:bg-[#118760] text-[16px] my-5 justify-between gap-10 text-white bg-[rgba(0,207,138)]':'hidden'}>
          <Plus/>
          <span><FormattedMessage id='users.AddRole'/></span>
        </Button>
      </div>
      
      <div className={isView==='Users'?'w-full p-10 overflow-x-auto':'hidden'}>
        <Table>
          <TableHeader className='bg-[rgba(222,255,236,1)] hover:bg-[rgba(222,255,236,1)] border-0 rounded-2xl'>
            <TableRow className='hover:bg-[rgba(222,255,236,1)]'>
              <TableHead className="text-center">Full Name</TableHead>
              <TableHead className="text-center">Email</TableHead>
              <TableHead className="text-center">Role</TableHead>
              <TableHead className="text-center">Department</TableHead>
              <TableHead className="text-center">Status</TableHead>
              <TableHead className="text-center">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {user_contents.map((invoice)=> (

              <TableRow className='text-center'>
              <TableCell>{invoice.FullName}</TableCell>
              <TableCell>{invoice.Email}</TableCell>
              <TableCell>{invoice.Role}</TableCell>
              <TableCell>{invoice.Department}</TableCell>
              <TableCell>
                <Badge className={invoice.Status==='Active' ? 'bg-[rgba(189,255,213)] font-medium text-[rgba(1,194,73)]':'hidden'}>{invoice.Status}</Badge>
                <Badge className={invoice.Status==='Deleted' ?'bg-[rgb(255,232,233)] font-medium text-[rgba(231,0,11)]':'hidden'}>{invoice.Status}</Badge>
                <Badge className={invoice.Status==='Deactivated' ?'bg-[rgba(227,227,227)] font-medium text-[rgba(88,88,88)]':'hidden'}>{invoice.Status}</Badge>
                <Badge className={invoice.Status==='Invited' ?'bg-[rgba(216,231,255)] font-medium text-[rgba(43,127,255)]':'hidden'}>{invoice.Status}</Badge>
              </TableCell>
              <TableCell className='flex gap-x-2 justify-center'>
                <><Eye className='w-10 h-5'/></>
                <><Edit onClick={() => setIsEditOpen(true)} className='w-5 h-5'/></>
                <><Trash2 className='w-5 h-5 text-[rgba(231,0,11)]'/></>
              </TableCell>
            </TableRow>
          ))}
          </TableBody>
          <TableFooter>
            <TableRow>
              {/* pagination */}
            </TableRow>
          </TableFooter>
        </Table>
      </div>
      
      <div className={isView==='Roles'?'w-full grid grid-cols-3 gap-4 p-10 overflow-x-auto':'hidden'}>
        
        { user_roles.map((roles)=>(

          <div className='p-3 flex flex-col gap-y-5 rounded-xl' style={{ boxShadow: '0.65px 0.65px 5.17px 0px rgba(0, 0, 0, 0.06)' }}>
            <h1 className='flex justify-start items-start text-2xl'>
              <div className='bg-[rgba(235,255,249)] text-[rgba(0,207,138)] rounded-full p-2'>
                <User2 className='rounded-full'/>
              </div>
              {roles.header}
            </h1>
            
            <p className='text-[16px]'>{roles.desc}</p>
            <div className='flex gap-x-3'>
              <UsersRound/>
              <span>{roles.num_users}</span>
              <span>Users</span>
            </div>
            <div className='text-[rgba(0,207,138,1)] flex gap-x-2'>
              <Eye className=''/>
              <h4 className='underline'>View Details</h4>
            </div>
          </div>
        ))}
        
      </div>
      <AddUserModal open={isAddUserOpen} onClose={() => setisAddUserOpen(false)} onSubmit={handleAddUser}/>
      <EditUserModal open={isEditOpen} onClose={()=>setIsEditOpen(false)} onSubmit={handleAddUser}/>
      <AddRoleModal open={isAddRoleOpen} onClose={()=>setisAddRoleOpen(false)} onSubmit={handleAddUser}/>
    </div>
  )
}

export default Users

{/* import { useState } from 'react'
import { AddUserModal } from '@/components/AddUserModal'
import { Button } from '@/components/ui/button'

export function UserManagement() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleAddUser = (userData: any) => {
    console.log('New user:', userData)
    // Add your API call here
  }

  return (
    <div>
      <Button 
        onClick={() => setIsModalOpen(true)}
        className="bg-emerald-500 hover:bg-emerald-600"
      >
        + Add New User
      </Button>

      <AddUserModal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddUser}
      />
    </div>
  )
} */}