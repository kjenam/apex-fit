import type { UserProfile, TrainingPlan } from "../types";

export const api = {
  async getCurrentPlan(userId: string): Promise<TrainingPlan | null> {
    console.warn("api.getCurrentPlan is not implemented", { userId });
    return null;
  },

  async saveProfile(userId: string, profileData: Omit<UserProfile, "userId" | "updatedAt">): Promise<void> {
    console.warn("api.saveProfile is not implemented", { userId, profileData });
  },

  async generatePlan(userId: string): Promise<void> {
    console.warn("api.generatePlan is not implemented", { userId });
  },
};
