import { create } from "zustand";

export interface ProfileData {
    fullName: string;
    email: string;
    department: string;
    role: string;
}

interface ProfileStore {
    profile: ProfileData;
    updateProfile: (payload: Partial<ProfileData>) => void;
}

export const useProfileStore = create<ProfileStore>((set) => ({
    profile: {
        fullName: "Rason Yudhapati",
        email: "rason@seamless.agent",
        department: "Engineering",
        role: "Admin",
    },
    updateProfile: (payload) =>
        set((state) => ({
            profile: { ...state.profile, ...payload },
        })),
}));