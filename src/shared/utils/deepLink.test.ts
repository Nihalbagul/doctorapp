import { deepLinks } from './deepLink';

describe('deepLinks', () => {
  it('builds a doctor detail link', () => {
    expect(deepLinks.doctor('doc-42')).toBe('doctorapp://consultations/doctor/doc-42');
  });

  it('builds a product detail link', () => {
    expect(deepLinks.product('prod-7')).toBe('doctorapp://shop/product/prod-7');
  });

  it('builds a health record detail link', () => {
    expect(deepLinks.record('rec-1')).toBe('doctorapp://health-records/record/rec-1');
  });

  it('builds the cart link with no arguments', () => {
    expect(deepLinks.cart()).toBe('doctorapp://shop/cart');
  });
});
