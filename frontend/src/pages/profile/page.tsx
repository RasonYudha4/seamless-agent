"use client"
import { useState } from "react";
import { User, Mail, Building, Shield, Key, } from "lucide-react";
import EditProfileModal from "./components/EditProfileModal";
import { useProfileStore } from "@/store/profileStore";

export default function ProfilePage() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const { profile, updateProfile } = useProfileStore();

    return (
        <div className="h-full p-6 flex flex-col gap-6 text-zinc-100 overflow-y-auto">

            <EditProfileModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                profile={profile}
                onSave={updateProfile}
            />

            {/* Page Header */}
            <div>
                <h2 className="text-2xl font-bold tracking-tight">Profile</h2>
                <p className="text-sm text-zinc-400">
                    Manage your account settings and personal information.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                {/* Left Column: Avatar Card */}
                <div className="md:col-span-1 space-y-6">
                    <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-6 flex flex-col items-center text-center shadow-sm">
                        <div className="h-24 w-24 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-4">
                            <User size={40} className="text-emerald-400" />
                        </div>
                        <h3 className="text-lg font-semibold tracking-wide">{profile.fullName}</h3>
                        <p className="text-sm text-zinc-400 mb-6">System Administrator</p>
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="w-full py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-md text-sm font-medium text-zinc-300 transition-colors"
                        >
                            Edit Avatar
                        </button>
                    </div>
                </div>

                {/* Right Column: Details & Settings */}
                <div className="md:col-span-2 space-y-6">

                    {/* General Information Card */}
                    <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-6 shadow-sm">
                        <h3 className="text-lg font-medium mb-4 flex items-center gap-2 border-b border-white/10 pb-4 text-zinc-200">
                            <User size={18} className="text-zinc-400" />
                            General Information
                        </h3>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="space-y-1.5">
                                <label className="text-xs text-zinc-500 uppercase tracking-widest font-semibold">Full Name</label>
                                <p className="text-sm text-zinc-300 font-medium">{profile.fullName}</p>
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs text-zinc-500 uppercase tracking-widest font-semibold">Email Address</label>
                                <div className="flex items-center gap-2 text-sm text-zinc-300 font-medium">
                                    <Mail size={14} className="text-zinc-500" />
                                    {profile.email}
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs text-zinc-500 uppercase tracking-widest font-semibold">Department</label>
                                <div className="flex items-center gap-2 text-sm text-zinc-300 font-medium">
                                    <Building size={14} className="text-zinc-500" />
                                    {profile.department}
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-xs text-zinc-500 uppercase tracking-widest font-semibold">Role</label>
                                <p className="text-sm text-zinc-300 font-medium">{profile.role}</p>
                            </div>
                        </div>
                    </div>

                    {/* Security Settings Card */}
                    <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-6 shadow-sm">
                        <h3 className="text-lg font-medium mb-4 flex items-center gap-2 border-b border-white/10 pb-4 text-zinc-200">
                            <Shield size={18} className="text-zinc-400" />
                            Security
                        </h3>

                        <div className="space-y-4">
                            <div className="flex items-center justify-between py-2">
                                <div>
                                    <p className="text-sm font-medium text-zinc-200">Password</p>
                                    <p className="text-xs text-zinc-500 mt-0.5">Last changed 3 months ago</p>
                                </div>
                                <button className="px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-md text-xs font-medium text-zinc-300 transition-colors flex items-center gap-2">
                                    <Key size={14} /> Update
                                </button>
                            </div>

                            <div className="flex items-center justify-between py-2 border-t border-white/5 pt-4">
                                <div>
                                    <p className="text-sm font-medium text-zinc-200">Two-Factor Authentication</p>
                                    <p className="text-xs text-zinc-500 mt-0.5">Add an extra layer of security to your account.</p>
                                </div>
                                <button className="px-4 py-1.5 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 border border-emerald-500/20 rounded-md text-xs font-medium transition-colors">
                                    Enable
                                </button>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}