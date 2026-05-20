// Mock data for NexaOTP platform

export interface Service {
  id: string;
  name: string;
  icon: string;
  status: 'enabled' | 'disabled';
  totalOtps: number;
}

export interface Country {
  id: string;
  name: string;
  code: string;
  flag: string;
  serviceIds: string[];
}

export interface NumberRange {
  id: string;
  prefix: string;
  serviceId: string;
  serviceName: string;
  totalOtps: number;
}

export interface OtpMessage {
  id: string;
  phoneNumber: string;
  otpCode: string;
  service: string;
  country: string;
  countryFlag: string;
  timestamp: Date;
  status: 'received' | 'pending' | 'failed';
  message: string;
}

export interface ActiveSession {
  id: string;
  ip: string;
  sessionId: string;
  createdAt: Date;
  allocatedNumber: string | null;
}

export interface ActiveNumber {
  number: string;
  service: string;
  country: string;
  countryFlag: string;
  expiresAt: Date;
}

export const SERVICES: Service[] = [
  { id: 's1', name: 'Instagram', icon: '📸', status: 'enabled', totalOtps: 14823 },
  { id: 's2', name: 'Telegram', icon: '✈️', status: 'enabled', totalOtps: 22140 },
  { id: 's3', name: 'WhatsApp', icon: '💬', status: 'enabled', totalOtps: 31556 },
  { id: 's4', name: 'Facebook', icon: '👤', status: 'enabled', totalOtps: 9870 },
  { id: 's5', name: 'Twitter', icon: '🐦', status: 'enabled', totalOtps: 5432 },
  { id: 's6', name: 'Google', icon: '🔍', status: 'enabled', totalOtps: 18923 },
  { id: 's7', name: 'TikTok', icon: '🎵', status: 'disabled', totalOtps: 3211 },
  { id: 's8', name: 'Discord', icon: '🎮', status: 'enabled', totalOtps: 7654 },
];

export const COUNTRIES: Country[] = [
  { id: 'c1', name: 'Tajikistan', code: 'TJ', flag: '🇹🇯', serviceIds: ['s1', 's2', 's3', 's4', 's6', 's8'] },
  { id: 'c2', name: 'Sierra Leone', code: 'SL', flag: '🇸🇱', serviceIds: ['s1', 's2', 's3'] },
  { id: 'c3', name: 'Madagascar', code: 'MG', flag: '🇲🇬', serviceIds: ['s1', 's2', 's3', 's5'] },
  { id: 'c4', name: 'Tanzania', code: 'TZ', flag: '🇹🇿', serviceIds: ['s2', 's3', 's4', 's6'] },
  { id: 'c5', name: 'Guinea', code: 'GN', flag: '🇬🇳', serviceIds: ['s1', 's2', 's3'] },
  { id: 'c6', name: 'Central Africa', code: 'CF', flag: '🇨🇫', serviceIds: ['s2', 's3'] },
  { id: 'c7', name: 'Ivory Coast', code: 'CI', flag: '🇨🇮', serviceIds: ['s1', 's2', 's3', 's4', 's6'] },
  { id: 'c8', name: 'Philippines', code: 'PH', flag: '🇵🇭', serviceIds: ['s1', 's2', 's3', 's5', 's6', 's8'] },
];

export const NUMBER_RANGES: NumberRange[] = [
  { id: 'r1', prefix: '992988XXX', serviceId: 's2', serviceName: 'Telegram', totalOtps: 8421 },
  { id: 'r2', prefix: '992880XXX', serviceId: 's1', serviceName: 'Instagram', totalOtps: 3240 },
  { id: 'r3', prefix: '23275XXX', serviceId: 's3', serviceName: 'WhatsApp', totalOtps: 1120 },
  { id: 'r4', prefix: '26138XXX', serviceId: 's3', serviceName: 'WhatsApp', totalOtps: 980 },
  { id: 'r5', prefix: '63917XXX', serviceId: 's6', serviceName: 'Google', totalOtps: 5540 },
  { id: 'r6', prefix: '63918XXX', serviceId: 's1', serviceName: 'Instagram', totalOtps: 2930 },
];

export const OTP_MESSAGES: OtpMessage[] = [
  {
    id: 'm1',
    phoneNumber: '99298864IXXX',
    otpCode: '847291',
    service: 'Telegram',
    country: 'Tajikistan',
    countryFlag: '🇹🇯',
    timestamp: new Date(Date.now() - 1000 * 10),
    status: 'received',
    message: '847291 is your security code. Don\'t share your code.',
  },
  {
    id: 'm2',
    phoneNumber: '99298864IXXX',
    otpCode: '193045',
    service: 'Telegram',
    country: 'Tajikistan',
    countryFlag: '🇹🇯',
    timestamp: new Date(Date.now() - 1000 * 65),
    status: 'received',
    message: '193045 is your security code. Don\'t share your code.',
  },
  {
    id: 'm3',
    phoneNumber: '99298851SXXX',
    otpCode: '562109',
    service: 'Telegram',
    country: 'Tajikistan',
    countryFlag: '🇹🇯',
    timestamp: new Date(Date.now() - 1000 * 120),
    status: 'received',
    message: '562109 is your security code. Don\'t share it.',
  },
  {
    id: 'm4',
    phoneNumber: '99298021SXXX',
    otpCode: '781234',
    service: 'Telegram',
    country: 'Tajikistan',
    countryFlag: '🇹🇯',
    timestamp: new Date(Date.now() - 1000 * 180),
    status: 'received',
    message: '781234 is your security code. Don\'t share your code.',
  },
  {
    id: 'm5',
    phoneNumber: '99298086SXXX',
    otpCode: '334477',
    service: 'Telegram',
    country: 'Tajikistan',
    countryFlag: '🇹🇯',
    timestamp: new Date(Date.now() - 1000 * 240),
    status: 'received',
    message: '334477 is your security code. Don\'t share your code.',
  },
  {
    id: 'm6',
    phoneNumber: '99298021SXXX',
    otpCode: '995512',
    service: 'Telegram',
    country: 'Tajikistan',
    countryFlag: '🇹🇯',
    timestamp: new Date(Date.now() - 1000 * 300),
    status: 'received',
    message: '995512 is your security code. Don\'t share your code.',
  },
];

export const ACTIVE_SESSIONS: ActiveSession[] = [
  { id: 'sess1', ip: '192.168.1.45', sessionId: 'sess_a1b2c3d4', createdAt: new Date(Date.now() - 1000 * 60 * 5), allocatedNumber: '+99298864IXXX' },
  { id: 'sess2', ip: '10.0.0.12', sessionId: 'sess_e5f6g7h8', createdAt: new Date(Date.now() - 1000 * 60 * 12), allocatedNumber: null },
  { id: 'sess3', ip: '203.0.113.77', sessionId: 'sess_i9j0k1l2', createdAt: new Date(Date.now() - 1000 * 60 * 23), allocatedNumber: '+63917XXX123' },
  { id: 'sess4', ip: '172.16.0.88', sessionId: 'sess_m3n4o5p6', createdAt: new Date(Date.now() - 1000 * 60 * 8), allocatedNumber: '+23275XXX456' },
];

export const MOCK_ACTIVE_NUMBER: ActiveNumber = {
  number: '+99298864IXXX',
  service: 'Telegram',
  country: 'Tajikistan',
  countryFlag: '🇹🇯',
  expiresAt: new Date(Date.now() + 1000 * 60 * 22),
};

export const WATERMARK_MESSAGE = '🔔 Welcome to NexaOTP! Your trusted source for virtual SMS verification. Numbers expire after 30 minutes. Contact support for assistance.';

export const ADMIN_PASSWORD = 'admin123';
