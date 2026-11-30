'use client';

import React, { useState, useEffect } from 'react';
import { adminApi } from '../../../lib/api';
import { User } from '../../../types';
import DataTable from '../../../components/admin/DataTable';
import DeleteConfirmModal from '../../../components/admin/DeleteConfirmModal';
import Modal from '../../../components/ui/Modal';
import Button from '../../../components/ui/Button';
import Badge from '../../../components/ui/Badge';
import toast from 'react-hot-toast';

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [roleForm, setRoleForm] = useState<'USER' | 'ADMIN'>('USER');
  const [actionLoading, setActionLoading] = useState(false);

  const fetchUsers = async () => {
    try {
      setIsLoading(true);
      const res = await adminApi.getUsers();
      setUsers(res.data.data || []);
    } catch {
      toast.error('Gagal memuat pengguna.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleEdit = (user: User) => {
    setSelectedUser(user);
    setRoleForm(user.role);
    setIsEditOpen(true);
  };

  const handleDeletePrompt = (user: User) => {
    setSelectedUser(user);
    setIsDeleteOpen(true);
  };

  const handleUpdateRole = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUser) return;
    try {
      setActionLoading(true);
      await adminApi.updateUser(selectedUser.id, { role: roleForm });
      toast.success('Peran pengguna berhasil diperbarui!');
      setIsEditOpen(false);
      fetchUsers();
    } catch {
      toast.error('Gagal memperbarui pengguna.');
    } finally {
      setActionLoading(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!selectedUser) return;
    try {
      setActionLoading(true);
      await adminApi.deleteUser(selectedUser.id);
      toast.success('Pengguna berhasil dihapus.');
      setIsDeleteOpen(false);
      fetchUsers();
    } catch {
      toast.error('Gagal menghapus pengguna.');
    } finally {
      setActionLoading(false);
    }
  };

  const columns = [
    {
      key: 'name',
      label: 'Nama Lengkap',
      render: (row: User) => (
        <div>
          <p className="font-extrabold text-gray-900">{row.name}</p>
          <p className="text-xs text-gray-400">{row.email}</p>
        </div>
      ),
    },
    {
      key: 'role',
      label: 'Peran Akun',
      render: (row: User) => (
        <Badge variant={row.role === 'ADMIN' ? 'warning' : 'info'}>
          {row.role === 'ADMIN' ? 'Administrator' : 'Murid (User)'}
        </Badge>
      ),
    },
    {
      key: 'progress',
      label: 'Bab Dimulai',
      render: (row: User) => (
        <span className="font-bold text-gray-700">
          {row._count?.progress || 0} Bab
        </span>
      ),
    },
    {
      key: 'createdAt',
      label: 'Bergabung',
      render: (row: User) => (
        <span className="text-xs text-gray-500 font-medium">
          {row.createdAt ? new Date(row.createdAt).toLocaleDateString('id-ID') : '-'}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <DataTable
        title="Daftar Pengguna & Murid"
        data={users}
        columns={columns}
        searchKeys={['name', 'email', 'role']}
        onEdit={handleEdit}
        onDelete={handleDeletePrompt}
        isLoading={isLoading}
      />

      {/* Edit Role Modal */}
      <Modal
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        title={`Ubah Peran: ${selectedUser?.name}`}
        maxWidth="sm"
      >
        <form onSubmit={handleUpdateRole} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase text-gray-600 mb-1">
              Pilih Peran
            </label>
            <select
              value={roleForm}
              onChange={(e) => setRoleForm(e.target.value as 'USER' | 'ADMIN')}
              className="w-full px-4 py-2.5 rounded-2xl border-2 border-gray-200 text-sm font-semibold outline-none focus:border-emerald-500 bg-white"
            >
              <option value="USER">Murid (USER)</option>
              <option value="ADMIN">Administrator (ADMIN)</option>
            </select>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
            <Button
              variant="outline"
              size="sm"
              type="button"
              onClick={() => setIsEditOpen(false)}
              disabled={actionLoading}
            >
              Batal
            </Button>
            <Button variant="primary" size="sm" type="submit" disabled={actionLoading}>
              {actionLoading ? 'Menyimpan...' : 'Simpan Perubahan'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Modal */}
      <DeleteConfirmModal
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Hapus Akun Pengguna"
        message={`Apakah Anda yakin ingin menghapus akun "${selectedUser?.name}" (${selectedUser?.email})? Seluruh progres dan riwayat belajar pengguna akan ikut terhapus.`}
        isLoading={actionLoading}
      />
    </div>
  );
}
