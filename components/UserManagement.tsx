import React, { useState, useEffect } from 'react';
import { User } from '../types';
import { Card, CardContent, CardHeader, CardTitle, Button, Badge, Modal, Input, Select } from './ui/UIComponents';

interface UserManagementProps {
  users: User[];
  onAddUser: (user: Omit<User, 'id' | 'lastActive'>) => void;
  onEditUser: (user: User) => void;
  onDeleteUser: (id: string) => void;
  loading: boolean;
}

export const UserManagement: React.FC<UserManagementProps> = ({ users, onAddUser, onEditUser, onDeleteUser, loading }) => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState<string | null>(null);
  
  // Form State
  const [formData, setFormData] = useState({ name: '', email: '', role: 'Viewer', status: 'Active' });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email format';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onAddUser(formData as any);
      setIsAddModalOpen(false);
      setFormData({ name: '', email: '', role: 'Viewer', status: 'Active' });
    }
  };

  const confirmDelete = () => {
    if (userToDelete) {
      onDeleteUser(userToDelete);
      setIsDeleteModalOpen(false);
      setUserToDelete(null);
    }
  };

  return (
    <Card className="w-full">
      <CardHeader className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <CardTitle>Team Members</CardTitle>
          <p className="text-sm text-slate-500 mt-1">Manage your team and their permissions here.</p>
        </div>
        <Button onClick={() => setIsAddModalOpen(true)}>
          <span className="mr-2">+</span> Invite Member
        </Button>
      </CardHeader>
      <CardContent className="p-0 overflow-x-auto">
        {loading ? (
             <div className="p-8 text-center text-slate-500">Loading users...</div>
        ) : (
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 font-semibold text-slate-700">Name</th>
              <th className="px-6 py-4 font-semibold text-slate-700">Role</th>
              <th className="px-6 py-4 font-semibold text-slate-700">Status</th>
              <th className="px-6 py-4 font-semibold text-slate-700">Last Active</th>
              <th className="px-6 py-4 font-semibold text-slate-700 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {users.length === 0 ? (
                 <tr>
                    <td colSpan={5} className="px-6 py-8 text-center text-slate-500">
                        No users found. Invite someone to get started.
                    </td>
                 </tr>
            ) : (
            users.map((user) => (
              <tr key={user.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center">
                    <div className="h-8 w-8 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center font-bold mr-3">
                      {user.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-medium text-slate-900">{user.name}</div>
                      <div className="text-slate-500 text-xs">{user.email}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-slate-600">{user.role}</td>
                <td className="px-6 py-4">
                  <Badge variant={user.status === 'Active' ? 'success' : user.status === 'Inactive' ? 'default' : 'warning'}>
                    {user.status}
                  </Badge>
                </td>
                <td className="px-6 py-4 text-slate-500">{user.lastActive}</td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="sm" onClick={() => {/* Edit Logic Mock */}}>Edit</Button>
                    <Button variant="ghost" size="sm" className="text-red-600 hover:bg-red-50 hover:text-red-700" onClick={() => { setUserToDelete(user.id); setIsDeleteModalOpen(true); }}>Delete</Button>
                  </div>
                </td>
              </tr>
            ))
            )}
          </tbody>
        </table>
        )}
      </CardContent>

      {/* Add User Modal */}
      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Invite New Member">
        <form onSubmit={handleAddSubmit} className="space-y-4">
          <Input 
            label="Full Name" 
            placeholder="e.g. Jane Doe" 
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            error={errors.name}
          />
          <Input 
            label="Email Address" 
            placeholder="jane@company.com" 
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            error={errors.email}
          />
          <div className="grid grid-cols-2 gap-4">
            <Select 
                label="Role" 
                options={[{value: 'Admin', label: 'Admin'}, {value: 'Editor', label: 'Editor'}, {value: 'Viewer', label: 'Viewer'}]}
                value={formData.role}
                onChange={(e) => setFormData({...formData, role: e.target.value})}
            />
             <Select 
                label="Status" 
                options={[{value: 'Active', label: 'Active'}, {value: 'Pending', label: 'Pending'}]}
                value={formData.status}
                onChange={(e) => setFormData({...formData, status: e.target.value})}
            />
          </div>
          <div className="pt-4 flex justify-end gap-3">
            <Button type="button" variant="secondary" onClick={() => setIsAddModalOpen(false)}>Cancel</Button>
            <Button type="submit">Send Invitation</Button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} title="Confirm Deletion">
        <div className="space-y-4">
            <p className="text-slate-600">
                Are you sure you want to delete this user? This action cannot be undone and they will lose access immediately.
            </p>
            <div className="flex justify-end gap-3">
                <Button variant="secondary" onClick={() => setIsDeleteModalOpen(false)}>Cancel</Button>
                <Button variant="danger" onClick={confirmDelete}>Delete User</Button>
            </div>
        </div>
      </Modal>
    </Card>
  );
};