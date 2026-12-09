import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { authApi, extractErrorMessage } from '../services/api';

export const ProfilePage: React.FC = () => {
  const { user, setUser } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [learningGoal, setLearningGoal] = useState(user?.learningGoal || '');
  const [skillsText, setSkillsText] = useState((user?.skills || []).join(', '));
  const [profileMsg, setProfileMsg] = useState('');
  const [profileErr, setProfileErr] = useState('');

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [pwMsg, setPwMsg] = useState('');
  const [pwErr, setPwErr] = useState('');

  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileMsg('');
    setProfileErr('');
    try {
      const res = await authApi.updateProfile({
        name: name.trim(),
        bio: bio.trim(),
        learningGoal: learningGoal.trim(),
        skills: skillsText
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean)
      });
      setUser(res.data.data.user);
      setProfileMsg('Profile saved successfully.');
    } catch (err) {
      setProfileErr(extractErrorMessage(err));
    }
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwMsg('');
    setPwErr('');
    try {
      await authApi.changePassword({ currentPassword, newPassword });
      setCurrentPassword('');
      setNewPassword('');
      setPwMsg('Password updated successfully.');
    } catch (err) {
      setPwErr(extractErrorMessage(err));
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold text-white">Profile Management</h1>
      <p className="mt-1 text-sm text-slate-400">
        Signed in as <span className="text-slate-200">{user?.email}</span> ({user?.role})
      </p>

      <form
        onSubmit={handleProfileSave}
        className="mt-6 space-y-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-6"
      >
        <h2 className="text-base font-semibold text-white">Personal Details</h2>
        {profileMsg && (
          <div className="flex items-center gap-2 rounded-xl bg-emerald-500/10 p-3 text-sm text-emerald-300">
            <CheckCircle2 className="h-4 w-4" /> {profileMsg}
          </div>
        )}
        {profileErr && (
          <div className="rounded-xl bg-rose-500/10 p-3 text-sm text-rose-300">{profileErr}</div>
        )}
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-400">Full Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            required
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-400">Learning Goal</label>
          <input
            type="text"
            value={learningGoal}
            onChange={(e) => setLearningGoal(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-400">Bio</label>
          <textarea
            rows={3}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-400">Skills (comma-separated)</label>
          <input
            type="text"
            value={skillsText}
            onChange={(e) => setSkillsText(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
          />
        </div>
        <button
          type="submit"
          className="rounded-xl bg-indigo-500 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-400"
        >
          Save Profile
        </button>
      </form>

      <form
        onSubmit={handlePasswordChange}
        className="mt-6 space-y-4 rounded-2xl border border-slate-800 bg-slate-900/60 p-6"
      >
        <h2 className="text-base font-semibold text-white">Change Password</h2>
        {pwMsg && (
          <div className="flex items-center gap-2 rounded-xl bg-emerald-500/10 p-3 text-sm text-emerald-300">
            <CheckCircle2 className="h-4 w-4" /> {pwMsg}
          </div>
        )}
        {pwErr && <div className="rounded-xl bg-rose-500/10 p-3 text-sm text-rose-300">{pwErr}</div>}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-400">Current Password</label>
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-400">New Password</label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              required
            />
          </div>
        </div>
        <button
          type="submit"
          className="rounded-xl border border-indigo-500/50 bg-indigo-500/10 px-5 py-2 text-sm font-semibold text-indigo-300 hover:bg-indigo-500/20"
        >
          Update Password
        </button>
      </form>
    </div>
  );
};
