export type ProductBadge = 'ORGANIC' | 'VEGAN' | 'LOCAL' | 'DEPOSIT';

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  department: 'Food' | 'Non-Food';
  badges: ProductBadge[];
  priceLabel: string;
  priceNumeric: number;
  unitLabel: string;
  origin: string;
  producer: string;
  description: string;
  zeroWasteTip: string;
  image?: string;
  artworkVariant?: 'hopfield' | 'granola' | 'jus' | 'savon' | 'lentilles' | 'cafe' | 'chocolat';
  featured: boolean;
}

export interface ShoppingListEntry {
  productId: string;
  quantity: number;
}

export interface StoreOpenStatus {
  isOpen: boolean;
  statusLabel: 'Open' | 'Closed';
  detailLabel: string;
}

export interface BasketReservationInput {
  fullName: string;
  email: string;
  phone: string;
  basketSize: 'small' | 'large';
  pickupDay: 'thursday' | 'friday';
}

export interface ValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof BasketReservationInput, string>>;
}

/**
 * BeeVrac Strasbourg hours (Europe/Paris local time):
 * Tue–Fri (2..5): 09:30–13:00 and 14:30–19:30
 * Sat (6):        09:30–13:00 and 14:30–18:00
 * Sun (0), Mon (1): Closed
 */
export function getStoreOpenStatus(date: Date, useParisTimezone = true): StoreOpenStatus {
  let dayOfWeek: number;
  let hours: number;
  let minutes: number;

  if (useParisTimezone) {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Paris',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(date);

    const weekdayMap: Record<string, number> = {
      Sun: 0,
      Mon: 1,
      Tue: 2,
      Wed: 3,
      Thu: 4,
      Fri: 5,
      Sat: 6,
    };
    const weekdayStr = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
    dayOfWeek = weekdayMap[weekdayStr] ?? 1;
    hours = Number(parts.find((p) => p.type === 'hour')?.value ?? '0') % 24;
    minutes = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
  } else {
    dayOfWeek = date.getDay();
    hours = date.getHours();
    minutes = date.getMinutes();
  }

  const totalMins = hours * 60 + minutes;
  const openMorning = 9 * 60 + 30;
  const closeMorning = 13 * 60;
  const openAfternoon = 14 * 60 + 30;

  if (dayOfWeek >= 2 && dayOfWeek <= 5) {
    const closeEvening = 19 * 60 + 30;
    if (totalMins >= openMorning && totalMins < closeMorning) {
      return { isOpen: true, statusLabel: 'Open', detailLabel: '· Closes at 1:00 PM' };
    }
    if (totalMins >= closeMorning && totalMins < openAfternoon) {
      return { isOpen: false, statusLabel: 'Closed', detailLabel: '· Opens at 2:30 PM' };
    }
    if (totalMins >= openAfternoon && totalMins < closeEvening) {
      return { isOpen: true, statusLabel: 'Open', detailLabel: '· Closes at 7:30 PM' };
    }
    return { isOpen: false, statusLabel: 'Closed', detailLabel: '· Opens at 9:30 AM' };
  }

  if (dayOfWeek === 6) {
    const closeSaturday = 18 * 60;
    if (totalMins >= openMorning && totalMins < closeMorning) {
      return { isOpen: true, statusLabel: 'Open', detailLabel: '· Closes at 1:00 PM' };
    }
    if (totalMins >= closeMorning && totalMins < openAfternoon) {
      return { isOpen: false, statusLabel: 'Closed', detailLabel: '· Opens at 2:30 PM' };
    }
    if (totalMins >= openAfternoon && totalMins < closeSaturday) {
      return { isOpen: true, statusLabel: 'Open', detailLabel: '· Closes at 6:00 PM' };
    }
    return { isOpen: false, statusLabel: 'Closed', detailLabel: '· Opens Tuesday at 9:30 AM' };
  }

  return { isOpen: false, statusLabel: 'Closed', detailLabel: '· Opens Tuesday at 9:30 AM' };
}

export function filterProducts(
  products: ProductItem[],
  options: {
    department?: 'All' | 'Food' | 'Non-Food';
    category?: string;
    badge?: ProductBadge | 'ALL';
    query?: string;
  }
): ProductItem[] {
  const normalizedQuery = (options.query ?? '').trim().toLowerCase();
  const department = options.department ?? 'All';
  const category = options.category ?? 'All';
  const badge = options.badge ?? 'ALL';

  return products.filter((product) => {
    const matchesDepartment = department === 'All' || product.department === department;
    const matchesCategory = category === 'All' || product.category === category;
    const matchesBadge = badge === 'ALL' || product.badges.includes(badge);
    const matchesQuery =
      normalizedQuery.length === 0 ||
      product.name.toLowerCase().includes(normalizedQuery) ||
      product.category.toLowerCase().includes(normalizedQuery) ||
      product.origin.toLowerCase().includes(normalizedQuery) ||
      product.producer.toLowerCase().includes(normalizedQuery);

    return matchesDepartment && matchesCategory && matchesBadge && matchesQuery;
  });
}

export function computeShoppingListStats(
  entries: ShoppingListEntry[],
  products: ProductItem[]
): {
  totalUnits: number;
  estimatedTotalEur: number;
  packagingSaved: number;
} {
  const productMap = new Map(products.map((p) => [p.id, p]));
  let totalUnits = 0;
  let estimatedTotalEur = 0;

  for (const entry of entries) {
    if (entry.quantity <= 0) continue;
    const product = productMap.get(entry.productId);
    if (!product) continue;
    totalUnits += entry.quantity;
    estimatedTotalEur += product.priceNumeric * entry.quantity;
  }

  return {
    totalUnits,
    estimatedTotalEur: Math.round(estimatedTotalEur * 100) / 100,
    packagingSaved: totalUnits,
  };
}

export function validateBasketReservation(input: BasketReservationInput): ValidationResult {
  const errors: Partial<Record<keyof BasketReservationInput, string>> = {};

  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  const cleanPhone = input.phone.replace(/[\s().-]/g, '');
  if (!/^(\+?\d{9,15}|0[1-9]\d{8})$/.test(cleanPhone)) {
    errors.phone = 'Please enter a valid phone number (e.g. +33 6 12 34 56 78).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
