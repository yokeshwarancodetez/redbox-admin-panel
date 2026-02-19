'use client'

import { useState, useEffect } from 'react'
import { AdminLayout } from '@/components/admin/admin-layout'
import { DataTable } from '@/components/admin/data-table'
import { Plus, Search } from 'lucide-react'
import { MenuFormModal } from '@/components/admin/menu-form-modal'

export default function MenuPage() {
  const [menuItems, setMenuItems] = useState<any[]>([])
  const [filteredItems, setFilteredItems] = useState<any[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [showModal, setShowModal] = useState(false)
  const [editingItem, setEditingItem] = useState<any>(null)

  // Load initial data
  useEffect(() => {
    const mockItems = [
      {
        id: 1,
        name: 'Paneer Tikka',
        category: 'Appetizers',
        branch: 'Downtown Branch',
        price: 280,
        type: 'Veg',
        availability: 'Available',
        image: 'https://images.unsplash.com/photo-1587080391619-55b73b0f69bb?w=200&h=200&fit=crop&q=80',
      },
      {
        id: 2,
        name: 'Chicken Biryani',
        category: 'Main Course',
        branch: 'Downtown Branch',
        price: 320,
        type: 'Non-Veg',
        availability: 'Available',
        image: 'https://images.unsplash.com/photo-1585521922317-68873f34fbf5?w=200&h=200&fit=crop&q=80',
      },
      {
        id: 3,
        name: 'Vegetable Fried Rice',
        category: 'Rice',
        branch: 'Westside Branch',
        price: 180,
        type: 'Veg',
        availability: 'Available',
        image: 'https://images.unsplash.com/photo-1571407970349-bc1dc8935e6e?w=200&h=200&fit=crop&q=80',
      },
      {
        id: 4,
        name: 'Butter Chicken',
        category: 'Main Course',
        branch: 'Downtown Branch',
        price: 350,
        type: 'Non-Veg',
        availability: 'Out of Stock',
        image: 'https://images.unsplash.com/photo-1565937539825-682bc35bfa10?w=200&h=200&fit=crop&q=80',
      },
    ]
    setMenuItems(mockItems)
    setFilteredItems(mockItems)
  }, [])

  useEffect(() => {
    let filtered = menuItems.filter((item) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    if (categoryFilter !== 'All') {
      filtered = filtered.filter((item) => item.category === categoryFilter)
    }
    setFilteredItems(filtered)
  }, [searchTerm, categoryFilter, menuItems])

  const categories = ['All', ...new Set(menuItems.map((item) => item.category))]

  const handleAddItem = (formData: any) => {
    if (editingItem) {
      setMenuItems(menuItems.map((i) => (i.id === editingItem.id ? { ...i, ...formData } : i)))
      setEditingItem(null)
    } else {
      const newItem = {
        id: Math.max(...menuItems.map((i) => i.id), 0) + 1,
        ...formData,
      }
      setMenuItems([...menuItems, newItem])
    }
    setShowModal(false)
  }

  const handleEdit = (item: any) => {
    setEditingItem(item)
    setShowModal(true)
  }

  const handleDelete = (item: any) => {
    if (confirm(`Are you sure you want to delete ${item.name}?`)) {
      setMenuItems(menuItems.filter((i) => i.id !== item.id))
    }
  }

  const columns = [
    {
      header: 'Image',
      accessor: 'image',
      width: '120px',
      render: (value: string, row: any) => (
        <div className="flex items-center justify-center">
          {row.image ? (
            <img
              src={row.image}
              alt={row.name}
              className="w-16 h-16 rounded-lg object-cover flex-shrink-0 shadow-sm hover:shadow-md transition-shadow"
              loading="lazy"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2264%22 height=%2264%22%3E%3Crect fill=%22%23f0f0f0%22 width=%2264%22 height=%2264%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dy=%22.3em%22 font-family=%22Arial%22 font-size=%2214%22 fill=%22%23999%22%3ENo Image%3C/text%3E%3C/svg%3E'
              }}
            />
          ) : (
            <div className="w-16 h-16 rounded-lg bg-gray-200 flex items-center justify-center text-xs text-gray-500 font-semibold">No Img</div>
          )}
        </div>
      ),
    },
    {
      header: 'Item Name',
      accessor: 'name',
      width: '180px',
      render: (value: string) => (
        <div className="flex items-center justify-center">
          <span className="truncate font-medium text-gray-900 text-center px-2">{value}</span>
        </div>
      ),
    },
    { 
      header: 'Category', 
      accessor: 'category', 
      width: '130px',
      render: (value: string) => (
        <div className="flex items-center justify-center">
          <span className="text-gray-900 text-sm font-medium text-center">{value}</span>
        </div>
      ),
    },
    { 
      header: 'Branch', 
      accessor: 'branch', 
      width: '140px',
      render: (value: string) => (
        <div className="flex items-center justify-center">
          <span className="text-gray-900 text-sm text-center">{value}</span>
        </div>
      ),
    },
    { 
      header: 'Price', 
      accessor: 'price', 
      width: '90px', 
      render: (value: number) => <div className="text-center text-gray-900 font-semibold">₹{value}</div> 
    },
    {
      header: 'Type',
      accessor: 'type',
      width: '100px',
      render: (value: string) => (
        <div className="flex items-center justify-center">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${
            value === 'Veg'
              ? 'bg-green-500/20 text-green-700'
              : 'bg-red-500/20 text-red-700'
          }`}>
            {value}
          </span>
        </div>
      ),
    },
    {
      header: 'Status',
      accessor: 'availability',
      width: '120px',
      render: (value: string) => (
        <div className="flex items-center justify-center">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${
            value === 'Available'
              ? 'bg-green-500/20 text-green-700'
              : 'bg-red-500/20 text-red-700'
          }`}>
            {value}
          </span>
        </div>
      ),
    },
  ]

  return (
    <AdminLayout>
      <div className="space-y-4 md:space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-red-600 to-red-500 rounded-lg p-4 md:p-6 shadow-lg flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-white">
          <div>
            <h1 className="text-2xl md:text-4xl font-bold whitespace-nowrap">Menu Management</h1>
            <p className="text-xs md:text-base text-red-100 mt-1">Manage menu items, categories, and availability</p>
          </div>
          <button
            onClick={() => {
              setEditingItem(null)
              setShowModal(true)
            }}
            className="flex items-center gap-2 px-4 md:px-6 py-2 md:py-3 bg-white text-red-600 rounded-lg font-bold hover:bg-red-50 transition-all shadow-md whitespace-nowrap"
          >
            <Plus size={18} className="md:block hidden" />
            <Plus size={16} className="md:hidden" />
            <span className="text-sm md:text-base">Add Item</span>
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 flex items-center gap-2 bg-card border border-border rounded-lg px-4 py-3">
            <Search size={20} className="text-muted-foreground" />
            <input
              type="text"
              placeholder="Search menu items..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 bg-transparent outline-none text-foreground placeholder-muted-foreground"
            />
          </div>
          <div className="flex items-center gap-2 bg-card border border-border rounded-lg px-4 py-3">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="bg-transparent outline-none text-foreground cursor-pointer"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat} className="bg-secondary text-foreground">
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Data Table */}
        <DataTable
          columns={columns}
          data={filteredItems}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <StatBox label="Total Items" value={menuItems.length.toString()} />
          <StatBox
            label="Veg Items"
            value={menuItems.filter((i) => i.type === 'Veg').length.toString()}
          />
          <StatBox
            label="Non-Veg Items"
            value={menuItems.filter((i) => i.type === 'Non-Veg').length.toString()}
          />
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <MenuFormModal
          item={editingItem}
          onSubmit={handleAddItem}
          onClose={() => {
            setShowModal(false)
            setEditingItem(null)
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
