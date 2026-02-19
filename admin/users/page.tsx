'use client'

import { useState, useEffect } from 'react'
import { AdminLayout } from '@/components/admin/admin-layout'
import { DataTable } from '@/components/admin/data-table'
import { Pagination } from '@/components/admin/pagination'
import { Plus, Search } from 'lucide-react'
import { UserFormModal } from '@/components/admin/user-form-modal'

export default function UsersPage() {
  const [users, setUsers] = useState<any[]>([])
  const [filteredUsers, setFilteredUsers] = useState<any[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [roleFilter, setRoleFilter] = useState('All')
  const [showModal, setShowModal] = useState(false)
  const [editingUser, setEditingUser] = useState<any>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 5

  // Load initial data
  useEffect(() => {
    const mockUsers = [
      {
        id: 1,
        name: 'Admin User',
        email: 'admin@redbox.com',
        phone: '+91-9876543210',
        role: 'Administrator',
        branch: 'All Branches',
        status: 'Active',
        joinDate: '2023-01-15',
      },
      {
        id: 2,
        name: 'Rahul Manager',
        email: 'rahul@redbox.com',
        phone: '+91-9876543211',
        role: 'Branch Manager',
        branch: 'Downtown Branch',
        status: 'Active',
        joinDate: '2023-02-20',
      },
      {
        id: 3,
        name: 'Priya Staff',
        email: 'priya@redbox.com',
        phone: '+91-9876543212',
        role: 'Staff',
        branch: 'Westside Branch',
        status: 'Active',
        joinDate: '2023-03-10',
      },
      {
        id: 4,
        name: 'Vikram Content Editor',
        email: 'vikram@redbox.com',
        phone: '+91-9876543213',
        role: 'Content Manager',
        branch: 'All Branches',
        status: 'Inactive',
        joinDate: '2023-04-05',
      },
    ]
    setUsers(mockUsers)
    setFilteredUsers(mockUsers)
  }, [])

  useEffect(() => {
    let filtered = users.filter(
      (user) =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
    )
    if (roleFilter !== 'All') {
      filtered = filtered.filter((user) => user.role === roleFilter)
    }
    setFilteredUsers(filtered)
  }, [searchTerm, roleFilter, users])

  const handleAddUser = (formData: any) => {
    if (editingUser) {
      setUsers(users.map((u) => (u.id === editingUser.id ? { ...u, ...formData } : u)))
      setEditingUser(null)
    } else {
      const newUser = {
        id: Math.max(...users.map((u) => u.id), 0) + 1,
        ...formData,
        joinDate: new Date().toISOString().split('T')[0],
      }
      setUsers([...users, newUser])
    }
    setShowModal(false)
  }

  const handleEdit = (user: any) => {
    setEditingUser(user)
    setShowModal(true)
  }

  const handleDelete = (user: any) => {
    if (confirm(`Are you sure you want to delete ${user.name}?`)) {
      setUsers(users.filter((u) => u.id !== user.id))
    }
  }

  const roles = ['All', 'Administrator', 'Branch Manager', 'Staff', 'Content Manager']

  const columns = [
    { header: 'Name', accessor: 'name', width: '180px', render: (value: string) => <span className="font-semibold text-black">{value}</span> },
    { header: 'Email', accessor: 'email', width: '220px', render: (value: string) => <span className="text-gray-700">{value}</span> },
    { header: 'Phone', accessor: 'phone', width: '150px', render: (value: string) => <span className="text-gray-700">{value}</span> },
    { header: 'Role', accessor: 'role', width: '160px', render: (value: string) => (
      <span className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap inline-block ${getRoleColor(value)}`}>
        {value}
      </span>
    ) },
    { header: 'Branch', accessor: 'branch', width: '180px', render: (value: string) => <span className="text-gray-700">{value}</span> },
    {
      header: 'Status',
      accessor: 'status',
      width: '130px',
      render: (value: string) => (
        <span className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap inline-block ${
          value === 'Active' ? 'bg-green-500/20 text-green-700' : 'bg-red-500/20 text-red-700'
        }`}>
          {value}
        </span>
      ),
    },
  ]

  return (
    <AdminLayout>
      <div className="space-y-4 md:space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-red-600 to-red-500 rounded-lg p-4 md:p-6 shadow-lg flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-white">
          <div>
            <h1 className="text-2xl md:text-4xl font-bold whitespace-nowrap">User & Role Management</h1>
            <p className="text-xs md:text-base text-red-100 mt-1">Manage staff users and permissions</p>
          </div>
          <button
            onClick={() => {
              setEditingUser(null)
              setShowModal(true)
            }}
            className="flex items-center gap-2 px-4 md:px-6 py-2 md:py-3 bg-white text-red-600 rounded-lg font-bold hover:bg-red-50 transition-all shadow-md whitespace-nowrap"
          >
            <Plus size={18} className="md:block hidden" />
            <Plus size={16} className="md:hidden" />
            <span className="text-sm md:text-base">Add User</span>
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-3 md:gap-4">
          <div className="flex-1 flex items-center gap-2 bg-white border-2 border-red-200 rounded-lg px-4 py-3 hover:border-red-400 transition-colors">
            <Search size={18} className="text-red-600 flex-shrink-0" />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 bg-transparent outline-none text-foreground placeholder-muted-foreground"
            />
          </div>
          <div className="flex items-center gap-2 bg-card border border-border rounded-lg px-4 py-3">
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="bg-transparent outline-none text-foreground cursor-pointer"
            >
              {roles.map((role) => (
                <option key={role} value={role} className="bg-secondary text-foreground">
                  {role}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Data Table */}
        <div className="border-2 border-red-200 rounded-lg overflow-hidden">
          <DataTable
            columns={columns}
            data={filteredUsers.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
          <Pagination
            currentPage={currentPage}
            totalPages={Math.ceil(filteredUsers.length / itemsPerPage)}
            onPageChange={setCurrentPage}
            totalItems={filteredUsers.length}
            itemsPerPage={itemsPerPage}
          />
        </div>

        {/* Role Permissions Info */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="text-lg font-bold text-foreground mb-4">Role Permissions Guide</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <PermissionBox
              role="Administrator"
              permissions={['Full system access', 'Manage all branches', 'Manage users and roles', 'View all reports']}
            />
            <PermissionBox
              role="Branch Manager"
              permissions={['Manage assigned branch', 'View branch reports', 'Manage branch staff', 'Update branch details']}
            />
            <PermissionBox
              role="Content Manager"
              permissions={['Manage website content', 'Update banners and text', 'Manage contact info', 'View analytics']}
            />
            <PermissionBox
              role="Staff"
              permissions={['View branch operations', 'Update menu availability', 'View basic reports', 'Limited to assigned branch']}
            />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <StatBox label="Total Users" value={users.length.toString()} />
          <StatBox label="Active" value={users.filter((u) => u.status === 'Active').length.toString()} />
          <StatBox label="Administrators" value={users.filter((u) => u.role === 'Administrator').length.toString()} />
          <StatBox label="Branch Managers" value={users.filter((u) => u.role === 'Branch Manager').length.toString()} />
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <UserFormModal
          user={editingUser}
          onSubmit={handleAddUser}
          onClose={() => {
            setShowModal(false)
            setEditingUser(null)
          }}
        />
      )}
    </AdminLayout>
  )
}

function getRoleColor(role: string): string {
  const colors: any = {
    Administrator: 'bg-red-500/20 text-red-500',
    'Branch Manager': 'bg-blue-500/20 text-blue-500',
    'Content Manager': 'bg-purple-500/20 text-purple-500',
    Staff: 'bg-green-500/20 text-green-500',
  }
  return colors[role] || 'bg-gray-500/20 text-gray-500'
}

function StatBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-card border border-border rounded-lg p-4">
      <p className="text-muted-foreground text-sm mb-2">{label}</p>
      <p className="text-2xl font-bold text-foreground">{value}</p>
    </div>
  )
}

function PermissionBox({ role, permissions }: any) {
  return (
    <div className="p-4 bg-gradient-to-br from-red-600 to-red-500 rounded-lg border-2 border-red-400 shadow-md">
      <h4 className="font-semibold text-white mb-3">{role}</h4>
      <ul className="space-y-2">
        {permissions.map((perm: string, idx: number) => (
          <li key={idx} className="flex items-start gap-2 text-sm text-white">
            <span className="text-white mt-1">✓</span>
            <span>{perm}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
