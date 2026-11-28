import test from 'node:test';
import assert from 'node:assert/strict';
import {
  OFFICIAL_PARKING_INFO,
  OFFICIAL_PRICE_CATEGORIES,
  OFFICIAL_TREATWELL_URL,
  countTotalOfficialPriceItems,
  filterOfficialPriceCategories,
} from './officialPriceList';

test('official price list contains all 7 requested categories in order', () => {
  const titles = OFFICIAL_PRICE_CATEGORIES.map((c) => c.title);
  assert.deepEqual(titles, [
    'Hair Removal – Women',
    'Hair Removal – Men',
    'Facial & Skin Treatments',
    'Eyelash Extensions',
    'Lash Treatments',
    'Brow Treatments',
    'Micropigmentation',
  ]);
  assert.equal(OFFICIAL_TREATWELL_URL, 'https://trea.tw/GFZVuQsjsSWT9dcBn');
});

test('verified GBP prices match the original reference price list verbatim', () => {
  const findItem = (categoryId: string, name: string) => {
    const cat = OFFICIAL_PRICE_CATEGORIES.find((c) => c.id === categoryId);
    assert.ok(cat, `Missing category ${categoryId}`);
    const item = cat.items?.find((i) => i.name === name);
    assert.ok(item, `Missing item ${name} in ${categoryId}`);
    return item.price;
  };

  // Facial & Skin Treatments
  assert.equal(findItem('facial-skin-treatments', 'Anti Ageing Facial'), '£70');
  assert.equal(findItem('facial-skin-treatments', 'Deep Cleansing Facial'), '£65');
  assert.equal(findItem('facial-skin-treatments', 'Vitamin C Facial'), '£65');
  assert.equal(findItem('facial-skin-treatments', 'Korean Facial'), '£90');
  assert.equal(findItem('facial-skin-treatments', 'Microneedling – Per Session'), '£100');
  assert.equal(findItem('facial-skin-treatments', 'Microneedling – Package of 3'), '£240');
  assert.equal(findItem('facial-skin-treatments', 'Microneedling – Package of 6'), '£480');

  // Eyelash Extensions
  assert.equal(findItem('eyelash-extensions', 'Classics'), '£55');
  assert.equal(findItem('eyelash-extensions', 'Hybrids'), '£65');
  assert.equal(findItem('eyelash-extensions', '2 Weeks Infills'), '£35–40');
  assert.equal(findItem('eyelash-extensions', '3 Weeks Infills'), '£45–50');

  // Lash Treatments
  assert.equal(findItem('lash-treatments', 'Lash Lift'), '£50');
  assert.equal(findItem('lash-treatments', 'Lash Lift and Tint'), '£55');
  assert.equal(findItem('lash-treatments', 'Korean Lash Lift'), '£55');
  assert.equal(findItem('lash-treatments', 'Lash Tint'), '£12');

  // Brow Treatments
  assert.equal(findItem('brow-treatments', 'Brow Lamination'), '£40');
  assert.equal(findItem('brow-treatments', 'Brow Lamination with Tint'), '£45');
  assert.equal(findItem('brow-treatments', 'Brow Tint'), '£10');

  // Micropigmentation
  assert.equal(findItem('micropigmentation', 'Eyebrows'), '£180');
  assert.equal(findItem('micropigmentation', 'Lip Blush'), '£200');
  assert.equal(findItem('micropigmentation', 'Top-Up (5–6 Weeks)'), 'From £100');

  // Hair Removal – Men
  assert.equal(findItem('hair-removal-men', 'Chest'), '£18');
  assert.equal(findItem('hair-removal-men', 'Back'), '£25');
  assert.equal(findItem('hair-removal-men', 'Stomach'), '£17');
  assert.equal(findItem('hair-removal-men', 'Shoulders'), '£15');
});

test('Hair Removal – Women preserves multi-column Strip Wax, Hot Wax, and Threading prices without guessing blanks', () => {
  const hrw = OFFICIAL_PRICE_CATEGORIES.find((c) => c.id === 'hair-removal-women');
  assert.ok(hrw?.matrixItems);
  assert.equal(hrw.matrixItems.length, 21);

  const byName = new Map(hrw.matrixItems.map((row) => [row.name, row]));

  assert.deepEqual(byName.get('Eyebrows'), {
    id: 'hrw-eyebrows',
    name: 'Eyebrows',
    group: 'Face',
    hotWax: '£10',
    threading: '£7',
  });
  assert.equal(byName.get('Lip')?.hotWax, '£5');
  assert.equal(byName.get('Lip')?.threading, '£4');
  assert.equal(byName.get('Lip')?.stripWax, undefined);

  assert.equal(byName.get('Nose')?.hotWax, '£8');
  assert.equal(byName.get('Nose')?.threading, undefined);

  assert.equal(byName.get('Underarms')?.stripWax, '£10');
  assert.equal(byName.get('Underarms')?.hotWax, '£15');

  assert.equal(byName.get('Hollywood')?.stripWax, '£30');
  assert.equal(byName.get('Hollywood')?.hotWax, '£35');

  assert.equal(byName.get('Full Body')?.stripWax, '£95');
  assert.equal(byName.get('Full Body (Complete)')?.stripWax, '£130');
});

test('filtering and parking information work accurately and contain zero reference photograph paths', () => {
  assert.equal(countTotalOfficialPriceItems(), 46);
  assert.equal(filterOfficialPriceCategories('all', '').length, 7);
  assert.equal(filterOfficialPriceCategories('micropigmentation', '').length, 1);

  const koreanResults = filterOfficialPriceCategories('all', 'Korean');
  assert.equal(koreanResults.length, 2); // Korean Facial + Korean Lash Lift

  assert.equal(OFFICIAL_PARKING_INFO.length, 2);
  assert.ok(OFFICIAL_PARKING_INFO[0].details.includes('12:00 PM and 1:00 PM'));
  assert.ok(OFFICIAL_PARKING_INFO[1].details.includes('weekends'));

  // Ensure no reference photograph paths ever leak into price list data
  const serialized = JSON.stringify(OFFICIAL_PRICE_CATEGORIES);
  assert.equal(serialized.includes('IMG-20261124'), false);
});
