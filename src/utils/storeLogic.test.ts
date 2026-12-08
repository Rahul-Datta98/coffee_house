import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getStoreOpenStatus,
  filterProducts,
  computeShoppingListStats,
  validateBasketReservation,
  type ProductItem,
} from './storeLogic';

const SAMPLE_PRODUCTS: ProductItem[] = [
  {
    id: 'p1',
    name: 'No Drama Waterproof Mascara',
    category: 'Makeup',
    department: 'Non-Food',
    badges: ['VEGAN'],
    priceLabel: '€24.90',
    priceNumeric: 24.9,
    unitLabel: 'Refillable bamboo tube (9 ml)',
    origin: 'France',
    producer: 'Zao Make-Up',
    description: 'Refillable natural mascara.',
    zeroWasteTip: 'Keep your bamboo case.',
    featured: true,
  },
  {
    id: 'p2',
    name: 'Hopfield Craft Brew',
    category: 'Drinks',
    department: 'Food',
    badges: ['ORGANIC', 'LOCAL', 'VEGAN', 'DEPOSIT'],
    priceLabel: '€3.80',
    priceNumeric: 3.8,
    unitLabel: '33 cl deposit bottle',
    origin: 'Strasbourg (4 km)',
    producer: 'Brasserie Perle',
    description: 'Organic hopped craft drink.',
    zeroWasteTip: 'Return the rinsed deposit bottle.',
    featured: true,
  },
];

test('getStoreOpenStatus returns English open/closed labels for weekday shifts', () => {
  const wedMorning = new Date(2026, 4, 6, 10, 15);
  const res1 = getStoreOpenStatus(wedMorning, false);
  assert.equal(res1.isOpen, true);
  assert.equal(res1.statusLabel, 'Open');
  assert.equal(res1.detailLabel, '· Closes at 1:00 PM');

  const wedLunch = new Date(2026, 4, 6, 13, 30);
  const res2 = getStoreOpenStatus(wedLunch, false);
  assert.equal(res2.isOpen, false);
  assert.equal(res2.detailLabel, '· Opens at 2:30 PM');

  const wedAfternoon = new Date(2026, 4, 6, 16, 0);
  const res3 = getStoreOpenStatus(wedAfternoon, false);
  assert.equal(res3.isOpen, true);
  assert.equal(res3.detailLabel, '· Closes at 7:30 PM');
});

test('getStoreOpenStatus handles Saturday closing and Sunday/Monday closure', () => {
  const satAfternoon = new Date(2026, 4, 9, 17, 15);
  const resSat = getStoreOpenStatus(satAfternoon, false);
  assert.equal(resSat.isOpen, true);
  assert.equal(resSat.detailLabel, '· Closes at 6:00 PM');

  const monMorning = new Date(2026, 4, 11, 11, 0);
  const resMon = getStoreOpenStatus(monMorning, false);
  assert.equal(resMon.isOpen, false);
  assert.equal(resMon.detailLabel, '· Opens Tuesday at 9:30 AM');
});

test('filterProducts filters by department, category, badge, and query', () => {
  assert.equal(filterProducts(SAMPLE_PRODUCTS, { department: 'Non-Food' }).length, 1);
  assert.equal(filterProducts(SAMPLE_PRODUCTS, { badge: 'LOCAL' }).length, 1);
  assert.equal(filterProducts(SAMPLE_PRODUCTS, { category: 'Makeup' })[0].id, 'p1');
  assert.equal(filterProducts(SAMPLE_PRODUCTS, { query: 'strasbourg' })[0].id, 'p2');
  assert.equal(filterProducts(SAMPLE_PRODUCTS, { query: 'nonexistent' }).length, 0);
});

test('computeShoppingListStats calculates total EUR and zero-waste packaging saved', () => {
  const stats = computeShoppingListStats(
    [
      { productId: 'p1', quantity: 1 },
      { productId: 'p2', quantity: 3 },
    ],
    SAMPLE_PRODUCTS
  );
  assert.equal(stats.totalUnits, 4);
  assert.equal(stats.estimatedTotalEur, 36.3);
  assert.equal(stats.packagingSaved, 4);
});

test('validateBasketReservation rejects invalid fields and accepts valid English form data', () => {
  const invalid = validateBasketReservation({
    fullName: '',
    email: 'invalid-email',
    phone: '123',
    basketSize: 'small',
    pickupDay: 'thursday',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.phone);

  const valid = validateBasketReservation({
    fullName: 'Claire Muller',
    email: 'claire.muller@example.com',
    phone: '+33 6 42 18 90 12',
    basketSize: 'large',
    pickupDay: 'friday',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});
