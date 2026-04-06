import { useState } from "react";
import { Camera, User, X } from "lucide-react";
import type { ProfileData } from "@/types";


export default function EditProfileModal({
    isOpen,
    onClose,
    profile,
    onSave,
}: {
    isOpen: boolean;
    onClose: () => void;
    profile: ProfileData;
    onSave: (data: ProfileData) => void;
}) {
    const [form, setForm] = useState<ProfileData>(profile);

    if (!isOpen) return null;

    const handleSave = () => {
        onSave(form);
        onClose();
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
            onClick={(e) => e.target === e.currentTarget && onClose()}
        >
            <div className="w-full max-w-md mx-4 bg-zinc-900 border border-white/10 rounded-xl shadow-2xl">

                {/* Modal Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
                    <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                            <Camera size={15} className="text-emerald-400" />
                        </div>
                        <div>
                            <h3 className="text-sm font-semibold text-zinc-100">Edit Profile</h3>
                            <p className="text-xs text-zinc-500">Update your personal information</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="h-7 w-7 flex items-center justify-center rounded-md text-zinc-500 hover:text-zinc-200 hover:bg-white/5 transition-colors"
                    >
                        <X size={15} />
                    </button>
                </div>

                {/* Avatar Preview */}
                <div className="flex justify-center pt-6 pb-2">
                    <div className="relative group">
                        <div className="h-20 w-20 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                            <User size={34} className="text-emerald-400" />
                        </div>
                        <div className="absolute inset-0 rounded-full bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                            <Camera size={16} className="text-white" />
                        </div>
                    </div>
                </div>

                {/* Form Fields */}
                <div className="px-6 py-4 space-y-4">
                    {[
                        { label: "Full Name", key: "fullName", placeholder: "Your full name" },
                        { label: "Email Address", key: "email", placeholder: "your@email.com" },
                        { label: "Department", key: "department", placeholder: "e.g. Engineering" },
                        { label: "Role", key: "role", placeholder: "e.g. Admin" },
                    ].map(({ label, key, placeholder }) => (
                        <div key={key} className="space-y-1.5">
                            <label className="text-xs text-zinc-500 uppercase tracking-widest font-semibold">
                                {label}
                            </label>
                            <input
                                type="text"
                                value={form[key as keyof ProfileData]}
                                placeholder={placeholder}
                                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                                className="w-full bg-white/5 border border-white/10 rounded-md px-3 py-2 text-sm text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-emerald-500/40 focus:bg-white/[0.07] transition-colors"
                            />
                        </div>
                    ))}
                </div>

                {/* Footer Actions */}
                <div className="flex gap-2 px-6 py-4 border-t border-white/10">
                    <button
                        onClick={onClose}
                        className="flex-1 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-md text-sm font-medium text-zinc-400 hover:text-zinc-200 transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSave}
                        className="flex-1 py-2 bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/25 rounded-md text-sm font-medium text-emerald-400 transition-colors"
                    >
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
    );
}
