'use client'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Edit, Eye, UsersRound, ReplyAll, Orbit, Trash2, Plus, User2 } from 'lucide-react'
import { useMemo, useState } from 'react';
import { FormattedMessage } from 'react-intl'
import { AddUserModal, type UserFormData, } from './modals/AddUserModal'
import { EditUserModal } from './modals/EditUserModal'
import { Link } from 'react-router-dom'
import { AddRoleModal, type RoleFormData } from './modals/AddRoleModal'
import { RoleDetailsModal } from './modals/RoleDetails'
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination'
import { useLocale } from '@/i18n/intlProviderWrapper'
import { FilterUsers, EMPTY_FILTERS, type UserFilters } from './modals/filterUsers'
// import { Almarai, Rubik } from 'vite/font/google';
import { useSearch } from '@/context/SearchContext';

// Add proper types
interface UserRole {
  header: string;
  desc: string;
  num_users: number;
}
interface UserContent {
  FullName: string;
  Email: string;
  Role: string;
  Department: string;
  Status: 'Active' | 'Deleted' | 'Deactivated' | 'Invited';
  LastLogin?: string; // 'YYYY-MM-DD'
}

const user_contents: UserContent[] = [
  { FullName: "Ahmed Al-Mansouri", 
    Email: "ahmed.mansouri@company.sa", 
    Role: "System Admin", Department: "Finance",          
    Status: "Deleted",  LastLogin: "2026-04-12" },
  
  { FullName: "Michael Smith",      
    Email: "michael.smith@company.sa",  
    Role: "subordinate",  Department: 
    "computer Science", Status: "Active",   
    LastLogin: "2026-05-17" },
  
  { FullName: "Samora",  
    Email: "Samora.mansouri@company.sa",
    Role: "Ai Specialist", 
    Department: "computer Science", 
    Status: "Active",   
    LastLogin: "2026-05-19" },
];

const user_roles: UserRole[] = [
  {
    header: 'System Admin',
    desc: 'Responsible for the administrative supervision of system operations within the government entity',
    num_users: 4
  },
  {
    header: 'System Admin',
    desc: 'Responsible for the administrative supervision of system operations within the government entity',
    num_users: 4
  },
  {
    header: 'System Admin',
    desc: 'Responsible for the administrative supervision of system operations within the government entity',
    num_users: 4
  },
  {
    header: 'System Admin',
    desc: 'Responsible for the administrative supervision of system operations within the government entity',
    num_users: 4
  }
]


function Users() {
  const [isView, setIsView] = useState<'Users' | 'Roles'>('Users');
  const [isAddUserOpen, setisAddUserOpen] = useState(false);
  const [isEditOpen, setIsEditOpen]=useState(false);
  const [isAddRoleOpen, setisAddRoleOpen]=useState(false);
  const [isRoleDetailsOpen, setIsRoleDetailsOpen]=useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const { locale } = useLocale();
  const [isFilterOpen, setisFilterOpen] = useState(false);
  const isRTL = locale === 'ar';
  const { query } = useSearch();
  const totalPages = 10;
  const handleAddUser = (userData: UserFormData) => {
    console.log('New user:', userData)
    // Add your API call here
  }
  const handleAddRole = (userData: RoleFormData) => {
    console.log('New Role:', userData)
    // Add your API call here
  }

  const [appliedFilters, setAppliedFilters] = useState<UserFilters>(EMPTY_FILTERS);

const roleOptions = useMemo(
  () => Array.from(new Set(user_contents.map(u => u.Role))),
  [],
);
const departmentOptions = useMemo(
  () => Array.from(new Set(user_contents.map(u => u.Department))),
  [],
);
const statusOptions: UserContent['Status'][] = ['Active', 'Deleted', 'Deactivated', 'Invited'];

const filteredUsers = useMemo(() => {
  const q = query.trim().toLowerCase();
  return user_contents.filter((u) => {
    if (appliedFilters.role       && u.Role       !== appliedFilters.role)       return false;
    if (appliedFilters.department && u.Department !== appliedFilters.department) return false;
    if (appliedFilters.status     && u.Status     !== appliedFilters.status)     return false;
    if (appliedFilters.lastLoginAfter) {
      if (!u.LastLogin) return false;
      if (u.LastLogin < appliedFilters.lastLoginAfter) return false;
    }
    if (q) {
      const haystack = `${u.FullName} ${u.Email} ${u.Role} ${u.Department}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}, [appliedFilters, query]);

const filteredRoles = useMemo(() => {
  const q = query.trim().toLowerCase();
  if (!q) return user_roles;
  return user_roles.filter(
    (r) =>
      r.header.toLowerCase().includes(q) ||
      r.desc.toLowerCase().includes(q),
  );
}, [query]);

const activeFilterCount = Object.values(appliedFilters).filter(Boolean).length;

  return (
    <div className='text-[16px]'>
      <div className='flex max-md:flex-col-reverse md:justify-between px-5 border-y border-[rgba(194,194,194)]'>
        <div className='flex justify-start md:justify-between gap-x-5'>
          <h3 onClick={()=>{setIsView('Users')}} className={`${isView==='Users'? 'text-[rgba(0,207,138,1)] outline-0 border-b-4 border-[rgba(0,207,138,1)]':'hover:outline-0 hover:border-b-4 hover:text-[rgba(0,207,138,1)] hover:border-[rgba(0,207,138,1)]'} 
            flex gap-x-3 select-none transition-all duration-300 rounded-[2px] mt-5`}>
              <UsersRound/><FormattedMessage id='users.All_Users'/>
          </h3>
          <h3 onClick={()=>{setIsView('Roles')}} className={`${isView==='Roles'? 'text-[rgba(0,207,138,1)] outline-0 border-b-4 border-[rgba(0,207,138,1)]':'hover:outline-0 hover:border-b-4 hover:text-[rgba(0,207,138,1)] hover:border-[rgba(0,207,138,1)]'} 
            flex gap-x-3 select-none transition-all duration-100 rounded-[2px] mt-5`}>
              <Orbit/><FormattedMessage id='users.Roles'/>
          </h3>
        </div>
        <div className='flex justify-center items-center gap-2'>
          <Button onClick={() => setisFilterOpen(true)} className=''>
            Filter{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
          </Button>
          
          <Button onClick={() =>{isView==='Users'? setisAddUserOpen(true):setisAddRoleOpen(true)}} className={'flex max-w-50 hover:bg-[#118760] text-[16px] my-5 justify-between text-white gap-5 bg-[rgba(0,207,138)]'}>
            <Plus/>
            <span>{ isView==='Users'?<FormattedMessage id='users.AddUser'/>:<FormattedMessage id='users.AddRole'/>}</span>
          </Button>
          
        </div>
      </div>
      
      <div className={isView==='Users'?'w-full p-4 md:p-10 overflow-x-auto':'hidden'}>
        <Table>
          <TableHeader className='bg-[rgba(222,255,236,1)] hover:bg-[rgba(222,255,236,1)] border-0 rounded-2xl'>
            <TableRow className='hover:bg-[rgba(222,255,236,1)]'>
              <TableHead className="text-center"><FormattedMessage id="users.Name"/></TableHead>
              <TableHead className="text-center"><FormattedMessage id="users.Email"/></TableHead>
              <TableHead className="text-center"><FormattedMessage id="users.Role"/></TableHead>
              <TableHead className="text-center"><FormattedMessage id="users.Department"/></TableHead>
              <TableHead className="text-center">Last Login</TableHead>
              <TableHead className="text-center"><FormattedMessage id="users.Status"/></TableHead>
              <TableHead className="text-center"><FormattedMessage id="users.Actions"/></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredUsers.map((invoice, index)=> (

              <TableRow key={index} className='text-center'>
                <TableCell>{invoice.FullName}</TableCell>
                <TableCell>{invoice.Email}</TableCell>
                <TableCell>{invoice.Role}</TableCell>
                <TableCell>{invoice.Department}</TableCell>
                <TableCell>{invoice.LastLogin}</TableCell>
                <TableCell>
                  <Badge className={invoice.Status==='Active' ? 'bg-[rgba(189,255,213)] font-medium text-[rgba(1,194,73)]':'hidden'}>{invoice.Status}</Badge>
                  <Badge className={invoice.Status==='Deleted' ?'bg-[rgb(255,232,233)] font-medium text-[rgba(231,0,11)]':'hidden'}>{invoice.Status}</Badge>
                  <Badge className={invoice.Status==='Deactivated' ?'bg-[rgba(227,227,227)] font-medium text-[rgba(88,88,88)]':'hidden'}>{invoice.Status}</Badge>
                  <Badge className={invoice.Status==='Invited' ?'bg-[rgba(216,231,255)] font-medium text-[rgba(43,127,255)]':'hidden'}>{invoice.Status}</Badge>
                </TableCell>
                <TableCell className='flex gap-x-2 justify-center'>
                  <a href='/users/userDetails'><Eye className='w-10 h-5'/></a>
                  <Edit onClick={() => setIsEditOpen(true)} className='w-5 h-5'/>
                  <Trash2 className='w-5 h-5 text-[rgba(231,0,11)]'/>
                </TableCell>
              </TableRow>
          ))}
          </TableBody>
          <TableFooter>
            <TableRow className='w-full'>
              {/* pagination */}
              
               <TableCell colSpan={7} className=" bg-emerald-50">
                
                <Pagination>
                  <PaginationContent className='flex items-center justify-end translate-x-40 lg:translate-x-70'>
                    <span className="text-sm font-medium"><FormattedMessage id='users.Page'/>:</span>
                    <PaginationItem>
                      <PaginationPrevious 
                        href="#"
                        onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                        className={currentPage === 1 ? 'pointer-events-none opacity-50' : ''}
                      />
                    </PaginationItem>

                    {[...Array(totalPages)].map((_, i) => {
                      const pageNumber = i + 1;
                      
                      // Show first page, last page, current page, and pages around current
                      if (
                        pageNumber === 1 ||
                        pageNumber === totalPages ||
                        (pageNumber >= currentPage - 1 && pageNumber <= currentPage + 1)
                      ) {
                        return (
                          <PaginationItem key={pageNumber}>
                            <PaginationLink
                              href="#"
                              onClick={() => setCurrentPage(pageNumber)}
                              isActive={currentPage === pageNumber}
                              className={
                                currentPage === pageNumber
                                  ? 'bg-emerald-500 text-white hover:bg-emerald-600'
                                  : ''
                              }
                            >
                              {pageNumber}
                            </PaginationLink>
                          </PaginationItem>
                        );
                      } else if (
                        pageNumber === currentPage - 2 ||
                        pageNumber === currentPage + 2
                      ) {
                        return (
                          <PaginationItem key={pageNumber}>
                            <PaginationEllipsis />
                          </PaginationItem>
                        );
                      }
                      return null;
                    })}

                    <PaginationItem>
                      <PaginationNext
                        href="#"
                        onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                        className={currentPage === totalPages ? 'pointer-events-none opacity-50' : ''}
                      />
                    </PaginationItem>
                  </PaginationContent>
                </Pagination>
              </TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </div>
      
      <div className={isView==='Roles'?'w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 p-5 md:p-10 overflow-x-auto':'hidden'}>
        
        { filteredRoles.map((roles, i)=>(

          <div key={i} className='p-3 flex flex-col gap-y-5 rounded-xl' style={{ boxShadow: '0.65px 0.65px 5.17px 0px rgba(0, 0, 0, 0.06)' }}>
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
              <span><FormattedMessage id='users.Users'/></span>
            </div>
            <div onClick={()=>setIsRoleDetailsOpen(true)} className='text-[rgba(0,207,138,1)] flex gap-x-2'>
              <Eye className=''/>
              <h4 className='underline select-none'><FormattedMessage id='users.ViewDetails'/></h4>
            </div>
          </div>
        ))}
        
      </div>
      <AddUserModal open={isAddUserOpen} onClose={() => setisAddUserOpen(false)} onSubmit={handleAddUser}/>
      <EditUserModal open={isEditOpen} onClose={()=>setIsEditOpen(false)} onSubmit={handleAddUser}/>
      <AddRoleModal open={isAddRoleOpen} onClose={()=>setisAddRoleOpen(false)} onSubmit={handleAddRole}/>
      <RoleDetailsModal open={isRoleDetailsOpen} onClose={()=>setIsRoleDetailsOpen(false)} onAddNewRole={()=>setisAddRoleOpen(true)}/>
      <FilterUsers
        open={isFilterOpen}
        onClose={() => setisFilterOpen(false)}
        currentFilters={appliedFilters}
        onApply={setAppliedFilters}
        onClear={() => setAppliedFilters(EMPTY_FILTERS)}
        roles={roleOptions}
        departments={departmentOptions}
        statuses={statusOptions}
      />
    </div>
  )
}

export default Users

