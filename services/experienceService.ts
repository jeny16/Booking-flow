import apiClient from '@/services/apiClient';
import apiServer from '@/services/apiServer';
import { Experience, Slot } from '@/lib/types';
import { API_ROUTES } from '@/utils/apiRoutes';

export const experienceService = {
  /**
   * Fetch experience details (Server-side)
   */
  async getExperienceServer(id: string | number): Promise<Experience> {
    const response = await apiServer.get<{ experience: Experience }>(
      API_ROUTES.EXPERIENCES.GET_BY_ID(id)
    );
    return response.data.experience;
  },

  /**
   * Fetch slots (Client-side proxy)
   */
  async getSlotsClient(id: string | number): Promise<Slot[]> {
    const response = await apiClient.get<{ slots: Slot[] }>(
      API_ROUTES.CLIENT.GET_SLOTS(id)
    );
    return response.data.slots || [];
  },
};
