import type { ContentImage, Testimonial } from './content-types';

export type ServiceImage = ContentImage;

export interface ServiceContent {
  slug: string;
  title: string;
  // Shorter label for cards on the services hub, when the page title would
  // repeat the category name. The page title and URL are unaffected.
  cardTitle?: string;
  // Water 101 slugs shown as "Learn how it works" links on the page.
  relatedArticles?: string[];
  // Real customer reviews for this system. Hidden when absent or empty.
  testimonials?: Testimonial[];
  // The specific equipment we install, shown as "What we install". An
  // optional one-line description sits under the name.
  products?: { name: string; image: ContentImage; description?: string }[];
  blurb: string;
  problem: string;
  how: string[];
  includes: string[];
  fitsHome: string;
  faqs: { q: string; a: string }[];
  bannerImage?: ServiceImage;
  asideImage?: ServiceImage;
  problemHeading?: string;
  howHeading?: string;
  fitsHomeHeading?: string;
}

export const serviceContent: Record<string, ServiceContent> = {
  'whole-house-filtration': {
    slug: 'whole-house-filtration',
    title: 'Whole-House Filtration',
    cardTitle: 'Whole-House Water Filter',
    products: [
      {
        name: 'IO Carbon System',
        image: {
          src: '/images/product-io-carbon.jpg',
          alt: 'The IO Carbon System, a black whole-house carbon filter tank with a bypass valve',
        },
      },
    ],
    relatedArticles: [
      'chlorine-and-hardness-most-common-water-problems',
      'whole-house-vs-point-of-use',
      'city-water-vs-well-water',
    ],
    blurb:
      'Cleaner, conditioned water at every faucet, shower, and appliance, at the point water enters your home.',
    problemHeading: 'What our whole-house system solves',
    problem:
      'A whole-house system filters water before it ever reaches a tap. That matters because what comes through the main line isn’t just one thing, it can be chlorine and chloramine from city treatment, disinfection byproducts (THMs and HAAs), traces of lead from old plumbing, PFAs, sediment from well water, or the hardness that scales appliances and dries out skin. We size and stack a system to fit what your water is actually carrying.',
    howHeading: 'How this system works',
    how: [
      'Water enters your home through a single main line.',
      'We install a multi-stage filter sized to your home’s flow rate. Common stages: catalytic carbon for chlorine, taste, and VOCs; certified lead-reduction media when the testing calls for it; and, when hardness is the issue, a softener or conditioner.',
      'Two softening options: a traditional ion-exchange softener (resin beads regenerated with a salt brine cycle), or a salt-free conditioner using Template Assisted Crystallization (TAC), no salt, no waste water, low maintenance.',
      'The right combination depends on the lab results from your free in-home water test.',
    ],
    includes: [
      'PDF Files describing your specific system. Solutions made simple.',
      'Free in-home consultation and water sample collection',
      'Catalytic carbon for chlorine, taste, and VOCs',
      'Special systems for unique problems',
      'Softener or salt-free conditioner when hardness is the issue',
      'Professional installation by a Certified Installer',
    ],
    fitsHomeHeading: 'Every home benefits from a filter',
    fitsHome:
      'Every home benefits from filtered water, period. A whole-house system is the right move when you want that protection to cover every faucet, shower, and appliance, not just the kitchen tap. It handles the bulk of what comes through the main line, chlorine, sediment, hardness, taste, at the source, so what reaches each room is already cleaner.',
    faqs: [
      {
        q: 'Will it slow my water pressure?',
        a: 'A properly sized whole-house system has no noticeable pressure drop. We measure your flow rate before recommending a size.',
      },
      {
        q: 'How long before we notice a difference in our water?',
        a: 'Most systems show a significant difference immediately.',
      },
      {
        q: 'Will it remove harmful chemicals (PFAs)?',
        a: 'Carbon-based whole-house filtration removes a meaningful portion of PFAs. For the highest reduction levels, we recommend pairing the whole-house system with a Reverse Osmosis unit at the kitchen for drinking water.',
      },
      {
        q: 'How often does it need service?',
        a: 'Once a year for most homes. Heavy iron or sediment loads may need a six-month check. We’ll tell you what yours needs.',
      },
      {
        q: 'Do I still need a drinking water system if I have a whole-house system?',
        a: 'Often yes. Whole-house systems handle the bulk of problems that stem from bad water while maintaining the pressure and flow rate across the home. A drinking water system is more effective at removing contaminants through reverse osmosis, which filters at the micron level.',
      },
    ],
    asideImage: {
      src: '/images/system-whole-house.jpg',
      alt: 'Finished whole-house filtration installation with twin tanks, brine reservoir, and UV light',
      caption: 'A finished install in a customer garage',
    },
  },

  'reverse-osmosis': {
    slug: 'reverse-osmosis',
    title: 'Reverse Osmosis Drinking Water',
    relatedArticles: [
      'how-reverse-osmosis-actually-works',
      'whole-house-vs-point-of-use',
    ],
    blurb:
      'One of our most popular drinking water systems. The same filtration hospitals, labs, and bottling plants rely on, right at your kitchen sink.',
    problemHeading: 'What this system solves',
    problem:
      'City water is treated to be safe, not pure. Even after treatment, what comes through your tap can carry chlorine and chloramine, heavy metals, PFAS, and disinfection byproducts like trihalomethanes (THMs) and haloacetic acids (HAAs). Add to that the practical realities, mains break, pipes corrode, boil-water alerts happen. Reverse Osmosis is what hospitals, labs, and bottling plants use when they need water they can count on.',
    how: [
      'Pre-filters strip sediment and chlorine that would otherwise damage the membrane.',
      'Water is forced through a semi-permeable membrane that blocks dissolved salts, heavy metals, PFAS, nitrates, fluoride, and microbes.',
      'Total dissolved solids drop 90 to 99 percent, consistent, measurable results we can show you on a meter.',
      'A small storage tank holds the finished water for instant access at a dedicated faucet.',
      'Optional: a remineralization cartridge puts calcium and magnesium back if you want minerals in the finished water.',
    ],
    includes: [
      'Free in-home consultation and water sample',
      'Multi-stage RO unit',
      'Storage tank and dedicated faucet',
      'Professional installation under the sink',
      'Scheduled filter and membrane replacement reminders',
      'Optional remineralization cartridge',
    ],
    fitsHome:
      'Homes with high TDS readings, well water, or family members with sensitivities. The default for anyone who wants the cleanest possible drinking water at the kitchen sink, and the right call for households worried about PFAS, lead, or boil-water alerts.',
    faqs: [
      {
        q: 'Why does the RO come with a different faucet?',
        a: 'Because the reverse osmosis system is generating its own water on site. A dedicated faucet is tied directly to the RO unit, providing 1 to 2 gallons of purified water on demand.',
      },
      {
        q: 'Why do I need an RO system if I can just buy bottled water?',
        a: 'Great question, two reasons we recommend a system. First, an RO unit makes fresh water daily, on demand. It isn’t stored in a bottle sitting on a shelf for who knows how long. Second, you stop wasting water and money on bottled water, no more half-full bottles lying around the house. You walk up to the faucet and use the RO as needed for drinking and cooking.',
      },
      {
        q: 'How much does it actually remove?',
        a: 'Total dissolved solids drop between 90 and 99 percent. We can show you the reading on a TDS meter before and after, it’s the cleanest demonstration of how the system works.',
      },
      {
        q: 'Does RO remove minerals my body needs?',
        a: 'Most of your minerals come from food, not water. If you want them back in the water anyway, we add a remineralization cartridge after the membrane, calcium and magnesium, the same minerals you’d get from spring water.',
      },
      {
        q: 'How much water does it waste?',
        a: 'Modern RO units have improved efficiency dramatically. We install systems with low waste ratios.',
      },
    ],
    asideImage: {
      src: '/images/system-ro.jpg',
      alt: 'A Filter Tech reverse osmosis system installed under a kitchen sink, storage tank, multi-stage filters, and dedicated faucet line',
      caption: 'Our most popular drinking water system',
    },
  },

  'hydrogen-systems': {
    slug: 'hydrogen-systems',
    title: 'Alkaline-Hydrogen Drinking Water',
    relatedArticles: ['whole-house-vs-point-of-use'],
    blurb:
      'The Delphi H2 by AlkaViva, an under-sink ionizer that filters your water, raises the pH naturally with calcium and magnesium, and infuses every glass with dissolved molecular hydrogen for the antioxidant benefits backed by a growing body of peer-reviewed research.',
    problemHeading: 'What this system solves',
    problem:
      'Filtration gets your water clean. The Delphi H2 by AlkaViva takes the next step. After multi-stage pre-filtration, an ionization cell uses electrolysis to raise the pH naturally into a slightly alkaline range (typically 8.5 to 9.5), using the calcium and magnesium already present in your water, and infuses every glass with dissolved molecular hydrogen (H₂). H₂ is the compound at the center of more than a thousand peer-reviewed studies on antioxidant function, recovery, and inflammation. The dedicated faucet delivers multiple modes: alkaline water for drinking, neutral water for everyday use, and acidic water for cleaning and skincare. For health-conscious customers already taking supplements for similar reasons, it’s a way to get those benefits from water they’re drinking anyway.',
    how: [
      'Water enters the Delphi H2 through built-in multi-stage pre-filtration, sediment, chlorine, and other contaminants are stripped out before the next stage.',
      'An ionization cell uses electrolysis to split the filtered water, raising the pH naturally and producing dissolved molecular hydrogen (H₂) at the same time.',
      'Naturally occurring calcium and magnesium are preserved in the finished water, supporting that slightly alkaline pH without any added minerals or chemicals.',
      'A dedicated under-sink faucet delivers your water in the mode you select, alkaline for drinking, neutral, or acidic for cleaning and skincare.',
    ],
    includes: [
      'Free in-home consultation and water sample',
      'Delphi H2 Under-Sink Water Ionizer by AlkaViva',
      'Built-in multi-stage pre-filtration',
      'Dedicated kitchen faucet with multiple water modes',
      'Professional installation under the sink',
      'Scheduled filter replacement reminders',
    ],
    fitsHomeHeading: 'Who this is for',
    fitsHome:
      'Health-conscious households who want their drinking water to do more than be clean, particularly people already taking antioxidant or recovery supplements who’d rather get the same benefits from water they’re drinking anyway. Common pick among athletes managing inflammation and recovery.',
    faqs: [
      {
        q: 'What does hydrogen water actually do?',
        a: 'Molecular hydrogen (H₂) acts as a selective antioxidant, it targets the free radicals tied to oxidative stress while leaving healthy molecules alone. Research has explored its role in ATP production, lactic acid reduction, and inflammation. We don’t make medical promises; we install the systems the research is pointing at.',
      },
      {
        q: 'What’s the difference between this and an RO system?',
        a: 'An RO system forces water through a semi-permeable membrane to strip out dissolved solids, that’s the deepest filtration we install, and the trade-off is that minerals come out along with everything else. The Delphi H2 takes a different path: it filters your water, ionizes it to raise the pH naturally, and adds dissolved molecular hydrogen at point of use, while preserving the calcium and magnesium already in your water. So an RO is about pure, contaminant-free water. The Delphi H2 is about filtered water that’s also doing more: supporting hydration, recovery, and antioxidant function. Some customers install both, RO for the deepest purity, Delphi H2 for the active benefits.',
      },
      {
        q: 'What’s the pH of the finished water?',
        a: 'Slightly alkaline, typically in the 8.5 to 9.5 range. The system uses the calcium and magnesium already present in your water, no chemicals added, to keep the pH balanced.',
      },
      {
        q: 'How often do the cartridges need replacement?',
        a: 'The Delphi H2 has multiple filter stages, typically a sediment pre-filter and a carbon/multi-media block. Each stage lasts 6 to 12 months depending on how much water your household uses and what’s coming out of your source. We set you up with a replacement schedule fitted to your specific install, and we send you reminders when each one is due, you won’t have to track it yourself. If you ever notice a change in taste, pressure, or the unit’s display readings, give us a call and we’ll come out to check things over. Replacing the filters is the only routine maintenance the system requires.',
      },
    ],
    asideImage: {
      src: '/images/delphi-h2.jpg',
      alt: 'The Delphi H2 by AlkaViva, an under-sink alkaline-hydrogen water ionizer, installed in a customer kitchen cabinet',
      caption: 'The Delphi H2 by AlkaViva',
    },
  },

  'iron-removal': {
    slug: 'iron-removal',
    title: 'Iron Removal (Air-Draw)',
    products: [
      {
        name: 'AIO Airdraw System',
        description:
          'Uses the oxygen in a pocket of air to oxidize iron, manganese, and sulfur. Removes up to 4 ppm iron and up to 4 ppm sulfur.',
        image: {
          src: '/images/product-aio-airdraw.jpg',
          alt: 'The AIO Airdraw System, a black filter tank with a Nelsen digital control valve',
        },
      },
      {
        name: 'AIO Ozone System',
        description:
          'Adds an ozone generator, a much stronger oxidizer than air, for higher iron, manganese, or sulfur levels, or iron and sulfur bacteria.',
        image: {
          src: '/images/product-aio-ozone.jpg',
          alt: 'The AIO Ozone System, a black filter tank with a Nelsen digital control valve and an attached ozone unit',
        },
      },
    ],
    blurb:
      'Stops the orange staining, metallic taste, and rotten-egg smell that come with iron in well water, using air instead of chemicals.',
    relatedArticles: [
      'how-an-air-draw-iron-removal-system-works',
      'when-you-need-more-than-one-water-filtration-system',
      'city-water-vs-well-water',
    ],
    problemHeading: 'What this system solves',
    problem:
      'Iron is one of the most common problems in Georgia well water. It comes out of the tap clear, then turns orange or brown once it meets the air. That’s what stains your sinks, toilets, tubs, and laundry. Iron often travels with manganese, which leaves dark brown or black stains, and with hydrogen sulfide, the gas that makes water smell like rotten eggs. An air-draw system takes all three out at the main line, before they reach a faucet.',
    how: [
      'Water from your well enters the top of the tank and passes through a pocket of air the system keeps there.',
      'Oxygen in that air pocket turns dissolved iron, manganese, and sulfur into solid particles. This is called oxidation. It’s the same thing that happens when iron turns to rust.',
      'Those particles get trapped in a bed of filter media inside the tank, and clean water moves on to the rest of your house.',
      'On a set schedule, usually overnight, the system backwashes. It flushes the trapped iron down the drain and draws in a fresh pocket of air for the next cycle.',
    ],
    includes: [
      'Free in-home consultation and water sample collection',
      'Air-draw iron filter sized to your iron level and flow rate',
      'Automatic backwash schedule set for your home',
      'No chemicals to buy or refill',
      'Professional installation by a Certified Installer',
    ],
    fitsHomeHeading: 'Who this is for',
    fitsHome:
      'Homes on well water with orange or brown staining, a metallic taste, or a rotten-egg smell. If your test shows iron along with hardness or low pH, the iron filter is usually one part of a larger setup.',
    faqs: [
      {
        q: 'Does it use chemicals?',
        a: 'No. Air does the work. There’s no chlorine or potassium permanganate to buy or refill.',
      },
      {
        q: 'Will it fix the rotten-egg smell?',
        a: 'In most homes, yes. The same air pocket that handles iron also handles hydrogen sulfide, the gas behind the smell. Very high sulfur levels can need extra treatment, and your test will tell us if yours does.',
      },
      {
        q: 'How much iron can it handle?',
        a: 'It depends on the system and on the rest of your water chemistry, including your pH. We size it from your lab results so it matches what your water is carrying.',
      },
      {
        q: 'Does it need maintenance?',
        a: 'Very little. It cleans itself on its backwash schedule. We check it at your annual service and replace the filter media when it wears out.',
      },
    ],
    asideImage: {
      src: '/images/system-whole-house.jpg',
      alt: 'A whole-house install with an air-draw iron filter tank on the left, next to a water softener, sediment filter, and UV light',
      caption: 'The green tank on the left is an air-draw iron filter',
    },
  },

  'water-softeners': {
    slug: 'water-softeners',
    title: 'Water Softeners',
    products: [
      {
        name: 'Traditional Softener System',
        image: {
          src: '/images/product-traditional-softener.jpg',
          alt: 'The Traditional Softener System: a black resin tank with a Nelsen digital control valve beside its salt tank',
        },
      },
      {
        name: 'IO Filterzorb Conditioner System',
        image: {
          src: '/images/product-io-filterzorb.jpg',
          alt: 'The IO Filterzorb Conditioner System, a tan salt-free conditioner tank with a bypass valve',
        },
      },
      {
        name: 'IO Filterzorb Conditioner System 2.0',
        image: {
          src: '/images/product-io-filterzorb-2.jpg',
          alt: 'The IO Filterzorb Conditioner System 2.0 kit: a filter cartridge and housing, mounting bracket, bypass valves, and housing wrenches',
        },
      },
    ],
    blurb:
      'Takes the hardness out of your water. Fewer spots, less scale, softer skin and hair, and appliances that last longer.',
    relatedArticles: [
      'how-a-water-softener-actually-works',
      'chlorine-and-hardness-most-common-water-problems',
      'when-you-need-more-than-one-water-filtration-system',
    ],
    problemHeading: 'What this system solves',
    problem:
      'Hard water carries dissolved calcium and magnesium. You can’t see them in a glass, but you can see what they leave behind: white spots on dishes, crusty buildup on faucets and showerheads, soap that won’t lather, and dry skin and hair. Inside your pipes and water heater, the same scale builds up where you can’t see it, and it shortens the life of every appliance that uses water.',
    how: [
      'Hard water flows into a tank filled with small resin beads that carry a sodium charge.',
      'Calcium and magnesium stick to the beads and trade places with the sodium. This is called ion exchange. The water that leaves the tank is soft.',
      'When the beads fill up with hardness, the system regenerates. It pulls salty water (brine) from the salt tank and rinses the beads, which sends the hardness down the drain and recharges the beads.',
      'A metered control valve tracks how much water you use and regenerates only when it needs to, which saves salt and water.',
    ],
    includes: [
      'Free in-home consultation and water sample collection',
      'Water softener sized to your hardness level and household',
      'Salt tank (brine tank)',
      'Metered, on-demand regeneration',
      'Professional installation by a Certified Installer',
    ],
    fitsHomeHeading: 'Who this is for',
    fitsHome:
      'Homes with hard water, on a well or on city water. If you’re fighting spots, scale, or soap scum, or you want your water heater and dishwasher to last longer, a softener is likely part of the answer.',
    faqs: [
      {
        q: 'How often do I add salt?',
        a: 'It depends on how hard your water is and how much water your family uses. We’ll set the system for your home and show you how to check the salt level.',
      },
      {
        q: 'Will soft water feel slippery?',
        a: 'A little, at first. That smooth feeling is your skin without the soap residue hard water leaves behind. Most people get used to it within a few days.',
      },
      {
        q: 'Does a softener add salt to my drinking water?',
        a: 'It adds a small amount of sodium, more when your water is very hard. If that’s a concern, a reverse osmosis system at the kitchen sink removes it from your drinking water, or the softener can run on potassium chloride instead of salt.',
      },
      {
        q: 'Is there a salt-free option?',
        a: 'Yes. We also install salt-free conditioners that use Template Assisted Crystallization (TAC). They don’t remove the hardness. They change it so it’s much less likely to stick as scale. No salt, no wastewater, and low maintenance.',
      },
    ],
    asideImage: {
      src: '/images/system-whole-house.jpg',
      alt: 'A whole-house install with a water softener tank and its salt tank, alongside an iron filter, sediment filter, and UV light',
      caption: 'The black tank in the middle is the softener. Its salt tank sits on the right',
    },
  },

  'acid-neutralizers': {
    slug: 'acid-neutralizers',
    title: 'Acid Neutralizers',
    blurb:
      'Raises low pH, so your water stops eating away at copper pipes and leaving blue-green stains.',
    relatedArticles: [
      'how-to-fix-low-ph-water',
      'when-you-need-more-than-one-water-filtration-system',
    ],
    problemHeading: 'What this system solves',
    problem:
      'A lot of well water in the Southeast is slightly acidic, with a pH below 7. Acidic water slowly dissolves the metal it touches. In homes with copper plumbing, that shows up as blue or green stains in sinks, tubs, and around drains. It can also cause pitting on plumbing fixtures, a metallic taste, and over time, pinhole leaks in your pipes. An acid neutralizer raises the pH so your water stops wearing down your plumbing.',
    how: [
      'Water flows into a tank filled with calcite, which is crushed calcium carbonate, the same mineral as limestone.',
      'As acidic water passes through, it dissolves a little of the calcite. That raises the pH toward neutral.',
      'For very acidic water, we blend in a second mineral, magnesium oxide, which raises the pH faster.',
      'The system backwashes on a schedule to keep the mineral bed loose and working. The mineral gets used up as it works, so we check the level and add more at your annual service.',
    ],
    includes: [
      'Free in-home consultation and water sample collection',
      'Acid neutralizer sized to your pH and flow rate',
      'Mineral blend matched to how acidic your water is',
      'Automatic backwash schedule set for your home',
      'Professional installation by a Certified Installer',
    ],
    fitsHomeHeading: 'Who this is for',
    fitsHome:
      'Homes on well water with a pH below 7, blue or green stains, or pitting on fixtures. Calcite adds a little hardness back into the water, so a neutralizer is often paired with a softener after it.',
    faqs: [
      {
        q: 'What causes blue-green stains?',
        a: 'Copper. Acidic water dissolves a small amount of copper from your pipes, and it leaves blue-green stains where water sits or drips. The stains are a sign your pipes are slowly wearing down.',
      },
      {
        q: 'Is low pH water safe to drink?',
        a: 'Low pH on its own isn’t usually the main worry. The concern is what acidic water picks up on its way to your glass, like copper and, in older homes, lead. That’s why we test for metals along with pH.',
      },
      {
        q: 'Will it make my water hard?',
        a: 'It adds some hardness, since calcite is calcium. In many homes that’s fine. If your water is already hard, we pair the neutralizer with a softener.',
      },
      {
        q: 'How do I know if my pH is low?',
        a: 'Blue-green stains are the most common sign. The only way to know for sure is a test, and your free in-home water test includes pH.',
      },
    ],
  },

  'uv-lights': {
    slug: 'uv-lights',
    title: 'UV Lights',
    blurb:
      'Kills bacteria like coliform and E. coli in your water with ultraviolet light, without adding chemicals or changing the taste.',
    relatedArticles: [
      'why-uv-lights-are-recommended-for-water-treatment',
      'when-you-need-more-than-one-water-filtration-system',
      'city-water-vs-well-water',
    ],
    problemHeading: 'What this system solves',
    problem:
      'Bacteria in well water usually comes from surface water getting into the well, often after heavy rain, flooding, or damage to the well cap. Coliform bacteria is the warning sign labs test for. E. coli is a type of coliform that points to contamination from human or animal waste. Neither one changes how your water looks, smells, or tastes, so a test is the only way to know. A UV light treats your water on its way into the house.',
    how: [
      'Water flows through a stainless steel chamber that holds a UV lamp inside a clear quartz sleeve.',
      'As the water passes the lamp, ultraviolet light damages the DNA of bacteria, viruses, and cysts, so they can’t reproduce or make you sick.',
      'Nothing is added to the water, and the taste doesn’t change.',
      'UV only works on water it can shine through clearly. Iron, sediment, and hardness can shield bacteria or coat the sleeve, so we install filters ahead of the light when your water needs them.',
    ],
    includes: [
      'Free in-home consultation and water sample collection',
      'UV system sized to your home’s flow rate',
      'Pre-filtration when your water needs it',
      'Annual lamp replacement reminders',
      'Professional installation by a Certified Installer',
    ],
    fitsHomeHeading: 'Who this is for',
    fitsHome:
      'Homes on well water that tested positive for coliform or E. coli, and well owners who want protection after floods or heavy rain. City water is already disinfected at the treatment plant, so UV is mostly a well water system.',
    faqs: [
      {
        q: 'Does UV remove anything from the water?',
        a: 'No. UV kills bacteria, viruses, and cysts, but it doesn’t remove iron, hardness, chemicals, or dirt. That’s why it’s usually the last step, after your other filters.',
      },
      {
        q: 'How often does the lamp need replacing?',
        a: 'Once a year. The lamp can keep glowing after it stops putting out enough UV to do its job, so we replace it on schedule instead of waiting for it to burn out.',
      },
      {
        q: 'What happens if the power goes out?',
        a: 'The lamp turns off, and water passing through isn’t treated until the power comes back. Many systems have an alarm that warns you when the lamp isn’t working.',
      },
      {
        q: 'Should I retest after installing UV?',
        a: 'Yes. A follow-up test is the best way to confirm your water is clear of bacteria.',
      },
    ],
    asideImage: {
      src: '/images/system-whole-house.jpg',
      alt: 'A whole-house install with a stainless steel UV light mounted on the wall above a sediment filter, softener, and iron filter',
      caption: 'The stainless steel tube at the top right is the UV light',
    },
  },

  'water-testing': {
    slug: 'water-testing',
    title: 'Free Water Testing',
    blurb:
      'We come to your home, collect water samples, and look at where a system would go. Lab testing follows. No charge, no obligation.',
    problem:
      'You can’t fix what you haven’t tested. Most water issues are invisible, chlorine, hardness, dissolved solids, iron, and the only way to know what’s in your water is to measure it. The first step is getting a sample to our lab and putting eyes on the install site.',
    how: [
      'You book a time that works for you.',
      'Jay visits your home, listens to your concerns, and collects water samples.',
      'We walk through where a system would sit if your water needs one.',
      'Samples go back to the lab for the precise readings, hardness, chlorine, iron, pH, total dissolved solids, and source-specific markers.',
      'You get the full results with a plain-language explanation and our recommendation.',
    ],
    includes: [
      'In-home visit at your convenience',
      'Water sample collection for lab analysis',
      'On-site survey of potential install locations',
      'Plain-language results report',
      'A specific recommendation, or an honest "you don’t need anything"',
      'No obligation to buy',
    ],
    fitsHome:
      'Anyone who hasn’t had their water tested in the last two years, or ever. The required first step before we recommend any system.',
    faqs: [
      {
        q: 'How long does the home visit take?',
        a: 'Usually 20 to 30 minutes for the consultation, sample collection, and site survey. The lab work happens afterward and the full report follows.',
      },
      {
        q: 'Why don’t you test the water on-site?',
        a: 'For an accurate picture, we use lab equipment that isn’t mobile. The home visit covers concerns, sampling, and looking at the install site, the precise numbers come back from the lab.',
      },
      {
        q: 'Is it really free?',
        a: 'Yes. We do it for free because half the time the answer is "your water’s fine." That builds trust, and trust is what builds the referrals our business runs on.',
      },
    ],
  },

  financing: {
    slug: 'financing',
    title: 'Financing',
    blurb:
      'Cleaner water without the upfront cost. Approved payment plans on installed systems.',
    problem:
      'A whole-house system pays for itself over time, in appliance life, bottled water saved, and what your skin and hair stop reacting to. But the upfront cost can be the thing that gets in the way of doing the work. We offer financing through approved partners so the day-one number isn’t the deciding factor.',
    how: [
      'You book a free in-home consultation.',
      'If a system makes sense for your home, we quote the install.',
      'We walk through financing options, including budget-friendly monthly payment plans.',
      'Once approved, the system gets installed with no large upfront payment.',
    ],
    includes: [
      'Pre-approval check through our financing partners',
      'Transparent monthly payment quote',
      'The same professional installation as a cash buyer',
      'Standard ongoing service and support after install',
    ],
    fitsHome:
      'Homeowners who want filtration but would rather not pay the full install cost on day one, especially for larger whole-house builds.',
    faqs: [
      {
        q: 'What credit profiles qualify?',
        a: 'Most of our customers qualify. We’ll run a soft pre-approval before we get into specifics.',
      },
      {
        q: 'How long are the payment terms?',
        a: 'Depends on the partner and the install size, typically anywhere from 12 to 84 months.',
      },
      {
        q: 'Are there prepayment penalties?',
        a: 'Most plans allow early payoff without penalty. We’ll confirm the terms with you before you sign anything.',
      },
    ],
  },
};
