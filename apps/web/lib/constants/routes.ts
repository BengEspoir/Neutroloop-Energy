export const publicRoutes = {
  home: '/',
  about: '/about',
  howItWorks: '/how-it-works',
  services: '/services',
  householdPickup: '/household-pickup',
  gasDelivery: '/gas-delivery',
  partners: '/partners',
  impact: '/impact',
  contact: '/contact'
} as const;

export const authRoutes = {
  login: '/login',
  register: '/register',
  forgotPassword: '/forgot-password'
} as const;

export const dashboardRoutes = {
  household: '/household',
  partner: '/partner',
  driver: '/driver',
  stationManager: '/station-manager',
  admin: '/admin',
  superAdmin: '/super-admin'
} as const;
