// Matches the "scheme" already baked into the native Android project
// (app.json → expo.scheme). Changing this requires `expo prebuild --clean`
// to regenerate the native intent filter, not just an app.json edit.
const SCHEME = 'doctorapp://';

export const deepLinks = {
  doctor: (doctorId: string) => `${SCHEME}consultations/doctor/${doctorId}`,
  product: (productId: string) => `${SCHEME}shop/product/${productId}`,
  record: (recordId: string) => `${SCHEME}health-records/record/${recordId}`,
  cart: () => `${SCHEME}shop/cart`,
};
