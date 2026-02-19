'use client'

import { useState, useEffect } from 'react'
import { AdminLayout } from '@/components/admin/admin-layout'
import { DataTable } from '@/components/admin/data-table'
import { Pagination } from '@/components/admin/pagination'
import { Plus, Search } from 'lucide-react'
import { BranchFormModal } from '@/components/admin/branch-form-modal'

export default function BranchesPage() {
  const [branches, setBranches] = useState<any[]>([])
  const [filteredBranches, setFilteredBranches] = useState<any[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [editingBranch, setEditingBranch] = useState<any>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 5

  // Load initial data
  useEffect(() => {
    const mockBranches = [
      {
        id: 1,
        name: 'Downtown Branch',
        address: '123 Main Street, City Center',
        phone: '+91-9876543210',
        email: 'downtown@redbox.com',
        city: 'Mumbai',
        hours: '10:00 AM - 11:00 PM',
        swiggy: 'https://swiggy.com/downtown',
        zomato: 'https://zomato.com/downtown',
        dunzo: 'https://dunzo.com/downtown',
        status: 'Active',
      },
      {
        id: 2,
        name: 'Westside Branch',
        address: '456 West Avenue, Suburbs',
        phone: '+91-9876543211',
        email: 'westside@redbox.com',
        city: 'Mumbai',
        hours: '11:00 AM - 10:00 PM',
        swiggy: 'https://swiggy.com/westside',
        zomato: 'https://zomato.com/westside',
        dunzo: 'https://dunzo.com/westside',
        status: 'Active',
      },
      {
        id: 3,
        name: 'Eastend Branch',
        address: '789 East Road, Industrial Area',
        phone: '+91-9876543212',
        email: 'eastend@redbox.com',
        city: 'Bangalore',
        hours: '9:00 AM - 12:00 AM',
        swiggy: 'https://swiggy.com/eastend',
        zomato: 'https://zomato.com/eastend',
        dunzo: 'https://dunzo.com/eastend',
        status: 'Active',
      },
    ]
    setBranches(mockBranches)
    setFilteredBranches(mockBranches)
  }, [])

  useEffect(() => {
    const filtered = branches.filter(
      (branch) =>
        branch.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        branch.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
        branch.address.toLowerCase().includes(searchTerm.toLowerCase())
    )
    setFilteredBranches(filtered)
  }, [searchTerm, branches])

  const handleAddBranch = (formData: any) => {
    if (editingBranch) {
      setBranches(branches.map((b) => (b.id === editingBranch.id ? { ...b, ...formData } : b)))
      setEditingBranch(null)
    } else {
      const newBranch = {
        id: Math.max(...branches.map((b) => b.id), 0) + 1,
        ...formData,
        status: 'Active',
      }
      setBranches([...branches, newBranch])
    }
    setShowModal(false)
  }

  const handleEdit = (branch: any) => {
    setEditingBranch(branch)
    setShowModal(true)
  }

  const handleDelete = (branch: any) => {
    if (confirm(`Are you sure you want to delete ${branch.name}?`)) {
      setBranches(branches.filter((b) => b.id !== branch.id))
    }
  }

  const columns = [
    { header: 'Branch Name', accessor: 'name', width: '180px' },
    { header: 'City', accessor: 'city', width: '120px' },
    { header: 'Phone', accessor: 'phone', width: '140px' },
    { header: 'Email', accessor: 'email', width: '200px' },
    { header: 'Status', accessor: 'status', width: '100px', render: (value: string) => (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${
        value === 'Active' ? 'bg-green-500/20 text-green-500' : 'bg-yellow-500/20 text-yellow-500'
      }`}>
        {value}
      </span>
    ) },
  ]

  return (
    <AdminLayout>
      <div className="space-y-4 md:space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-red-600 to-red-500 rounded-lg p-4 md:p-6 shadow-lg flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-white">
          <div>
            <h1 className="text-2xl md:text-4xl font-bold whitespace-nowrap">Branch Management</h1>
            <p className="text-xs md:text-base text-red-100 mt-1">Manage all restaurant branches</p>
          </div>
          <button
            onClick={() => {
              setEditingBranch(null)
              setShowModal(true)
            }}
            className="flex items-center gap-2 px-4 md:px-6 py-2 md:py-3 bg-white text-red-600 rounded-lg font-bold hover:bg-red-50 transition-all shadow-md whitespace-nowrap"
          >
            <Plus size={18} className="md:block hidden" />
            <Plus size={16} className="md:hidden" />
            <span className="text-sm md:text-base">Add Branch</span>
          </button>
        </div>

        {/* Search Bar */}
        <div className="flex items-center gap-2 bg-white border-2 border-red-200 rounded-lg px-4 py-3 hover:border-red-400 transition-colors">
          <Search size={18} className="text-red-600 flex-shrink-0" />
          <input
            type="text"
            placeholder="Search by branch name, city, or address..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 bg-transparent outline-none text-foreground placeholder-muted-foreground"
          />
        </div>

        {/* Data Table */}
        <div className="border-2 border-red-200 rounded-lg overflow-hidden">
          <DataTable
            columns={columns}
            data={filteredBranches.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
          <Pagination
            currentPage={currentPage}
            totalPages={Math.ceil(filteredBranches.length / itemsPerPage)}
            onPageChange={setCurrentPage}
            totalItems={filteredBranches.length}
            itemsPerPage={itemsPerPage}
          />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <StatBox label="Total Branches" value={branches.length.toString()} />
          <StatBox label="Active Branches" value={branches.filter((b) => b.status === 'Active').length.toString()} />
          <StatBox label="Cities Covered" value={new Set(branches.map((b) => b.city)).size.toString()} />
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <BranchFormModal
          branch={editingBranch}
          onSubmit={handleAddBranch}
          onClose={() => {
            setShowModal(false)
            setEditingBranch(null)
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
      <p className="text-3xl font-bold text-foreground">{value}</p>
    </div>
  )
}
