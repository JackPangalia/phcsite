export type ServiceItem = {
  title: string;
  image: string;
  summary: string;
  detailTitle?: string;
  detailCopy: string;
  bullets: string[];
};

export const SERVICES: ServiceItem[] = [
  {
    title: "Outdoor Track Lighting",
    detailTitle: "Outdoor Track Lighting",
    image: "/images/track-lighting.png",
    summary:
      "Low-profile, colour-matched track lighting that's invisible by day and brilliant at night—app-controlled and energy-efficient.",
    detailCopy:
      "Low-profile, colour-matched track lighting that's invisible by day and brilliant at night—app-controlled, energy-efficient, and built to last in Vancouver's coastal weather.",
    bullets: [
      "Discreet day-time appearance",
      "Warm architectural uplighting",
      "App-controlled scenes",
      "Built for year-round weather",
    ],
  },
  {
    title: "Pressure Washing",
    image: "/images/pressure-washing.png",
    summary:
      "Cut through grime on driveways, patios, decks, and hardscapes with precision-calibrated pressure.",
    detailCopy:
      "Cut through grime on driveways, patios, decks, and hardscapes fast—with the right PSI and tips calibrated for each surface to prevent damage.",
    bullets: [
      "Driveways & patios",
      "Decks & hardscapes",
      "Surface-specific PSI",
      "Eco-friendly detergents",
    ],
  },
  {
    title: "House Washing",
    detailTitle: "Soft / House Washing",
    image: "/images/house-washing.png",
    summary:
      "A gentle, siding-safe clean that removes algae and dirt using calibrated soft-wash systems.",
    detailCopy:
      "A gentle, siding-safe clean that removes algae and dirt on vinyl, stucco, and painted exteriors using calibrated soft-wash systems.",
    bullets: [
      "Safe for all siding types",
      "Algae & mold removal",
      "Paint-safe formulas",
      "Complete exterior coverage",
    ],
  },
  {
    title: "Window Cleaning",
    image: "/images/window-cleaning.png",
    summary:
      "Crystal-clear glass, frames, sills, and screens. Pure-water pole or hand work for spotless results.",
    detailCopy:
      "Crystal-clear glass, frames, sills, and screens. Pure-water pole or detailed hand work for spotless results every time.",
    bullets: [
      "Interior & exterior glass",
      "Frame & sill cleaning",
      "Screen washing",
      "Streak-free guarantee",
    ],
  },
  {
    title: "Moss Removal",
    image: "/images/moss-removal.png",
    summary:
      "Safe, effective moss treatment that protects shingles and extends roof life in Vancouver's climate.",
    detailCopy:
      "Safe, effective moss treatment that clears growth, protects shingles, and helps extend roof life in Vancouver's damp coastal climate.",
    bullets: [
      "Shingle-safe treatment",
      "Preventative coating",
      "Extends roof lifespan",
      "Coastal climate expertise",
    ],
  },
  {
    title: "Gutter Cleaning",
    image: "/images/gutter-cleaning.png",
    summary:
      "Debris removal, downspout flushing, and oxidation brightening to restore crisp trim lines.",
    detailCopy:
      "Debris removal, downspout flushing, and oxidation brightening to restore that crisp, like-new trim line around your property.",
    bullets: [
      "Full debris removal",
      "Downspout flushing",
      "Oxidation brightening",
      "Flow testing",
    ],
  },
  {
    title: "Roof Cleaning",
    image: "/images/roof-cleaning.png",
    summary:
      "Shingle-safe treatment and soft-wash methods that extend roof life and preserve warranties.",
    detailCopy:
      "Shingle-safe treatment and soft-wash methods that extend roof life and preserve manufacturer warranties.",
    bullets: [
      "Warranty-safe methods",
      "Soft-wash technology",
      "Stain removal",
      "Preventative treatment",
    ],
  },
  {
    title: "Concrete Sealing",
    image: "/images/concrete-sealing.png",
    summary:
      "Seal driveways, pavers, and walkways to resist moisture and lock in that freshly cleaned look.",
    detailCopy:
      "Seal driveways, pavers, and walkways to resist moisture and stains—locking in that freshly cleaned look for longer.",
    bullets: [
      "Moisture resistance",
      "Stain protection",
      "UV protection",
      "Long-lasting finish",
    ],
  },
];
