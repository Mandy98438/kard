// Made-up people for the home page. Nobody here is real.
export interface Sample {
  name: string;
  role: string;
  company: string;
  kardId: string;
  photo: string;
}

const person = (kardId: string, name: string, role: string, company: string): Sample => ({
  kardId,
  name,
  role,
  company,
  photo: `/samples/${kardId}.svg`,
});

export const SAMPLES: [Sample, Sample, Sample, Sample, Sample, Sample] = [
  person("asha", "Asha Raman", "Industrial designer", "Northlight"),
  person("leo", "Leo Marchetti", "Sound engineer", "Room Nine"),
  person("imani", "Imani Okoro", "Architect", "Okoro Works"),
  person("kenji", "Kenji Mori", "Baker and owner", "Third Rise"),
  person("freya", "Freya Holm", "Marine biologist", "Tidal Lab"),
  person("omar", "Omar Said", "Photographer", "Independent"),
];
