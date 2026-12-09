import React, { useEffect, useState } from 'react';
import { ShieldCheck, Users } from 'lucide-react';
import { adminApi, extractErrorMessage } from '../services/api';
import type { AdminOverview, User, UserRole } from '../types';

export const AdminPage: React.FC = () => {
  const [overview, setOverview] = useState<AdminOverview | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadAdminData = async () => {
    setLoading(true);
    setError('');
    try {
      const [ovRes, usersRes] = await Promise.all([adminApi.overview(), adminApi.users()]);
      setOverview(ovRes.data.data.overview);
      setUsers(usersRes.data.data.users);
    } catch (err) {
      setError(extractErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadAdminData();
  }, []);

  const handleRoleChange = async (userId: string, role: UserRole) => {
    try {
      await adminApi.updateUser(userId, { role });
      await loadAdminData();
    } catch (err) {
      setError(extractErrorMessage(err));
    }
  };

  const handleToggleActive = async (userItem: User) => {
    try {
      await adminApi.updateUser(userItem.id, { isActive: !userItem.isActive });
      await loadAdminData();
    } catch (err) {
      setError(extractErrorMessage(err));
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-400">
          <ShieldCheck className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white">Admin Governance Dashboard</h1>
          <p className="text-sm text-slate-400">Role-based access control and platform telemetry.</p>
        </div>
      </div>

      {error && (
        <div className="mt-4 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-sm text-rose-300">
          {error}
        </div>
      )}

      {overview && (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
            <p className="text-xs font-medium uppercase text-slate-400">Total Users</p>
            <p className="mt-2 text-2xl font-bold text-white">{overview.totalUsers}</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
            <p className="text-xs font-medium uppercase text-slate-400">Active Accounts</p>
            <p className="mt-2 text-2xl font-bold text-emerald-400">{overview.activeUsers}</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
            <p className="text-xs font-medium uppercase text-slate-400">Total Modules</p>
            <p className="mt-2 text-2xl font-bold text-white">{overview.totalCourses}</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
            <p className="text-xs font-medium uppercase text-slate-400">Completed Modules</p>
            <p className="mt-2 text-2xl font-bold text-cyan-400">{overview.completedCourses}</p>
          </div>
        </div>
      )}

      <div className="mt-8 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60">
        <div className="flex items-center gap-2 border-b border-slate-800 px-6 py-4">
          <Users className="h-4 w-4 text-indigo-400" />
          <h2 className="text-base font-semibold text-white">User Directory & RBAC</h2>
        </div>

        {loading ? (
          <div className="p-6 text-sm text-slate-400">Loading users...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-800 bg-slate-950/60 text-xs uppercase text-slate-400">
                <tr>
                  <th className="px-6 py-3">User</th>
                  <th className="px-6 py-3">Role</th>
                  <th className="px-6 py-3">Status</th>
                  <th className="px-6 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {users.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-800/30">
                    <td className="px-6 py-4">
                      <p className="font-medium text-white">{u.name}</p>
                      <p className="text-xs text-slate-400">{u.email}</p>
                    </td>
                    <td className="px-6 py-4">
                      <select
                        value={u.role}
                        onChange={(e) => handleRoleChange(u.id, e.target.value as UserRole)}
                        className="rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1 text-xs font-medium text-slate-200"
                      >
                        <option value="user">user</option>
                        <option value="instructor">instructor</option>
                        <option value="admin">admin</option>
                      </select>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          u.isActive
                            ? 'bg-emerald-500/15 text-emerald-300'
                            : 'bg-rose-500/15 text-rose-300'
                        }`}
                      >
                        {u.isActive ? 'Active' : 'Suspended'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => handleToggleActive(u)}
                        className="rounded-lg border border-slate-700 px-3 py-1 text-xs font-medium text-slate-300 hover:border-indigo-500 hover:text-white"
                      >
                        {u.isActive ? 'Suspend' : 'Activate'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
