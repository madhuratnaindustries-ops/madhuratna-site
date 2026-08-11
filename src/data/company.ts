export const company = {
  name: "Madhu Ratna Industries",
  shortName: "Madhu Ratna",
  tagline: "Build Future",
  domain: "www.madhuratnaindustrys.com",
  description:
    "Industry leaders in turnkey Pre-Engineered Steel Buildings (PEB), heavy structural fabrication, high-tensile sheeting & insulation supply, and industrial warehousing leasing.",
  heroHeadline: "Engineering & Manufacturing Might",
  heroSubline:
    "Empowering industrial growth across India with state-of-the-art structural steel fabrication, high-precision PEB engineering, premium material supply, and flexible warehousing asset leasing models.",
  gstin: "27ARRPM4838Q1ZO",
  phones: ["+91 8600076365", "+91 8668585724"],
  email: "maduratnaindustries@gmail.com",
  address: {
    line1: "Plot No. 06, Godhani Road, Chandrikapure Layout",
    line2: "Near Godhani Railway Station, Godhani, Koradi",
    line3: "District Nagpur, Maharashtra - 441111",
    full: "Plot No. 06, Godhani Road, Chandrikapure Layout, Near Godhani Railway Station, Godhani, Koradi, District Nagpur, Maharashtra - 441111",
  },
  warrantyMonths: 36,
  deploymentDays: 90,
} as const;

export const whatsappHref = `https://wa.me/${company.phones[0].replace(/\D/g, "")}`;
export const primaryPhoneHref = `tel:${company.phones[0].replace(/\s/g, "")}`;
export const emailHref = `mailto:${company.email}`;
