import type { Doctor } from '@/modules/consultations/domain/types';

import { createSeededRandom, floatBetween, intBetween, pick, pickMany } from './seededRandom';
import { CITIES, FIRST_NAMES, LANGUAGES, LAST_NAMES, SPECIALTIES } from './wordLists';

export function generateDoctors(count: number, seed = 1): Doctor[] {
  const rand = createSeededRandom(seed);
  const doctors: Doctor[] = [];

  for (let i = 0; i < count; i++) {
    const firstName = pick(rand, FIRST_NAMES);
    const lastName = pick(rand, LAST_NAMES);
    const specialty = pick(rand, SPECIALTIES);
    const city = pick(rand, CITIES);
    const languages = pickMany(rand, LANGUAGES, intBetween(rand, 1, 3));
    const yearsExperience = intBetween(rand, 1, 35);

    doctors.push({
      id: `doc-${i}`,
      name: `Dr. ${firstName} ${lastName}`,
      specialty,
      city,
      languages,
      yearsExperience,
      rating: floatBetween(rand, 3.2, 5, 1),
      reviewCount: intBetween(rand, 5, 2400),
      consultationFee: intBetween(rand, 199, 1499),
      avatarSeed: `${firstName}-${lastName}-${i}`,
      bio: `${firstName} ${lastName} specializes in ${specialty.toLowerCase()} with ${yearsExperience} years of practice, based in ${city}.`,
    });
  }

  return doctors;
}
