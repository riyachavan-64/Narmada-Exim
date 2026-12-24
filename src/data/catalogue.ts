export interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface Product {
  id: string;
  name: string;
  categoryId: string;
  description: string;
  variants: string | null;
  applications: string[];
  characteristics: string[];
  image: string;
  imageAlt: string;
}

export interface ApplicationArea {
  number: string;
  title: string;
  description: string;
  items: string[];
  categories: { id: string; label: string }[];
  image: string;
  imageAlt: string;
  reverse?: boolean;
}

export interface IndustryItem {
  id: string;
  name: string;
  description: string;
}

export const BRAND_IMAGES = {
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrBzuNyVH6MTfAGgVzBg_Ws1sPSN7TWZNrG6aqdR5UZ7GTKpanpHiH7IYOeZ9GMxQL0GpJ9cV56-nnaaUUBXhsMtLkaW42X84SqH02uRj671ZFOODbjvwoHtIKPTPnvxs86iEteEwvfe38gFyO7N9kXTGUKCks5eCP4fzutRbOaZURl9ikyFdlHwGG2jvuFccMu6CY6SnaoHeGCjt-kU9wIfF7yibuY48t1xqh2a4mxPH3X72P049xTTMhJhHg',
  heroIngredients: '/images/home-hero.png',
  aboutIngredients:
    'https://lh3.googleusercontent.com/aida/ALJJyrBYXSbIvreAshuLcpXSJOxbt2GFWuWlS4WCl0wJ9GAjou5rCF5uIKz28VR2LQE_cY7VEjTZd_-yYNhWvhqYUKaRSKpfC4DIq0ceMgVmx2DB1ZixkmtAYeL9-5DHlDqyirwYubg142a3xl6uLHRlwN8TOLC0e6YOJXaZOokVGwpWDcJt6650bTjdUWnR9ik0efUGsJNKNrhlscgdGavCbV2ar5EfwzgPHEG_wgL0a2PIy8UUDDP2qyklGxC_cgE',
  appSportsNutrition:
    'https://lh3.googleusercontent.com/aida/ALJJyrA4PfFCmSLRGjnyNbEDQWooFWxvoR34dIwkABqlRDzDTwwhJPAYXSciJqQ9bKdnH5Vss2a15k6ZokHNRKZbdCdpySNdqnCpqmlqyQUiuWcFOR0pc-Npt3Lf4qoQPGNIplqLMriYwFTE3sOjHjR9I0L8pbGFrbbAvYM6cyUMzwHB1WCIRM2Y4SDOR70YfHwo1UuO6I0LnoPJdGmfO-BYMUvEaMGD5Ri_1jMU-usFXAXugi_JuyPGWfV2d3SeTIHDqjg',
  appFoodBeverages:
    'https://lh3.googleusercontent.com/aida/ALJJyrBM6s1GB2jcXS9dsATuGfKsIs-yC9t0V6iil6yITB6wbvrK6N9G9-Y8JCqlRWecZvl_LLNRP_tsBkCAg1a5uVJPDu_xCemwd6cqHJjzJzuXtzERq4jaN-CMk_asSUrSoc4D6Nk8CTRXdG_vdd94VPy31CEEruL4272voMC_AU2w_wp991WPTGjnbcBd_GJoi9Bpkh1UPHXQPjzAQq77VSsyNv5jGlItUKTdcP4QKXgMsjfGof91rzuxPWB44jxy',
  appBakeryConfectionery:
    'https://lh3.googleusercontent.com/aida/ALJJyrCjjdHuLPNnMimmcm6v9yREwCFTgd4pR_eg2ht2NridK6HPzWShTsPtc44EBybJBqZadPMfSWBV6VabPQ9p9HWhLLZlUAfbtpjAup3fylrTqpNbAGAhUTfBEBo2Un-7-qEWHcNoX0g_YBpCPOBrQk2FgkFGGkzwcFNIKbJTjSx13cyDA_d6WDmtmFuJ9uosfuDzr8BkAYrG_doquv9uRflD6r9bMzh96E9xxMSbvYNmMDOdN_q7V8jFVzLEd6giE2g7pTg',
};

export const CATEGORIES: Category[] = [
  {
    id: 'amino-acids-sports-nutrition',
    name: 'Amino Acids & Sports Nutrition',
    description: 'Amino acids, creatine and nutritional ingredients for sports nutrition and related formulations.',
    image: '/categories/amino-acids-sports-nutrition.png',
    imageAlt: 'Fine white crystalline amino acid and creatine powder in a ceramic bowl with a wooden scoop',
  },
  {
    id: 'dairy-ingredients',
    name: 'Dairy Ingredients',
    description: 'Dairy-derived powders, lactose and milk proteins for food and nutritional applications.',
    image: '/categories/dairy-ingredients.png',
    imageAlt: 'Creamy white dairy protein powder in a glass bowl beside a glass of milk',
  },
  {
    id: 'whey-proteins-food',
    name: 'Whey Proteins for Food Applications',
    description: 'Whey protein concentrates in different grades for food formulations.',
    image: '/categories/whey-proteins-food-applications.png',
    imageAlt: 'Smooth pale ivory whey protein concentrate powder in a glass bowl',
  },
  {
    id: 'plant-proteins',
    name: 'Plant Proteins',
    description: 'Plant-based and alternative protein ingredients for nutritional and food products.',
    image: '/categories/plant-proteins.png',
    imageAlt: 'Pale golden plant protein powder in a ceramic bowl with dried soybeans and split yellow peas',
  },
  {
    id: 'cocoa-powders',
    name: 'Cocoa Powders',
    description: 'Natural and alkalized cocoa powders available in a range of colours and characteristics.',
    image: '/categories/cocoa-powders.png',
    imageAlt: 'Rich cocoa powder in a glass bowl beside cocoa nibs and a wooden spoon',
  },
  {
    id: 'hydrocolloids-functional-systems',
    name: 'Hydrocolloids & Functional Systems',
    description: 'Ingredients for texture, stabilization, viscosity and other functional food requirements.',
    image: '/categories/hydrocolloids-functional-systems.png',
    imageAlt: 'Hydrocolloid powder in a glass bowl beside clear stabilized gel cubes',
  },
  {
    id: 'functional-active-ingredients',
    name: 'Functional & Active Ingredients',
    description: 'Specialized ingredients for food, beverage and nutritional formulations.',
    image: '/categories/functional-active-ingredients.png',
    imageAlt: 'Botanical grape seed extract powder in a ceramic bowl beside fresh grapes and seeds',
  },
];
export const PRODUCTS: Product[] = [
  // 1. Amino Acids & Sports Nutrition (15)
  {
    id: 'l-leucine',
    name: 'L-Leucine',
    categoryId: 'amino-acids-sports-nutrition',
    description:
      'Essential branched-chain amino acid supplied as a fine powder for sports nutrition, amino acid blends and nutritional formulations.',
    variants: null,
    applications: ['Sports Nutrition', 'Amino Acid Blends', 'Nutraceuticals'],
    characteristics: ['Branched-chain amino acid (BCAA)', 'Powder form'],
    image: '/products/01-l-leucine.png',
    imageAlt: 'L-Leucine fine white powder in a glass bowl with a wooden scoop',
  },
  {
    id: 'l-isoleucine',
    name: 'L-Isoleucine',
    categoryId: 'amino-acids-sports-nutrition',
    description:
      'Essential branched-chain amino acid used in balanced amino acid profiles, sports nutrition powders and nutritional products.',
    variants: null,
    applications: ['Sports Nutrition', 'Amino Acid Blends', 'Nutraceuticals'],
    characteristics: ['Branched-chain amino acid (BCAA)', 'Powder form'],
    image: '/products/02-l-isoleucine.png',
    imageAlt: 'L-Isoleucine fine white powder in a glass bowl with a wooden scoop',
  },
  {
    id: 'l-valine',
    name: 'L-Valine',
    categoryId: 'amino-acids-sports-nutrition',
    description:
      'Essential branched-chain amino acid formulated into sports nutrition blends, protein fortification and dietary supplements.',
    variants: null,
    applications: ['Sports Nutrition', 'Amino Acid Blends', 'Functional Foods'],
    characteristics: ['Branched-chain amino acid (BCAA)', 'Powder form'],
    image: '/products/03-l-valine.png',
    imageAlt: 'L-Valine fine white powder in a glass bowl with a wooden scoop',
  },
  {
    id: 'bcaa-ratios',
    name: 'BCAA (2:1:1 / 4:1:1 / 8:1:1)',
    categoryId: 'amino-acids-sports-nutrition',
    description:
      'Pre-blended branched-chain amino acid combinations combining L-Leucine, L-Isoleucine and L-Valine in multiple standard ratios.',
    variants: '2:1:1 / 4:1:1 / 8:1:1',
    applications: ['Sports Nutrition', 'Ready-to-Mix Beverages', 'Amino Acid Blends'],
    characteristics: ['Available in 2:1:1, 4:1:1 and 8:1:1 ratios', 'Powder form'],
    image: '/products/04-bcaa.png',
    imageAlt: 'BCAA branched-chain amino acid powder in a glass bowl with a wooden scoop',
  },
  {
    id: 'l-glutamine',
    name: 'L-Glutamine',
    categoryId: 'amino-acids-sports-nutrition',
    description:
      'Widely used amino acid ingredient for sports nutrition powders, recovery blends and nutritional food formulations.',
    variants: null,
    applications: ['Sports Nutrition', 'Nutraceuticals', 'Functional Beverages'],
    characteristics: ['Free-form amino acid', 'Fine crystalline powder'],
    image: '/products/05-l-glutamine.png',
    imageAlt: 'L-Glutamine fine crystalline powder in a glass bowl with a wooden scoop',
  },
  {
    id: 'l-citrulline',
    name: 'L-Citrulline',
    categoryId: 'amino-acids-sports-nutrition',
    description:
      'Amino acid ingredient commonly incorporated into pre-workout and sports nutrition powder formulations.',
    variants: null,
    applications: ['Sports Nutrition', 'Amino Acid Blends', 'Functional Beverages'],
    characteristics: ['Free-form amino acid', 'Powder form'],
    image: '/products/06-l-citrulline.png',
    imageAlt: 'L-Citrulline amino acid powder in a glass bowl with a wooden scoop',
  },
  {
    id: 'l-citrulline-dl-malate',
    name: 'L-Citrulline DL-Malate',
    categoryId: 'amino-acids-sports-nutrition',
    description:
      'L-Citrulline combined with DL-Malate for sports nutrition blends and powdered beverage applications.',
    variants: null,
    applications: ['Sports Nutrition', 'Pre-Workout Formulations', 'Beverage Blends'],
    characteristics: ['Citrulline malate salt', 'Powder form'],
    image: '/products/07-l-citrulline-dl-malate.png',
    imageAlt: 'L-Citrulline DL-Malate powder in a glass bowl with a wooden scoop',
  },
  {
    id: 'l-arginine-hcl',
    name: 'L-Arginine HCL',
    categoryId: 'amino-acids-sports-nutrition',
    description:
      'Hydrochloride form of L-Arginine suited for sports nutrition, amino acid complexes and nutritional formulations.',
    variants: null,
    applications: ['Sports Nutrition', 'Nutraceuticals', 'Amino Acid Blends'],
    characteristics: ['Hydrochloride salt form', 'Crystalline powder'],
    image: '/products/08-l-arginine-hcl.png',
    imageAlt: 'L-Arginine HCL crystalline powder in a glass bowl with a wooden scoop',
  },
  {
    id: 'l-carnitine-base-lclt',
    name: 'L-Carnitine Base / L-Carnitine L-Tartrate (LCLT)',
    categoryId: 'amino-acids-sports-nutrition',
    description:
      'L-Carnitine supplied in both Base and L-Tartrate (LCLT) forms for sports nutrition and functional nutritional blends.',
    variants: 'L-Carnitine Base / L-Carnitine L-Tartrate (LCLT)',
    applications: ['Sports Nutrition', 'Nutraceuticals', 'Functional Beverages'],
    characteristics: ['Available in Base and L-Tartrate forms', 'Powder form'],
    image: '/products/09-l-carnitine-base-l-tartrate.png',
    imageAlt: 'L-Carnitine Base and L-Tartrate powder in a glass bowl with a wooden scoop',
  },
  {
    id: 'taurine',
    name: 'Taurine',
    categoryId: 'amino-acids-sports-nutrition',
    description:
      'Amino sulfonic acid ingredient widely used in functional beverages, energy drinks and sports nutrition products.',
    variants: null,
    applications: ['Functional Beverages', 'Sports Nutrition', 'Nutraceuticals'],
    characteristics: ['Crystalline powder', 'Suitable for dry & liquid blends'],
    image: '/products/10-taurine.png',
    imageAlt: 'Taurine crystalline powder in a glass bowl with a wooden scoop',
  },
  {
    id: 'beta-alanine',
    name: 'Beta-Alanine',
    categoryId: 'amino-acids-sports-nutrition',
    description:
      'Non-essential amino acid ingredient used in sports nutrition powders and multi-ingredient performance blends.',
    variants: null,
    applications: ['Sports Nutrition', 'Amino Acid Blends', 'Nutraceuticals'],
    characteristics: ['Fine white crystalline powder', 'Powder form'],
    image: '/products/11-beta-alanine.png',
    imageAlt: 'Beta-Alanine fine white crystalline powder in a glass bowl with a wooden scoop',
  },
  {
    id: 'betaine-anhydrous',
    name: 'Betaine Anhydrous',
    categoryId: 'amino-acids-sports-nutrition',
    description:
      'Anhydrous betaine ingredient used in sports nutrition powders, functional foods and nutritional formulations.',
    variants: null,
    applications: ['Sports Nutrition', 'Functional Foods', 'Nutraceuticals'],
    characteristics: ['Anhydrous crystalline powder', 'Powder form'],
    image: '/products/12-betaine-anhydrous.png',
    imageAlt: 'Betaine Anhydrous crystalline powder in a glass bowl with a wooden scoop',
  },
  {
    id: 'creatine-monohydrate',
    name: 'Creatine Monohydrate',
    categoryId: 'amino-acids-sports-nutrition',
    description:
      'Standard creatine monohydrate powder for sports nutrition formulations, protein blends and standalone creatine products.',
    variants: null,
    applications: ['Sports Nutrition', 'Protein & Amino Blends', 'Nutraceuticals'],
    characteristics: ['Monohydrate form', 'Powder form'],
    image: '/products/13-creatine-monohydrate.png',
    imageAlt: 'Creatine Monohydrate powder in a glass bowl with a wooden scoop',
  },
  {
    id: 'creatine-monohydrate-400-mesh',
    name: 'Creatine Monohydrate 400 Mesh',
    categoryId: 'amino-acids-sports-nutrition',
    description:
      'Ultra-fine 400 mesh milled creatine monohydrate designed for smooth mixing in powdered sports nutrition blends.',
    variants: '400 Mesh',
    applications: ['Sports Nutrition', 'Ready-to-Mix Powders', 'Nutraceuticals'],
    characteristics: ['400 Mesh fine particle size', 'Improved dispersion in liquids'],
    image: '/products/14-creatine-monohydrate-400-mesh.png',
    imageAlt: 'Creatine Monohydrate 400 Mesh ultra-fine powder in a glass bowl with a wooden scoop',
  },
  {
    id: 'solcrea-creatine-ultra-disperse',
    name: 'SolCrea™ Creatine Ultra-Disperse',
    categoryId: 'amino-acids-sports-nutrition',
    description:
      'Specialized ultra-dispersible creatine grade developed for rapid dispersion in water and beverage applications.',
    variants: 'SolCrea™',
    applications: ['Sports Nutrition', 'Ready-to-Mix Beverages', 'Functional Drinks'],
    characteristics: ['Ultra-dispersible grade', 'Formulated for liquid dispersion'],
    image: '/products/15-solcrea-creatine-ultra-disperse.png',
    imageAlt: 'SolCrea Creatine Ultra-Disperse powder in a glass bowl with a wooden scoop',
  },

  // 2. Dairy Ingredients (7)
  {
    id: 'whey-permeate-powder',
    name: 'Whey Permeate Powder',
    categoryId: 'dairy-ingredients',
    description:
      'Dairy-derived powder obtained from whey ultrafiltration, used for bulking, browning and dairy solids in food manufacturing.',
    variants: null,
    applications: ['Bakery & Confectionery', 'Dairy-Based Foods', 'Food Processing'],
    characteristics: ['Dairy solids ingredient', 'Free-flowing powder'],
    image: '/products/16-whey-permeate-powder.png',
    imageAlt: 'Whey Permeate Powder in a glass bowl with a wooden scoop',
  },
  {
    id: 'sweet-whey-powder',
    name: 'Sweet Whey Powder',
    categoryId: 'dairy-ingredients',
    description:
      'Spray-dried sweet whey powder contributing dairy flavour, lactose and functional milk solids to food and beverage products.',
    variants: null,
    applications: ['Bakery & Confectionery', 'Dairy Products', 'Food Processing'],
    characteristics: ['Spray-dried dairy powder', 'Mild dairy flavour'],
    image: '/products/17-sweet-whey-powder.png',
    imageAlt: 'Sweet Whey Powder in a glass bowl with a wooden scoop',
  },
  {
    id: 'demineralized-whey-powder-dwp',
    name: 'Demineralized Whey Powder (DWP)',
    categoryId: 'dairy-ingredients',
    description:
      'Whey powder with reduced mineral content for sensitive dairy, confectionery, nutritional and food formulations.',
    variants: null,
    applications: ['Dairy-Based Foods', 'Nutritional Products', 'Confectionery'],
    characteristics: ['Reduced mineral content', 'Clean dairy profile'],
    image: '/products/18-demineralized-whey-powder.png',
    imageAlt: 'Demineralized Whey Powder (DWP) in a glass bowl with a wooden scoop',
  },
  {
    id: 'lactose-100-200-mesh',
    name: 'Lactose 100/200 Mesh (Food/Pharma Grade)',
    categoryId: 'dairy-ingredients',
    description:
      'Crystalline milk sugar available in 100 and 200 mesh particle sizes for food and pharmaceutical-grade applications.',
    variants: '100 / 200 Mesh (Food / Pharma Grade)',
    applications: ['Food Processing', 'Confectionery', 'Nutraceuticals'],
    characteristics: ['100/200 Mesh particle options', 'Food & Pharma grades'],
    image: '/products/19-lactose-100-200-mesh.png',
    imageAlt: 'Lactose 100/200 Mesh crystalline powder in a glass bowl with a wooden scoop',
  },
  {
    id: 'lactose-bp-usp-ip',
    name: 'Lactose BP / USP / IP',
    categoryId: 'dairy-ingredients',
    description:
      'Pharmacopoeial-grade lactose supplied in accordance with BP, USP and IP standards for regulated formulations.',
    variants: 'BP / USP / IP',
    applications: ['Nutraceuticals', 'Functional Formulations', 'Specialized Powders'],
    characteristics: ['BP / USP / IP grades', 'Fine crystalline powder'],
    image: '/products/20-lactose-bp-usp-ip.png',
    imageAlt: 'Lactose BP / USP / IP fine crystalline powder in a glass bowl with a wooden scoop',
  },
  {
    id: 'milk-protein-concentrate-mpc',
    name: 'Milk Protein Concentrate (MPC)',
    categoryId: 'dairy-ingredients',
    description:
      'Concentrated milk protein retaining natural casein and whey fractions for dairy, beverage and high-protein food formulations.',
    variants: null,
    applications: ['Dairy Beverages', 'Protein-Enriched Foods', 'Sports Nutrition'],
    characteristics: ['Casein & whey protein fraction', 'Neutral dairy profile'],
    image: '/products/21-milk-protein-concentrate.png',
    imageAlt: 'Milk Protein Concentrate (MPC) powder in a glass bowl with a wooden scoop',
  },
  {
    id: 'clear-whey-protein-isolate',
    name: 'Clear Whey Protein Isolate',
    categoryId: 'dairy-ingredients',
    description:
      'Clarified whey protein isolate designed for refreshing, translucent ready-to-mix protein beverages.',
    variants: null,
    applications: ['Functional Beverages', 'Sports Nutrition', 'Clear Protein Drinks'],
    characteristics: ['Translucent in solution', 'Light mouthfeel'],
    image: '/products/22-clear-whey-protein-isolate.png',
    imageAlt: 'Clear Whey Protein Isolate powder in a glass bowl with a wooden scoop',
  },

  // 3. Whey Proteins for Food Applications (4)
  {
    id: 'wpc-35',
    name: 'WPC 35',
    categoryId: 'whey-proteins-food',
    description:
      'Whey protein concentrate standardized for general food processing, bakery, dairy and confectionery applications.',
    variants: null,
    applications: ['Bakery & Confectionery', 'Dairy-Based Foods', 'Food Processing'],
    characteristics: ['Food-grade whey concentrate', 'Functional dairy solids'],
    image: '/products/23-wpc-35.png',
    imageAlt: 'WPC 35 whey protein concentrate powder in a glass bowl with a wooden scoop',
  },
  {
    id: 'wpc-70-instant',
    name: 'WPC 70 Instant',
    categoryId: 'whey-proteins-food',
    description:
      'Instantized whey protein concentrate grade formulated for quick dispersion in beverages and dry-mix foods.',
    variants: 'Instant',
    applications: ['Food & Beverages', 'Nutritional Blends', 'Dairy Beverages'],
    characteristics: ['Instantized for dispersion', 'Neutral dairy taste'],
    image: '/products/24-wpc-70-instant.png',
    imageAlt: 'WPC 70 Instant whey protein concentrate powder in a glass bowl with a wooden scoop',
  },
  {
    id: 'wpc-80-regular',
    name: 'WPC 80 Regular',
    categoryId: 'whey-proteins-food',
    description:
      'High-protein whey concentrate used across protein-enriched foods, dairy applications and nutritional formulations.',
    variants: 'Regular',
    applications: ['Protein-Enriched Foods', 'Sports Nutrition', 'Dairy Formulations'],
    characteristics: ['Regular grade', 'Versatile food formulation use'],
    image: '/products/25-wpc-80-regular.png',
    imageAlt: 'WPC 80 Regular whey protein concentrate powder in a glass bowl with a wooden scoop',
  },
  {
    id: 'wpc-80-high-gel',
    name: 'WPC 80 High Gel',
    categoryId: 'whey-proteins-food',
    description:
      'Whey protein concentrate grade selected for heat-induced gelation, water binding and structural integrity in foods.',
    variants: 'High Gel',
    applications: ['Food Processing', 'Dairy-Based Foods', 'Textured Food Systems'],
    characteristics: ['High gelation functionality', 'Heat-set structural support'],
    image: '/products/26-wpc-80-high-gel.png',
    imageAlt: 'WPC 80 High Gel whey protein concentrate powder in a glass bowl with a wooden scoop',
  },

  // 4. Plant Proteins (5)
  {
    id: 'soya-protein-isolate',
    name: 'Soya Protein Isolate',
    categoryId: 'plant-proteins',
    description:
      'Refined plant protein isolate derived from soy, used in plant-based foods, beverages and nutritional blends.',
    variants: null,
    applications: ['Plant-Based Nutrition', 'Food Processing', 'Protein-Enriched Foods'],
    characteristics: ['Plant-derived protein', 'Emulsification & binding support'],
    image: '/products/27-soya-protein-isolate.png',
    imageAlt: 'Soya Protein Isolate powder in a glass bowl with a wooden scoop',
  },
  {
    id: 'pea-protein-concentrate',
    name: 'Pea Protein Concentrate',
    categoryId: 'plant-proteins',
    description:
      'Plant-based protein concentrate from yellow peas for dairy alternatives, meat alternatives and nutritional powders.',
    variants: null,
    applications: ['Plant-Based Nutrition', 'Dairy Alternatives', 'Nutritional Blends'],
    characteristics: ['Pea-derived protein', 'Suitable for plant-based blends'],
    image: '/products/28-pea-protein-concentrate.png',
    imageAlt: 'Pea Protein Concentrate powder in a glass bowl with a wooden scoop',
  },
  {
    id: 'hydrolyzed-pea-protein-h85',
    name: 'Hydrolyzed Pea Protein H85',
    categoryId: 'plant-proteins',
    description:
      'Enzymatically hydrolyzed pea protein grade offering improved solubility and smooth mouthfeel in beverage and nutrition mixes.',
    variants: 'H85',
    applications: ['Plant-Based Nutrition', 'Functional Beverages', 'Sports Nutrition'],
    characteristics: ['Hydrolyzed plant protein', 'Enhanced dispersion'],
    image: '/products/29-hydrolyzed-pea-protein-h85.png',
    imageAlt: 'Hydrolyzed Pea Protein H85 powder in a glass bowl with a wooden scoop',
  },
  {
    id: 'hydrolyzed-nihpro-protein-isolate',
    name: 'Hydrolyzed NiHPRO® Protein Isolate',
    categoryId: 'plant-proteins',
    description:
      'Specialized hydrolyzed non-dairy protein isolate engineered for clean taste and solubility in nutritional and sports formulations.',
    variants: 'NiHPRO®',
    applications: ['Plant-Based Nutrition', 'Sports Nutrition', 'Functional Beverages'],
    characteristics: ['Hydrolyzed isolate', 'Designed for smooth beverage texture'],
    image: '/products/30-hydrolyzed-nihpro-protein-isolate.png',
    imageAlt: 'Hydrolyzed NiHPRO Protein Isolate powder in a glass bowl with a wooden scoop',
  },
  {
    id: 'yeast-protein',
    name: 'Yeast Protein',
    categoryId: 'plant-proteins',
    description:
      'Fermentation-derived non-animal protein ingredient suitable for alternative protein foods and nutritional formulations.',
    variants: null,
    applications: ['Plant-Based Nutrition', 'Alternative Proteins', 'Functional Foods'],
    characteristics: ['Fermentation-derived protein', 'Non-dairy protein source'],
    image: '/products/31-yeast-protein.png',
    imageAlt: 'Yeast Protein powder in a glass bowl with a wooden scoop',
  },

  // 5. Cocoa Powders (6)
  {
    id: 'natural-cocoa-powder',
    name: 'Natural Cocoa Powder',
    categoryId: 'cocoa-powders',
    description:
      'Unalkalized cocoa powder preserving natural cocoa acidity and classic chocolate aroma for bakery and beverage uses.',
    variants: 'Natural',
    applications: ['Bakery & Confectionery', 'Food & Beverages', 'Desserts'],
    characteristics: ['Unalkalized / natural profile', 'Classic cocoa flavour'],
    image: '/products/32-natural-cocoa-powder.png',
    imageAlt: 'Natural Cocoa Powder in a glass bowl with a wooden scoop',
  },
  {
    id: 'alkalized-cocoa-powder-light-brown',
    name: 'Alkalized Cocoa Powder (Light Brown)',
    categoryId: 'cocoa-powders',
    description:
      'Dutch-processed cocoa powder with a light warm brown hue and smooth, mellow cocoa flavour.',
    variants: 'Light Brown',
    applications: ['Bakery & Confectionery', 'Dairy Beverages', 'Fillings & Desserts'],
    characteristics: ['Alkalized (Dutch-processed)', 'Light brown colour'],
    image: '/products/33-alkalized-cocoa-powder-light-brown.png',
    imageAlt: 'Alkalized Cocoa Powder (Light Brown) in a glass bowl with a wooden scoop',
  },
  {
    id: 'alkalized-cocoa-powder-medium-brown',
    name: 'Alkalized Cocoa Powder (Medium Brown)',
    categoryId: 'cocoa-powders',
    description:
      'Balanced alkalized cocoa powder offering medium brown colour and versatile chocolate notes across food applications.',
    variants: 'Medium Brown',
    applications: ['Bakery & Confectionery', 'Beverages', 'Nutritional Powders'],
    characteristics: ['Alkalized (Dutch-processed)', 'Medium brown colour'],
    image: '/products/34-alkalized-cocoa-powder-medium-brown.png',
    imageAlt: 'Alkalized Cocoa Powder (Medium Brown) in a glass bowl with a wooden scoop',
  },
  {
    id: 'alkalized-cocoa-powder-dark-brown',
    name: 'Alkalized Cocoa Powder (Dark Brown)',
    categoryId: 'cocoa-powders',
    description:
      'Deeply alkalized cocoa powder delivering rich dark brown colour and rounded cocoa character.',
    variants: 'Dark Brown',
    applications: ['Bakery & Confectionery', 'Ice Cream & Dairy', 'Coatings & Fillings'],
    characteristics: ['Alkalized (Dutch-processed)', 'Dark brown colour'],
    image: '/products/35-alkalized-cocoa-powder-dark-brown.png',
    imageAlt: 'Alkalized Cocoa Powder (Dark Brown) in a glass bowl with a wooden scoop',
  },
  {
    id: 'alkalized-cocoa-powder-black',
    name: 'Alkalized Cocoa Powder (Black)',
    categoryId: 'cocoa-powders',
    description:
      'Intensely alkalized cocoa powder formulated for deep black visual appearance in biscuits, cookies and confectionery.',
    variants: 'Black',
    applications: ['Bakery & Confectionery', 'Biscuits & Cookies', 'Desserts'],
    characteristics: ['Heavily alkalized', 'Deep black colour'],
    image: '/products/36-alkalized-cocoa-powder-black.png',
    imageAlt: 'Alkalized Cocoa Powder (Black) in a glass bowl with a wooden scoop',
  },
  {
    id: 'high-fat-alkalized-cocoa-powder-reddish-brown',
    name: 'High-Fat Alkalized Cocoa Powder (Reddish Brown)',
    categoryId: 'cocoa-powders',
    description:
      'High-fat alkalized cocoa powder with a rich reddish-brown tone and fuller mouthfeel for premium bakery and confectionery.',
    variants: 'High-Fat / Reddish Brown',
    applications: ['Bakery & Confectionery', 'Gourmet Desserts', 'Fillings & Ganache'],
    characteristics: ['High-fat alkalized grade', 'Reddish-brown hue'],
    image: '/products/37-high-fat-alkalized-cocoa-powder-reddish-brown.png',
    imageAlt: 'High-Fat Alkalized Cocoa Powder (Reddish Brown) in a glass bowl with a wooden scoop',
  },

  // 6. Hydrocolloids & Functional Systems (5)
  {
    id: 'pectin-e440',
    name: 'Pectin (E440)',
    categoryId: 'hydrocolloids-functional-systems',
    description:
      'Plant-derived hydrocolloid (E440) used for gelling, thickening and stabilization in fruit preparations, beverages and confectionery.',
    variants: 'E440',
    applications: ['Food Texture & Stabilization', 'Bakery & Confectionery', 'Beverages'],
    characteristics: ['Gelling & stabilizing agent', 'Plant-derived hydrocolloid'],
    image: '/products/38-pectin-e440.png',
    imageAlt: 'Pectin (E440) hydrocolloid powder in a glass bowl with a wooden scoop',
  },
  {
    id: 'carrageenan-gum',
    name: 'Carrageenan Gum',
    categoryId: 'hydrocolloids-functional-systems',
    description:
      'Seaweed-derived hydrocolloid widely used for protein suspension, dairy stabilization and texture control.',
    variants: null,
    applications: ['Dairy & Dairy Alternatives', 'Food Texture & Stabilization', 'Desserts'],
    characteristics: ['Suspension & gelling system', 'Dairy & plant-milk compatible'],
    image: '/products/39-carrageenan-gum.png',
    imageAlt: 'Carrageenan Gum powder in a glass bowl with a wooden scoop',
  },
  {
    id: 'gellan-gum',
    name: 'Gellan Gum',
    categoryId: 'hydrocolloids-functional-systems',
    description:
      'Fermentation-derived hydrocolloid providing efficient particle suspension and fluid gel networks at low usage levels.',
    variants: null,
    applications: ['Food Texture & Stabilization', 'Dairy Alternatives', 'Functional Beverages'],
    characteristics: ['Suspension & gelation', 'Effective at low concentrations'],
    image: '/products/40-gellan-gum.png',
    imageAlt: 'Gellan Gum powder in a glass bowl with a wooden scoop',
  },
  {
    id: 'citrus-fiber',
    name: 'Citrus Fiber',
    categoryId: 'hydrocolloids-functional-systems',
    description:
      'Natural citrus-derived dietary fiber providing water binding, viscosity management and texture support in clean-label foods.',
    variants: null,
    applications: ['Food Texture & Stabilization', 'Bakery & Confectionery', 'Plant-Based Nutrition'],
    characteristics: ['Water-binding dietary fiber', 'Texturizing ingredient'],
    image: '/products/41-citrus-fiber.png',
    imageAlt: 'Citrus Fiber dietary fiber powder in a glass bowl with a wooden scoop',
  },
  {
    id: 'modified-tapioca-starch',
    name: 'Modified Tapioca Starch',
    categoryId: 'hydrocolloids-functional-systems',
    description:
      'Modified cassava-based starch designed for viscosity stability, freeze-thaw resilience and smooth mouthfeel in processed foods.',
    variants: null,
    applications: ['Food Texture & Stabilization', 'Sauces & Fillings', 'Bakery'],
    characteristics: ['Viscosity & process stability', 'Neutral flavour'],
    image: '/products/42-modified-tapioca-starch.png',
    imageAlt: 'Modified Tapioca Starch powder in a glass bowl with a wooden scoop',
  },

  // 7. Functional & Active Ingredients (3)
  {
    id: 'caffeine-anhydrous',
    name: 'Caffeine Anhydrous',
    categoryId: 'functional-active-ingredients',
    description:
      'Pure anhydrous caffeine powder used in sports nutrition pre-workouts, energy beverages and functional formulations.',
    variants: 'Anhydrous',
    applications: ['Sports Nutrition', 'Functional Beverages', 'Nutraceuticals'],
    characteristics: ['Anhydrous crystalline powder', 'Consistent formulation dosing'],
    image: '/products/43-caffeine-anhydrous.png',
    imageAlt: 'Caffeine Anhydrous crystalline powder in a glass bowl with a wooden scoop',
  },
  {
    id: 'sucralose',
    name: 'Sucralose',
    categoryId: 'functional-active-ingredients',
    description:
      'High-intensity sweetener used across protein powders, beverages, dairy products and sugar-reduced food formulations.',
    variants: null,
    applications: ['Sports Nutrition', 'Food & Beverages', 'Dairy & Confectionery'],
    characteristics: ['High-intensity sweetener', 'Heat & pH stable'],
    image: '/products/44-sucralose.png',
    imageAlt: 'Sucralose high-intensity sweetener powder in a glass bowl with a wooden scoop',
  },
  {
    id: 'grape-seed-extract',
    name: 'Grape Seed Extract',
    categoryId: 'functional-active-ingredients',
    description:
      'Botanical extract powder used in nutraceuticals, functional foods and specialized nutritional ingredient blends.',
    variants: null,
    applications: ['Nutraceuticals & Functional Foods', 'Dietary Blends', 'Functional Beverages'],
    characteristics: ['Botanical extract powder', 'Polyphenol-rich source'],
    image: '/products/45-grape-seed-extract.png',
    imageAlt: 'Grape Seed Extract botanical powder in a glass bowl with a wooden scoop',
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'food-processing',
    name: 'Food Processing',
    description: 'Functional proteins, dairy solids and texturizers for commercial food production.',
  },
  {
    id: 'dairy-alternatives',
    name: 'Dairy & Dairy Alternatives',
    description: 'Milk proteins, whey fractions, plant proteins and stabilizers for dairy and alternative lines.',
  },
  {
    id: 'sports-nutrition',
    name: 'Sports Nutrition',
    description: 'Amino acids, creatine grades, whey proteins and hydrolyzed protein isolates.',
  },
  {
    id: 'nutraceuticals',
    name: 'Nutraceuticals',
    description: 'Pharmacopoeial lactose, amino acids and botanical extracts for nutritional blends.',
  },
  {
    id: 'bakery-confectionery',
    name: 'Bakery & Confectionery',
    description: 'Natural and alkalized cocoa powders, whey solids and functional starches.',
  },
  {
    id: 'food-beverage',
    name: 'Food & Beverage',
    description: 'Dispersible proteins, sweeteners, cocoa and stabilization systems for beverages.',
  },
  {
    id: 'plant-based-nutrition',
    name: 'Plant-Based Nutrition',
    description: 'Pea, soy, hydrolyzed and fermentation-derived proteins for non-dairy products.',
  },
  {
    id: 'functional-foods',
    name: 'Functional Foods',
    description: 'Targeted functional systems, fibers and active ingredients for modern formulations.',
  },
];

export const APPLICATION_AREAS: ApplicationArea[] = [
  {
    number: '01',
    title: 'Sports Nutrition',
    description:
      'Ingredients suited for powdered blends, ready-to-mix drinks and sports nutrition formulations.',
    items: ['Protein powders', 'Amino acid blends', 'Sports nutrition formulations'],
    categories: [
      { id: 'amino-acids-sports-nutrition', label: 'Amino Acids & Sports Nutrition' },
      { id: 'whey-proteins-food', label: 'Whey Proteins' },
      { id: 'plant-proteins', label: 'Plant Proteins' },
    ],
    image: BRAND_IMAGES.appSportsNutrition,
    imageAlt: 'Protein drink shaker beside fine white amino acid powder in a ceramic bowl',
  },
  {
    number: '02',
    title: 'Dairy & Dairy Alternatives',
    description:
      'Milk-derived solids, concentrated proteins and plant-based alternatives supported by stabilization systems.',
    items: ['Dairy beverages', 'Dairy-based foods', 'Alternative protein products'],
    categories: [
      { id: 'dairy-ingredients', label: 'Dairy Ingredients' },
      { id: 'whey-proteins-food', label: 'Whey Proteins' },
      { id: 'plant-proteins', label: 'Plant Proteins' },
      { id: 'hydrocolloids-functional-systems', label: 'Hydrocolloids' },
    ],
    image: CATEGORIES[1].image,
    imageAlt: 'Dairy protein powder and lactose crystals beside fresh milk',
    reverse: true,
  },
  {
    number: '03',
    title: 'Food & Beverages',
    description:
      'Versatile protein, dairy and functional ingredients for beverage systems and protein-enriched food lines.',
    items: ['Beverage formulations', 'Protein-enriched foods', 'Nutritional products'],
    categories: [
      { id: 'whey-proteins-food', label: 'Whey Proteins' },
      { id: 'dairy-ingredients', label: 'Dairy Ingredients' },
      { id: 'plant-proteins', label: 'Plant Proteins' },
      { id: 'functional-active-ingredients', label: 'Functional Ingredients' },
    ],
    image: BRAND_IMAGES.appFoodBeverages,
    imageAlt: 'Chilled creamy nutritional beverage beside a bowl of fortification powder',
  },
  {
    number: '04',
    title: 'Bakery & Confectionery',
    description:
      'Natural and alkalized cocoa powders, dairy powders and functional texturizers for baked goods and confections.',
    items: ['Chocolate-flavoured products', 'Bakery formulations', 'Cocoa-based foods', 'Fillings and desserts'],
    categories: [
      { id: 'cocoa-powders', label: 'Cocoa Powders' },
      { id: 'dairy-ingredients', label: 'Dairy Ingredients' },
      { id: 'hydrocolloids-functional-systems', label: 'Hydrocolloids' },
    ],
    image: BRAND_IMAGES.appBakeryConfectionery,
    imageAlt: 'Dark chocolate ganache, cocoa-dusted truffles and fine alkalized cocoa powder',
    reverse: true,
  },
  {
    number: '05',
    title: 'Plant-Based Nutrition',
    description:
      'Non-dairy protein concentrates, hydrolyzed plant proteins and hydrocolloids for plant-forward formulations.',
    items: ['Plant protein foods', 'Alternative protein products', 'Nutritional blends'],
    categories: [
      { id: 'plant-proteins', label: 'Plant Proteins' },
      { id: 'hydrocolloids-functional-systems', label: 'Hydrocolloids' },
    ],
    image: CATEGORIES[3].image,
    imageAlt: 'Plant protein powder in a ceramic bowl with dried yellow split peas and soybeans',
  },
  {
    number: '06',
    title: 'Nutraceuticals & Functional Foods',
    description:
      'Amino acids, botanical extracts and specialized active ingredients for nutritional and functional food blends.',
    items: ['Nutritional ingredient blends', 'Functional food products', 'Nutraceutical formulations'],
    categories: [
      { id: 'amino-acids-sports-nutrition', label: 'Amino Acids & Sports Nutrition' },
      { id: 'functional-active-ingredients', label: 'Functional & Active Ingredients' },
    ],
    image: CATEGORIES[6].image,
    imageAlt: 'Grape seed extract powder and functional crystalline powders in porcelain dishes',
    reverse: true,
  },
  {
    number: '07',
    title: 'Food Texture & Stabilization',
    description:
      'Hydrocolloids, fibers and modified starches supporting viscosity control, suspension and structural stability.',
    items: ['Texture modification', 'Viscosity management', 'Stabilization', 'Functional ingredient systems'],
    categories: [{ id: 'hydrocolloids-functional-systems', label: 'Hydrocolloids & Functional Systems' }],
    image: CATEGORIES[5].image,
    imageAlt: 'Botanical hydrocolloid powder beside a glass beaker showing stabilized gel texture',
  },
];

export const BUSINESS_FOCUS_HOME = [
  {
    title: 'Diverse ingredient portfolio',
    description:
      'A broad range spanning amino acids, dairy and whey proteins, plant proteins, cocoa powders, hydrocolloids and functional actives.',
  },
  {
    title: 'Application-focused product selection',
    description:
      'Ingredients organized by functional role and end-use sector to help formulators and procurement teams locate suitable grades.',
  },
  {
    title: 'Ingredient sourcing and availability',
    description:
      'Direct discussions on current stock, grade options and lead times tailored to your manufacturing schedule.',
  },
  {
    title: 'Product information and specifications',
    description:
      'Relevant product information and grade details shared directly upon request for your evaluation and formulation needs.',
  },
];

export const BUSINESS_FOCUS_ABOUT = [
  {
    title: 'Ingredient Portfolio Overview',
    description:
      'Our catalogue brings together 45 ingredients across seven focused categories, covering core nutritional actives, dairy and plant proteins, cocoa powders in multiple alkalization levels, and hydrocolloids for texture and stability.',
  },
  {
    title: 'Understanding Formulation Requirements',
    description:
      'Different applications call for specific particle sizes, dispersibility, gelation or colour profiles. We focus on understanding your end-product requirements so relevant grades and product information can be discussed directly.',
  },
  {
    title: 'Industries Served',
    description:
      'Our ingredient portfolio supports food processing, dairy and dairy alternatives, sports nutrition, nutraceuticals, bakery and confectionery, food and beverage, plant-based nutrition, and functional foods.',
  },
  {
    title: 'Direct, Transparent Communication',
    description:
      'Buyers can review our complete product list openly without registration or forms, and reach Narmada Exim directly by WhatsApp, email or phone to request product specifications and discuss availability.',
  },
];

export function getCategoryById(id: string): Category | undefined {
  return CATEGORIES.find((c) => c.id === id);
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getProductsByCategory(categoryId: string): Product[] {
  return PRODUCTS.filter((p) => p.categoryId === categoryId);
}
