export const API_ROUTES = {
  HEALTH: '/api/health',
  EXPERIENCES: {
    BASE: '/api/experiences',
    GET_BY_ID: (id: string | number) => `/api/experiences/${id}`,
    GET_SLOTS: (id: string | number) => `/api/experiences/${id}/slots`,
  },
  BOOKINGS: {
    BASE: '/api/bookings',
  },
  CLIENT: {
    GET_SLOTS: (id: string | number) => `/experiences/${id}/slots`,
    CREATE_BOOKING: '/bookings',
  },
};
