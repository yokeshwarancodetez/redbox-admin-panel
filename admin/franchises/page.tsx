'use client'

import { useState, useEffect } from 'react'
import { AdminLayout } from '@/components/admin/admin-layout'
import { DataTable } from '@/components/admin/data-table'
import { Plus, Search } from 'lucide-react'
import { FranchiseFormModal } from '@/components/admin/franchise-form-modal'

export default function FranchisesPage() {
  const [franchises, setFranchises] = useState<any[]>([])
  const [filteredFranchises, setFilteredFranchises] = useState<any[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [showModal, setShowModal] = useState(false)
  const [editingFranchise, setEditingFranchise] = useState<any>(null)

  // Load initial data
  useEffect(() => {
    const mockFranchises = [
      {
        id: 1,
        name: 'Raj Patel',
        location: 'Pune',
        email: 'raj@example.com',
        phone: '+91-9876543210',
        investmentCapacity: '50L-1Cr',
        status: 'Enquiry',
        appliedDate: '2024-01-15',
        notes: 'Interested in opening 2 branches',
      },
      {
        id: 2,
        name: 'Priya Singh',
        location: 'Delhi',
        email: 'priya@example.com',
        phone: '+91-9876543211',
        investmentCapacity: '1Cr-2Cr',
        status: 'Approved',
        appliedDate: '2023-12-10',
        notes: 'Already has business experience',
      },
      {
        id: 3,
        name: 'Amit Kumar',
        location: 'Bangalore',
        email: 'amit@example.com',
        phone: '+91-9876543212',
        investmentCapacity: '25L-50L',
        status: 'Active',
        appliedDate: '2023-11-20',
        notes: 'Operating successfully for 2 months',
      },
      {
        id: 4,
        name: 'Neha Gupta',
        location: 'Hyderabad',
        email: 'neha@example.com',
        phone: '+91-9876543213',
        investmentCapacity: '50L-1Cr',
        status: 'Inactive',
        appliedDate: '2023-10-05',
        notes: 'On hold due to personal reasons',
      },
    ]
    setFranchises(mockFranchises)
    setFilteredFranchises(mockFranchises)
  }, [])

  useEffect(() => {
    let filtered = franchises.filter(
      (franchise) =>
        franchise.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        franchise.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        franchise.location.toLowerCase().includes(searchTerm.toLowerCase())
    )
    if (statusFilter !== 'All') {
      filtered = filtered.filter((franchise) => franchise.status === statusFilter)
    }
    setFilteredFranchises(filtered)
  }, [searchTerm, statusFilter, franchises])

  const handleAddFranchise = (formData: any) => {
    if (editingFranchise) {
      setFranchises(franchises.map((f) => (f.id === editingFranchise.id ? { ...f, ...formData } : f)))
      setEditingFranchise(null)
    } else {
      const newFranchise = {
        id: Math.max(...franchises.map((f) => f.id), 0) + 1,
        ...formData,
        appliedDate: new Date().toISOString().split('T')[0],
      }
      setFranchises([...franchises, newFranchise])
    }
    setShowModal(false)
  }

  const handleEdit = (franchise: any) => {
    setEditingFranchise(franchise)
    setShowModal(true)
  }

  const handleDelete = (franchise: any) => {
    if (confirm(`Are you sure you want to delete ${franchise.name}'s franchise record?`)) {
      setFranchises(franchises.filter((f) => f.id !== franchise.id))
    }
  }

  const statusColors: any = {
    'Enquiry': 'bg-blue-500/20 text-blue-500',
    'Approved': 'bg-yellow-500/20 text-yellow-500',
    'Active': 'bg-green-500/20 text-green-500',
    'Inactive': 'bg-red-500/20 text-red-500',
  }

  const columns = [
    { header: 'Name', accessor: 'name', width: '180px', render: (value: string) => <span className="font-semibold text-black">{value}</span> },
    { header: 'Location', accessor: 'location', width: '140px', render: (value: string) => <span className="text-gray-700">{value}</span> },
    { header: 'Email', accessor: 'email', width: '220px', render: (value: string) => <span className="text-gray-700">{value}</span> },
    { header: 'Phone', accessor: 'phone', width: '150px', render: (value: string) => <span className="text-gray-700">{value}</span> },
    { header: 'Investment', accessor: 'investmentCapacity', width: '150px', render: (value: string) => <span className="font-medium text-gray-800">{value}</span> },
    {
      header: 'Status',
      accessor: 'status',
      width: '130px',
      render: (value: string) => (
        <span className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap inline-block ${statusColors[value]}`}>
          {value}
        </span>
      ),
    },
  ]

  const statuses = ['All', 'Enquiry', 'Approved', 'Active', 'Inactive']

  return (
    <AdminLayout>
      <div className="space-y-4 md:space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-red-600 to-red-500 rounded-lg p-4 md:p-6 shadow-lg flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-white">
          <div>
            <h1 className="text-2xl md:text-4xl font-bold whitespace-nowrap">Franchise Management</h1>
            <p className="text-xs md:text-base text-red-100 mt-1">Manage franchise enquiries and records</p>
          </div>
          <button
            onClick={() => {
              setEditingFranchise(null)
              setShowModal(true)
            }}
            className="flex items-center gap-2 px-4 md:px-6 py-2 md:py-3 bg-white text-red-600 rounded-lg font-bold hover:bg-red-50 transition-all shadow-md whitespace-nowrap"
          >
            <Plus size={18} className="md:block hidden" />
            <Plus size={16} className="md:hidden" />
            <span className="text-sm md:text-base">Add Franchise</span>
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-3 md:gap-4">
          <div className="flex-1 flex items-center gap-2 bg-white border-2 border-red-200 rounded-lg px-4 py-3 hover:border-red-400 transition-colors">
            <Search size={18} className="text-red-600 flex-shrink-0" />
            <input
              type="text"
              placeholder="Search by name, email, or location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 bg-transparent outline-none text-foreground placeholder-muted-foreground"
            />
          </div>
          <div className="flex items-center gap-2 bg-card border border-border rounded-lg px-4 py-3">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-transparent outline-none text-foreground cursor-pointer"
            >
              {statuses.map((status) => (
                <option key={status} value={status} className="bg-secondary text-foreground">
                  {status}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Data Table */}
        <DataTable
          columns={columns}
          data={filteredFranchises}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatBox label="Total Franchises" value={franchises.length.toString()} />
          <StatBox
            label="Enquiries"
            value={franchises.filter((f) => f.status === 'Enquiry').length.toString()}
          />
          <StatBox
            label="Approved"
            value={franchises.filter((f) => f.status === 'Approved').length.toString()}
          />
          <StatBox
            label="Active"
            value={franchises.filter((f) => f.status === 'Active').length.toString()}
          />
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <FranchiseFormModal
          franchise={editingFranchise}
          onSubmit={handleAddFranchise}
          onClose={() => {
            setShowModal(false)
            setEditingFranchise(null)
          }}
        />
      )}
    </AdminLayout>
  )
}

function StatBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-card border border-border rounded-lg p-4">
      <p className="text-muted-foreground text-sm mb-2">{label}</p>
      <p className="text-2xl font-bold text-foreground">{value}</p>
    </div>
  )
}
