import type { ContentImage, Testimonial } from './content-types';

// The Water 101 journey, in reading order. Every article belongs to one step.
export const articleStages = [
  {
    id: 'know',
    title: 'Know your water',
    description:
      'What’s in your water, where it comes from, and the signs that something’s off.',
  },
  {
    id: 'how',
    title: 'See how each fix works',
    description:
      'Plain-language explanations of the systems we install, and the problem each one is built for.',
  },
  {
    id: 'choose',
    title: 'Choose the right setup',
    description:
      'How to decide between systems, and when one isn’t enough.',
  },
  {
    id: 'maintain',
    title: 'Keep it working',
    description: 'What a system needs after it’s installed.',
  },
] as const;

export type ArticleStage = (typeof articleStages)[number]['id'];

export interface ArticleBlock {
  // The direct answer to the article's question, shown as a highlighted
  // callout labeled "The short answer". Keep it first in the body.
  answer?: string;
  heading?: string;
  paragraph?: string;
  list?: string[];
  image?: ContentImage;
}

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  stage: ArticleStage;
  body: ArticleBlock[];
  // Service slugs (services-data.ts) linked as "The system behind this article".
  relatedServices?: string[];
  // Real customer reviews. Hidden when absent or empty.
  testimonials?: Testimonial[];
}

// The garage install photo shows an air-draw iron filter, a softener with its
// salt tank, a sediment filter, and a UV light. Several articles point at
// different parts of it.
function installPhoto(caption: string, alt: string): ContentImage {
  return { src: '/images/system-whole-house.jpg', alt, caption };
}

export const articles: Article[] = [
  {
    slug: 'city-water-vs-well-water',
    title: 'City Water vs. Well Water: What’s the Difference?',
    excerpt:
      'They come from different places, carry different problems, and need different solutions. Here’s how to think about yours.',
    category: 'Basics',
    stage: 'know',
    relatedServices: ['whole-house-filtration', 'iron-removal', 'uv-lights'],
    body: [
      {
        paragraph:
          'Before we get into the differences, the foundation: all water starts in the ground. Every drop you drink, whether it came from a city treatment plant or a well in your own yard, originated as groundwater. City water is, in a sense, well water that’s been treated with chemicals on its way to you.',
      },
      { heading: 'City water: treated with chemicals' },
      {
        paragraph:
          'Municipal water is treated to kill bacteria and stop disease, usually with chlorine or chloramine. That treatment is doing important work. But the chemicals don’t disappear once they’ve done the job. They come right through your tap. Chlorine also reacts with naturally occurring organics in the water to form disinfection byproducts (DBPs) like trihalomethanes, which some studies link to long-term health concerns.',
      },
      {
        paragraph:
          'On top of that, city water travels miles of pipes to reach your home. Older pipes can pick up sediment, rust, or even traces of lead. The treatment plant doesn’t control that part.',
      },
      { heading: 'Well water: yours alone' },
      {
        paragraph:
          'A private well taps directly into groundwater under your property. No one is testing it but you. What’s in the soil and the local watershed is what’s in your water.',
      },
      {
        paragraph: 'Common well water issues:',
      },
      {
        list: [
          'Hardness (calcium and magnesium) that scales pipes and dries skin',
          'Iron and manganese that stain sinks, laundry, and porcelain',
          'Sulfur (hydrogen sulfide) that smells like rotten eggs',
          'Bacterial contamination, especially after heavy rain or flooding',
          'Pesticide and herbicide runoff from nearby agriculture',
        ],
      },
      { heading: 'How to choose a filter' },
      {
        paragraph:
          'The short answer: test first. The longer answer: a city home and a well home almost always need different setups. A catalytic carbon filter is great for chlorine, which makes it the right call for most city homes, but it’s seldom the answer for well water dealing with iron staining. A reverse-osmosis system handles dissolved solids at a .0005 micron removal rating, but you don’t need one if your TDS reading is already low.',
      },
      {
        paragraph:
          'The right system is the one your test result points to. Anything else is a guess.',
      },
    ],
  },
  {
    slug: '7-signs-your-water-needs-testing',
    title: '7 Signs Your Water Needs Testing',
    excerpt:
      'Clear water and no off-taste don’t mean safe water. Here are the everyday signs that mean it’s time to test, and the invisible reasons it’s worth testing even when nothing seems wrong.',
    category: 'Diagnostics',
    stage: 'know',
    relatedServices: ['water-softeners', 'iron-removal', 'whole-house-filtration'],
    body: [
      {
        paragraph:
          'Here’s the honest answer up front: everyone can benefit from a water filtration system. Just because your water is clear and has no strange "off" taste doesn’t mean it’s completely safe to drink.',
      },
      {
        paragraph:
          'Some of the most concerning contaminants, Arsenic and Radon, for example, are tasteless and clear to the human eye. You won’t notice them. That’s why we always recommend testing your water first.',
      },
      {
        paragraph:
          'Even so, there are everyday signs that make testing more urgent. If you notice any of these, give us a call.',
      },
      { heading: '1. Spots on glassware and dishes' },
      {
        paragraph:
          'White spots after the dishwasher cycle mean hardness, calcium and magnesium left behind when water evaporates.',
      },
      { heading: '2. Soap that won’t lather' },
      {
        paragraph:
          'Hard water reacts with soap and prevents it from foaming. If you use more shampoo than you used to, your water may have changed.',
      },
      { heading: '3. Orange or brown staining' },
      {
        paragraph:
          'Iron, common in well water, leaves rust-colored marks on toilets, tubs, and laundry.',
      },
      { heading: '4. A pool-water smell' },
      {
        paragraph:
          'Strong chlorine smell at the tap means high disinfection levels, usually a city water issue, sometimes seasonal.',
      },
      { heading: '5. A rotten-egg smell' },
      {
        paragraph:
          'Hydrogen sulfide. Common in well water. Often gets worse over time. Treatable, but it needs the right system.',
      },
      { heading: '6. Water that tastes "off"' },
      {
        paragraph:
          'Metallic, salty, earthy, or flat tastes all mean something. Your tongue isn’t wrong.',
      },
      { heading: '7. New skin or hair irritation' },
      {
        paragraph:
          'If your skin gets dry or your hair gets brittle after a shower, water quality is usually the culprit. Chlorine and hardness both contribute.',
      },
    ],
  },
  {
    slug: 'how-reverse-osmosis-actually-works',
    title: 'How a Reverse Osmosis System Actually Works',
    excerpt:
      'The actual physics, explained simply, plus why Filter Tech pairs every RO unit with a post-alkaline cartridge.',
    category: 'How It Works',
    stage: 'how',
    relatedServices: ['reverse-osmosis'],
    body: [
      {
        paragraph:
          'Reverse osmosis is the deepest filtration technology used in homes. The membrane works at a .0005 micron removal rating, fine enough to pull out things ordinary filters can’t touch, including dissolved salts, metals, and many pharmaceutical residues. Here’s the simple version.',
      },
      { heading: 'Start with osmosis' },
      {
        paragraph:
          'Osmosis is what plants do. Water naturally moves through a thin membrane from a low-mineral side to a high-mineral side, trying to balance the two. It’s a one-way trip in nature.',
      },
      { heading: 'Now reverse it' },
      {
        paragraph:
          'An RO system uses your home’s water pressure to push water the wrong way through that membrane, from the dirty side to the clean side. The membrane is fine enough that water molecules pass through, but most contaminants are too big and get left behind.',
      },
      { heading: 'The full stack' },
      {
        paragraph:
          'A real-world RO system has multiple stages, because the membrane is delicate and needs protection on both sides. A typical Filter Tech setup:',
      },
      {
        list: [
          'Sediment pre-filter, keeps grit out of the membrane',
          'Carbon pre-filter, strips chlorine that would damage the membrane',
          'RO membrane, .0005 micron removal rating, the deep filtration step',
          'Storage tank, holds clean water for instant use',
          'Carbon post-filter, final polish before the faucet',
          'Post-alkaline cartridge, adds calcium and magnesium back for taste and balanced pH',
        ],
      },
      { heading: 'What it removes, and what it doesn’t' },
      {
        paragraph:
          'RO removes the vast majority of total dissolved solids: salts, lead, fluoride, nitrates, arsenic, and many other contaminants. It does not sterilize water, pre-treatment is still needed for bacterial concerns.',
      },
      {
        paragraph:
          'Because the membrane strips minerals out along with everything else, Filter Tech includes a post-alkaline cartridge with our RO unit by default. It puts the healthy minerals, calcium and magnesium, back in after filtration, so you get pure water with the taste and pH balance of spring water. No flatness, no chemicals added.',
      },
    ],
  },
  {
    slug: 'why-annual-maintenance-matters',
    title: 'Why Annual Maintenance Matters',
    excerpt:
      'A filter that isn’t maintained eventually slows down, and in some cases starts letting contaminants back through. Service isn’t optional.',
    category: 'Maintenance',
    stage: 'maintain',
    body: [
      {
        paragraph:
          'To maintain efficiency, every filter system should be checked and serviced annually. That’s the rule. A water filter does one job: it traps things you don’t want in your water. Every gallon you use pushes more contaminants into that trap. Eventually it fills up.',
      },
      { heading: 'A full filter doesn’t fail loudly' },
      {
        paragraph:
          'There’s no warning light. Pressure stays close to the same. The water still looks clear. There are a few warning signs, low pressure, return of staining, but usually a filter that isn’t serviced will just slowly stop working. And in some cases, a saturated filter can start letting contaminants back through.',
      },
      { heading: 'What annual service actually includes' },
      {
        list: [
          'Replacing cartridges before they’re overloaded',
          'Inspecting valves, programming, and O-rings for slow leaks or drift',
          'Grabbing a sample of finished water to test efficiency',
          'Checking pressure and flow rates against the install baseline',
        ],
      },
      { heading: 'The cost of skipping it' },
      {
        paragraph:
          'Beyond the obvious, drinking water that isn’t being filtered, neglected systems can develop microbial growth in saturated carbon, mineral buildup that cracks housings, or pressure issues that damage downstream appliances. Annual service costs a fraction of a replacement system.',
      },
    ],
  },
  {
    slug: 'whole-house-vs-point-of-use',
    title: 'Whole-House vs. Point-of-Use: Which Do You Need?',
    excerpt:
      'They solve different problems. Every house benefits from at least one. Most end up choosing both.',
    category: 'Buying Guide',
    stage: 'choose',
    relatedServices: ['whole-house-filtration', 'reverse-osmosis', 'hydrogen-systems'],
    body: [
      {
        paragraph:
          'The honest answer is yes, to both. Whole-house systems and point-of-use systems solve different problems. Every house can benefit from at least one of them. And most houses, once they think about it, end up choosing both to ensure the cleanest and safest water possible.',
      },
      { heading: 'Whole-house systems' },
      {
        paragraph:
          'A whole-house (point-of-entry) filter installs on the main water line as it enters your home. Every faucet, shower, and appliance downstream gets filtered water.',
      },
      {
        paragraph: 'Best for:',
      },
      {
        list: [
          'Iron staining or sulfur smells throughout the house',
          'Chlorine removal at every faucet and shower',
          'Sediment that affects laundry and appliances',
          'Hardness that scales fixtures and water heaters',
        ],
      },
      { heading: 'Point-of-use systems' },
      {
        paragraph:
          'A point-of-use system filters at a single tap, usually the kitchen sink. Drinking water systems, reverse osmosis units, and alkaline-hydrogen systems are all point-of-use.',
      },
      {
        paragraph: 'Best for:',
      },
      {
        list: [
          'Removing specific contaminants, lead, chlorine, arsenic, nitrates',
          'Polishing the water you drink and cook with',
          'Lower cost per gallon compared to bottled water',
          'Households without a whole-house budget yet',
        ],
      },
      { heading: 'The combination' },
      {
        paragraph:
          'In most homes, the best result comes from running both. The whole-house unit handles the bulk problems at the main line and protects the point-of-use system from getting overloaded. The point-of-use system polishes the kitchen tap and tackles the contaminants the whole-house unit can’t reach. Together, that’s the cleanest, safest water this side of the source.',
      },
    ],
  },
  {
    slug: 'chlorine-and-hardness-most-common-water-problems',
    title: 'Chlorine & Hardness: The Two Most Common Problems in Your Water',
    excerpt:
      'Most of the water problems we see come down to two things. Here’s what chlorine and hardness do, how to spot them, and how a water filter system handles each one.',
    category: 'Basics',
    stage: 'know',
    relatedServices: ['whole-house-filtration', 'water-softeners'],
    body: [
      {
        answer:
          'Chlorine and hardness are the two problems we find most often, and they need two different fixes. Chlorine comes from city water treatment. Hardness comes from minerals in the ground. A carbon filter handles chlorine. A water softener handles hardness. Plenty of homes have both.',
      },
      { heading: 'Why is there chlorine in my water?' },
      {
        paragraph:
          'Cities add chlorine, or a longer-lasting version called chloramine, to kill bacteria before the water travels through miles of pipe to your house. That job matters. The catch is that the chlorine is still in the water when it reaches your tap.',
      },
      {
        paragraph:
          'You can usually tell. Chlorine gives water a pool smell and a chemical taste, and it dries out skin and hair in the shower. It can also react with natural material in the water to form byproducts like trihalomethanes (THMs), which you can’t taste at all.',
      },
      { heading: 'What is hard water?' },
      {
        paragraph:
          'Hard water has a lot of dissolved calcium and magnesium. Rainwater picks these minerals up as it soaks through rock and soil. City water and well water can both be hard. It depends on where your water comes from.',
      },
      { paragraph: 'Signs of hard water:' },
      {
        list: [
          'White spots on dishes and glasses',
          'Crusty white buildup on faucets and showerheads',
          'Soap and shampoo that won’t lather',
          'Dry, itchy skin and dull hair after a shower',
          'A water heater that works harder and wears out sooner',
        ],
      },
      { heading: 'How do you remove chlorine?' },
      {
        paragraph:
          'With catalytic carbon. A whole house water filter with catalytic carbon removes chlorine and chloramine at the main line, so every faucet and shower gets the benefit. It also improves taste and smell, and it reduces many of the byproducts chlorine leaves behind.',
      },
      { heading: 'How do you fix hard water?' },
      {
        paragraph:
          'With a water softener. It trades the calcium and magnesium for a small amount of sodium, so scale stops forming. If you’d rather not use salt, a salt-free conditioner changes the hardness so it doesn’t stick to your pipes and fixtures.',
      },
      { heading: 'What if I have both?' },
      {
        paragraph:
          'Then you’d want both: a carbon filter for the chlorine and a softener for the hardness. It’s a common setup for homes on city water. The only way to know what your home needs is to test the water, and that test is free.',
      },
    ],
  },
  {
    slug: 'how-an-air-draw-iron-removal-system-works',
    title: 'How an Air-Draw (Iron Removal) System Actually Works',
    excerpt:
      'Orange stains, a metallic taste, a rotten-egg smell. Here’s how an air-draw system uses plain air to take iron and sulfur out of well water, with no chemicals.',
    category: 'How It Works',
    stage: 'how',
    relatedServices: ['iron-removal'],
    body: [
      {
        answer:
          'An air-draw system keeps a pocket of air at the top of a tank. As well water passes through that air, the iron in it turns solid, gets trapped in a filter bed, and is flushed down the drain on a schedule. No chemicals are involved.',
      },
      { heading: 'Why iron is hard to catch' },
      {
        paragraph:
          'Iron in well water is usually dissolved. It comes out of the tap clear, so an ordinary filter can’t catch it. Then it meets the air in your sink or toilet, turns into rust, and leaves orange and brown stains. To filter iron out, you first have to turn it solid. That’s the whole idea behind an air-draw system.',
      },
      {
        image: {
          src: '/images/product-aio-airdraw.jpg',
          alt: 'The AIO Airdraw System, a black filter tank with a Nelsen digital control valve',
          caption: 'The AIO Airdraw System, the air-draw iron filter we install',
        },
      },
      { heading: 'Step 1: Air turns the iron solid' },
      {
        paragraph:
          'The top of the tank holds a pocket of air. Water from your well flows through it, and oxygen reacts with the dissolved iron, turning it into tiny solid particles. This is called oxidation. It works on manganese, and on hydrogen sulfide (the rotten-egg smell), too.',
      },
      { heading: 'Step 2: The filter bed traps it' },
      {
        paragraph:
          'Below the air pocket is a bed of filter media. The solid particles get caught there, and clean water continues on to the rest of your home.',
      },
      { heading: 'Step 3: Backwash and recharge' },
      {
        paragraph:
          'On a schedule, usually in the middle of the night, the system backwashes. It reverses the flow to rinse the trapped iron down the drain. At the end of the cycle it draws in fresh air to rebuild the air pocket, and it’s ready to go again.',
      },
      { heading: 'Why use air instead of chemicals?' },
      {
        paragraph:
          'Other iron filters use chlorine or potassium permanganate to do the same job, and those have to be bought, stored, and refilled. An air-draw system uses air, so there’s nothing to add. Your test results still matter. The amount of iron and your water’s pH both affect how well any iron filter works, which is why we size it from a lab test.',
      },
      { heading: 'Signs you might need one' },
      {
        list: [
          'Orange, red, or brown stains in sinks, toilets, and tubs',
          'Laundry that comes out dingy or stained',
          'A metallic taste in your water',
          'A rotten-egg smell',
          'Black or dark brown stains, which point to manganese',
        ],
      },
    ],
  },
  {
    slug: 'how-a-water-softener-actually-works',
    title: 'How a Traditional Water Softener Actually Works',
    excerpt:
      'Resin beads, a salt tank, and a simple trade. Here’s what happens inside a water softener, and why it ends spots, scale, and soap that won’t lather.',
    category: 'How It Works',
    stage: 'how',
    relatedServices: ['water-softeners'],
    body: [
      {
        answer:
          'A water softener pulls calcium and magnesium out of your water and trades them for a small amount of sodium. The trade happens on thousands of tiny resin beads inside the tank. A salt tank next to it recharges those beads so they can keep working.',
      },
      {
        image: {
          src: '/images/product-traditional-softener.jpg',
          alt: 'The Traditional Softener System: a black resin tank with a Nelsen digital control valve beside its salt tank',
          caption: 'The Traditional Softener System: the resin tank, with its salt tank beside it',
        },
      },
      { heading: 'What’s inside a softener' },
      {
        paragraph:
          'A traditional softener has two parts. The tall tank is full of resin, small plastic beads that carry a sodium charge. The shorter tank beside it is the salt tank, also called the brine tank. On top of the tall tank sits the control valve, the brain of the system.',
      },
      { heading: 'Step 1: The trade' },
      {
        paragraph:
          'Hard water flows down through the resin. Calcium and magnesium are pulled to the beads more strongly than sodium is, so they stick, and the beads release sodium in their place. This trade is called ion exchange. The water that comes out the bottom is soft.',
      },
      { heading: 'Step 2: The recharge' },
      {
        paragraph:
          'After enough water, the beads are covered in hardness and can’t hold any more. So the softener regenerates. It draws salty water from the salt tank and rinses it through the resin. The heavy dose of sodium knocks the calcium and magnesium loose and sends them down the drain. The beads are recharged and ready to soften again.',
      },
      { heading: 'Step 3: Only when it’s needed' },
      {
        paragraph:
          'Modern control valves measure how much water you use. Instead of regenerating on a fixed calendar, they recharge when the beads are actually full. That saves salt and water, and your softener keeps up whether the house is full of guests or empty for the week.',
      },
      { heading: 'What soft water does for your home' },
      {
        list: [
          'No more white spots on dishes and glasses',
          'Less scale on faucets, showerheads, and inside your pipes',
          'Soap and shampoo that lather with less product',
          'Softer skin and hair',
          'Longer life for your water heater, dishwasher, and washing machine',
        ],
      },
      { heading: 'What a softener doesn’t do' },
      {
        paragraph:
          'A softener is built for hardness. It isn’t designed to remove chlorine, bacteria, or most chemicals. If your test shows other problems too, the softener works alongside other systems, like a carbon filter on city water or an iron filter on a well.',
      },
    ],
  },
  {
    slug: 'how-to-fix-low-ph-water',
    title: 'How to Fix Low pH Levels in Your Water',
    excerpt:
      'Blue-green stains and pitted fixtures usually point to a pH problem. Here’s what low pH does to your plumbing, and how an acid neutralizer fixes it.',
    category: 'How It Works',
    stage: 'how',
    relatedServices: ['acid-neutralizers'],
    body: [
      {
        answer:
          'Low pH water is fixed with an acid neutralizer. It’s a tank filled with a natural mineral called calcite. As your water passes through, it dissolves a little of the mineral, which raises the pH back toward neutral and stops the water from eating away at your pipes.',
      },
      { heading: 'What is pH?' },
      {
        paragraph:
          'pH measures how acidic water is, on a scale from 0 to 14. Seven is neutral. Below 7 is acidic, and above 7 is alkaline. Most guidelines put drinking water between 6.5 and 8.5. Well water in parts of Georgia and the Southeast often tests below that.',
      },
      { heading: 'Signs your water has low pH' },
      {
        list: [
          'Blue or green stains in sinks, tubs, and around drains',
          'Pitting (small pits and rough spots) on plumbing fixtures',
          'A metallic or bitter taste',
          'Pinhole leaks in copper pipes',
        ],
      },
      {
        paragraph:
          'Those blue-green stains are copper. Acidic water slowly dissolves copper from the inside of your pipes and leaves it behind wherever water sits or drips. The pitting on your fixtures comes from the same thing. Over time, the pipes themselves can wear thin enough to leak.',
      },
      { heading: 'Does low pH affect my health?' },
      {
        paragraph:
          'Acidic water picks up metal from your plumbing, and that metal ends up in your glass. In homes with copper pipes, that means copper. In older homes, it can mean lead. That’s why we test for metals whenever we test pH.',
      },
      { heading: 'How an acid neutralizer works' },
      {
        paragraph:
          'The neutralizer tank is filled with calcite, which is crushed calcium carbonate, the same mineral as limestone. Acidic water dissolves a small amount of calcite as it flows through, and that brings the pH up toward 7. For very acidic water, we blend in magnesium oxide, which raises the pH faster.',
      },
      {
        paragraph:
          'Because the mineral dissolves as it works, it slowly gets used up. The tank backwashes on a schedule to keep the mineral bed loose, and we add more mineral at your annual service.',
      },
      { heading: 'One thing to know' },
      {
        paragraph:
          'Raising pH with calcite adds a little calcium, which means a little hardness. In many homes that’s no problem. If your water is already hard, we put a softener after the neutralizer. Fixing pH first also helps an iron filter work better, which is one reason homes with several problems often get several systems, installed in a set order.',
      },
    ],
  },
  {
    slug: 'why-uv-lights-are-recommended-for-water-treatment',
    title: 'Why Are UV Lights Recommended for Water Treatment?',
    excerpt:
      'You can’t see, smell, or taste coliform or E. coli. Here’s why a UV light is the go-to fix for bacteria in well water, and what it needs to work.',
    category: 'How It Works',
    stage: 'how',
    relatedServices: ['uv-lights'],
    body: [
      {
        answer:
          'UV lights are recommended because they kill bacteria like coliform and E. coli without adding chemicals or changing how your water tastes. Water flows past an ultraviolet lamp, the light scrambles the bacteria’s DNA, and they can no longer reproduce or make you sick.',
      },
      { heading: 'What are coliform and E. coli?' },
      {
        paragraph:
          'Coliform is a large group of bacteria found in soil, plants, and animal waste. Labs use it as a warning sign. If coliform shows up in your well, surface water is getting in, and something more harmful could get in the same way.',
      },
      {
        paragraph:
          'E. coli is one type of coliform, and it’s the one that matters most. It comes from human or animal waste. A positive E. coli test means your water is contaminated and shouldn’t be used for drinking until it’s treated.',
      },
      { heading: 'How does bacteria get into a well?' },
      {
        list: [
          'Heavy rain or flooding that washes surface water into the well',
          'A cracked or loose well cap',
          'A nearby septic system that isn’t working right',
          'A well that’s old, shallow, or poorly sealed',
        ],
      },
      {
        paragraph:
          'City water is disinfected at the treatment plant, so bacteria is mainly a well water concern.',
      },
      { heading: 'How a UV light works' },
      {
        image: installPhoto(
          'The stainless steel tube at the top right is a UV light, installed after the other filters',
          'A stainless steel UV light mounted on a garage wall above a sediment filter and water softener',
        ),
      },
      {
        paragraph:
          'A UV system is a stainless steel chamber with a special lamp inside a clear quartz sleeve. Water coming into your home flows through the chamber, past the light.',
      },
      {
        paragraph:
          'The ultraviolet light damages the DNA of bacteria, viruses, and cysts like Giardia. The water looks, smells, and tastes the same, and nothing is added to it.',
      },
      { heading: 'Why UV goes last' },
      {
        paragraph:
          'UV needs clear water to work. Iron, sediment, and hardness can shield bacteria from the light or coat the quartz sleeve. So the water gets filtered first, and the UV light is usually installed after the other systems.',
      },
      { heading: 'Keeping it working' },
      {
        paragraph:
          'The lamp gets replaced once a year. It can keep glowing after its UV output has dropped too low to do the job, so don’t wait for it to burn out. The quartz sleeve gets cleaned at the same time. After installing UV on a well that tested positive, retest the water to confirm it’s clear.',
      },
    ],
  },
  {
    slug: 'when-you-need-more-than-one-water-filtration-system',
    title: 'When More Than One Water Filtration System Is Needed',
    excerpt:
      'Iron, hardness, low pH, odor, bacteria. Many homes have more than one, and each needs its own fix. Here’s how we decide what goes in, and in what order.',
    category: 'Buying Guide',
    stage: 'choose',
    relatedServices: [
      'whole-house-filtration',
      'iron-removal',
      'water-softeners',
      'acid-neutralizers',
      'uv-lights',
    ],
    body: [
      {
        answer:
          'You need more than one water filtration system when your water has more than one problem. Each system is built for a specific job. A softener handles hardness, an iron filter handles iron and odor, a neutralizer handles low pH, and a UV light handles bacteria. If your test shows several of those, one system can’t cover them all.',
      },
      {
        image: installPhoto(
          'One home, four systems: an iron filter, a water softener, a sediment filter, and a UV light',
          'A garage install with four whole-house water systems side by side: an iron filter, a softener with salt tank, a sediment filter, and a UV light',
        ),
      },
      { heading: 'Why one system can’t do everything' },
      {
        paragraph:
          'Each water problem is a different kind of chemistry. Hardness is dissolved minerals. Iron has to be turned solid before it can be filtered. Low pH needs a mineral added. Bacteria needs to be killed, not filtered. A system designed for one of those jobs does little or nothing for the others.',
      },
      { heading: 'What decides how many systems you need' },
      {
        paragraph:
          'It comes down to which problems show up in your test, and how severe each one is.',
      },
      {
        list: [
          'The quality of your source water. Well water tends to carry more issues than city water.',
          'How severe each issue is. A little iron can sometimes be handled by a softener. A lot of iron needs its own filter.',
          'What you’re seeing in the house: staining, odor, hardness, spots, or a bad taste.',
          'What you want treated: the whole house, the kitchen tap, or both.',
        ],
      },
      { heading: 'Why the order matters' },
      {
        paragraph:
          'When a home needs several systems, they go in a set order, because each one sets up the next. A typical well water setup looks like this:',
      },
      {
        list: [
          'Acid neutralizer first, to bring the pH up. Iron filters work better at a higher pH.',
          'Iron filter next, to take out iron, manganese, and the rotten-egg smell.',
          'Water softener after that, to remove hardness, including the little the neutralizer adds.',
          'A sediment filter to catch any leftover particles.',
          'UV light last, so it shines through the cleanest water possible.',
        ],
      },
      {
        paragraph:
          'Not every home needs every step. Many need one or two. The setup in the photo above uses four.',
      },
      { heading: 'A common example' },
      {
        paragraph:
          'Say your well water stains the tub orange, smells like rotten eggs, and leaves white spots on your dishes. That’s iron, sulfur, and hardness. One air-draw iron filter handles the iron and the smell. A softener handles the hardness. Two systems for three problems.',
      },
      { heading: 'How we figure out yours' },
      {
        paragraph:
          'It starts with a free in-home water test. Jay collects samples, the lab measures what’s in them, and we walk you through the results in plain language. Then we recommend only what your water calls for. Sometimes that’s several systems. Sometimes it’s one. Sometimes it’s nothing at all.',
      },
    ],
  },
];

// Articles in journey order: by step, then in the order they appear above.
export const articlesInJourneyOrder: Article[] = articleStages.flatMap((s) =>
  articles.filter((a) => a.stage === s.id),
);
