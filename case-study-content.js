/* ============================================================
   Case Study — per-project content.
   Every text slot in case-study.html carries a data-cs="KEY".
   case-study.js renders CONTENT[project][KEY] into it on load,
   so each project is fully independent and editable on its own.
   ============================================================ */
(function () {
  "use strict";

  /* ---- SmileO. : full, real content (the baseline) ---- */
  var SMILEO = {
    title: "SmileO.",
    cat: "Final Year University Project · Product Design — 2025",
    heroSub: "<b>A positive-reinforcement oral care device for young users.</b> My final year major project at TU Dublin, designed to help children actually enjoy brushing their teeth and keep the habit for life.",
    heroChips: ["Industrial Design", "UX", "Behaviour Design"],
    heroCopyright: "(© 2025)",
    heroClient: "TU Dublin · Major Project",

    ovBody: "Poor oral health builds up slowly and quietly, and the habits that prevent it are set in childhood. My brief was to develop a positive reinforcing oral health product that motivates young users to adopt and maintain an effective oral care routine. Over two semesters I took the project from secondary research and expert interviews through twelve concepts, classroom testing with primary school children, and on to a fully resolved design: a bathroom companion device with a circular screen and control dial, paired with a smart toothbrush holder that reminds and rewards.",
    ovRoleLabel: "Role", ovRole: "Product Designer — research, ideation, prototyping, CAD, DFMA",
    ovDurationLabel: "Duration", ovDuration: "2 semesters · Year 4 · 2025",
    ovToolsLabel: "Tools", ovTools: "Fusion 360 · Vizcom · Figma · GarageBand · 3D printing",
    ovTeamLabel: "Team", ovTeam: "Solo, guided by lecturers &amp; oral-health experts",
    ovDeliverablesLabel: "Deliverables", ovDeliverables: "Research report · Concept development · CAD &amp; technical drawings · DFMA, FMEA &amp; BOM · Look-like prototype · UI design",

    chStatement: "Brushing is one of the most repeated health habits we have and for children it is also one of the most boring.",
    chP1: "People know they should brush better. The problem is that the routine gives nothing back. No feedback, no sense of progress, nothing that makes a child want to come back to it tomorrow.",
    chP2: "Parents often undervalue baby teeth because they fall out anyway, yet early decay affects how permanent teeth come in. Kids copy the habits they see, and bad ones are hard to undo later.",
    chP3: "Design a product that makes the routine itself rewarding. Clear guidance, instant feedback, and small rewards that build a habit young users actually keep.",

    rHeading: "Listening before<br />drawing",
    r1h: "Habits form early, or not at all",
    r1p: "I interviewed five users aged 7 to 95: a primary school child, two university students, and two nursing home residents. The pattern was clear. The people struggling most had never built the habit young, and motivation faded whenever there was no visible result.",
    r2h: "The experts pointed to rewards, not lectures",
    r2p: "Interviews with an oral-health lecturer and a behaviour-design lecturer both landed on the same point. Education alone does not change behaviour. Immediate feedback and positive reinforcement do, and it takes roughly 30 days for a routine to become a habit.",
    rStat1n: "57%", rStat1l: "Of children aged 12–19 have had cavities in their permanent teeth",
    rStat2n: "80%", rStat2l: "Of dental problems are preventable with good oral hygiene",
    rStat3n: "5", rStat3l: "User interviews, from a 7-year-old to a 95-year-old",
    rStat4n: "30", rStat4l: "Days it takes to form a lasting habit",

    critHeading: "Six criteria,<br />one selection",
    crit1t: "Form", crit1d: "Does the shape match the minimal, smart-product direction set by the benchmarks?",
    crit2t: "Ergonomics", crit2d: "Comfortable touch points, and a body that sits well against the bathroom wall.",
    crit3t: "Aesthetics", crit3d: "Looks approachable and easy to use at first glance, especially for a child.",
    crit4t: "Size &amp; Proportion", crit4d: "Sized for the target user and the space around a bathroom sink.",
    crit5t: "Durability", crit5d: "Withstands daily handling in a wet room without breaking or deforming.",
    crit6t: "Ease of Use", crit6d: "Understood without instructions. No new learning needed to start the routine.",

    ideaHeading: "Twelve concepts,<br />one direction",
    ideaBody: "Ideation started with How Might We questions, a user journey map, a fish diagram and a mind map before any drawing. Twelve concepts were sketched and evaluated against the product design specification. The selected direction was the simplest one: a minimal rectangular block with a circular screen, taking the best features from across the other sketches.",

    devHeading: "Refined by<br />feedback",
    devATag: "Selected sketch", devAtext: "A minimal block with a circular retracting screen, chosen for its calm, smart-product look.",
    devBTag: "Lecturer critique", devBtext: "Early feedback flagged a real risk: users could simply ignore the device, making it useless.",
    devCTag: "The holder", devCtext: "The answer was a companion toothbrush holder with an LED ring that draws the user in to start the routine.",
    devFinalText: "A control dial replaced the buttons after testing an encoder switch. It simply felt better to turn.",

    cadHeading: "Engineered to be<br />made",
    cadBody: "The final design was modelled in Fusion 360 with manufacture in mind from the start. Snap-fit assembly with no screws, a recycled ABS and PET casing formed by press moulding, internal ribbing to add strength while saving material, and an elastomeric lip seal that brings the housing to an IP54 rating so it survives a wet bathroom.",

    protoHeading: "Made to be tested<br />",
    p1phase: "Foam &amp; cardboard", p1h: "Form before spending", p1p: "Styrofoam and cardboard mock-ups let the public handle real shapes early. Each model was scored on form, ergonomics, size, durability and ease of use, and the highest scorer moved forward.",
    p2phase: "Testing with kids", p2h: "Children chose the details", p2p: "Primary school children aged six to nine picked the circular screen over the rectangle, marked where the device should sit around a drawn bathroom sink, and voted on the feedback sound with their heads down on the desks to avoid copying each other.",
    p3phase: "Look-like model", p3h: "3D printed &amp; rendered", p3p: "Three rounds of 3D printed prototypes refined the screen size and dial placement, ending in a high quality look-like model of both the main device and the toothbrush holder.",

    finalTitle: "SmileO.",

    resHeading: "Where it<br />landed",
    res1n: "12<b>→1</b>", res1l: "concepts narrowed to a single resolved design",
    res2n: "IP54", res2l: "splash-proof rating for daily bathroom use",
    res3n: "~€40", res3l: "component cost across the full bill of materials",
    res4n: "3", res4l: "rounds of 3D printed prototypes to the final model",
    ben1: "The routine gives something back. Sound, light and on-screen rewards make brushing feel worth returning to.",
    ben2: "Recycled plastics, snap-fit assembly and a small part count keep it affordable and responsible to make.",
    ben3: "The toothbrush holder is what makes it work. The reminder lives where the habit happens.",

    reflStatement: "Design the habit, and the product follows.",
    refl1: "Talking to real users kept the project grounded in behaviour rather than features. The insight about positive reinforcement shaped every decision after it.",
    refl2: "Testing with children changed details I would never have questioned myself, from the shape of the screen to the sound it makes.",
    refl3: "Next steps would be a working electronics prototype with the ESP32 and screen, and a longer trial to see whether the 30-day habit actually holds.",
    refl4: "Feedback that stung early on made the design better. The toothbrush holder only exists because a lecturer pointed out the product could be ignored."
  };

  // shallow clone helper so each project owns its own values
  function clone(base, over) {
    var o = {}, k;
    for (k in base) if (base.hasOwnProperty(k)) o[k] = base[k];
    if (over) for (k in over) if (over.hasOwnProperty(k)) o[k] = over[k];
    return o;
  }

  /* ---- Reme. : reading assistant (project-specific fields applied;
          remaining sections inherit the structure to edit independently) ---- */
  var REME = clone(SMILEO, {
    title: "Reme.",
    cat: "Specialism Project · Product Design — 2024",
    heroCopyright: "(© 2024)",
    heroSub: "<b>A personal reading assistant for adults who want to read more.</b> REME reminds you to pick up your book and makes the time you spend reading feel calmer and more rewarding.",
    heroChips: ["Industrial Design", "UX / UI", "IoT"],
    heroClient: "University · Year 3 IoT Project",

    ovBody: "REME came out of a simple observation: most adults say they want to read more, and most of them don't. I built this project around that gap in my third year. REME is a small reading companion that pairs a gentle reminder device with a book holder, using warm ambient light and small prompts instead of another screen fighting for attention. Over five months the project went from user research and behaviour reading, through foam and 3D printed prototypes, to a resolved design with its own UI. The goal the whole way through was to keep it quiet. Nothing about REME should feel like a notification.",
    ovRoleLabel: "Applied Skills", ovRole: "User Research, Prototyping, Design Testing, User Testing, Design for Manufacturing, UX / UI",
    ovDurationLabel: "Project Type", ovDuration: "Year 3 Individual IoT Project · 5 Months",
    ovToolsLabel: "Software &amp; Equipment", ovTools: "Fusion 360, SolidWorks, Laser Machine, Foam Board, 3D Printing, LED, Figma",
    ovTeamLabel: "Team", ovTeam: "Individual project",
    ovDeliverablesLabel: "Deliverables", ovDeliverables: "UX research · CAD modeling · Physical prototyping · UI exploration",

    chStatement: "Adults want to read more. Their phones usually win.",
    chP1: "Reading asks for sustained attention, and that is exactly what notifications and feeds are built to break.",
    chP2: "Even when people do sit down to read, an uncomfortable setup or a distracting environment is often enough to cut the session short. The habit never gets the chance to settle.",
    chP3: "Give the book a home. A calm, screen-free companion that reminds you to read and quietly rewards you for showing up.",

    rHeading: "Understanding<br />the reader",
    r1h: "Why the reading habit slips",
    r1p: "I spoke with adults and students about their reading habits. During the research on how and where they actually read. Three things kept coming up. Distraction is the biggest enemy, the physical setup matters more than people admit and a small sense of progress goes a long way towards coming back the next day.",
    r1num: "01 — Interview with a student",
    r2h: "Light, behaviour and the feel of a real book",
    r2p: "I also read into habit formation and lighting, and paid attention to why people still love physical books in the first place. The nostalgia and the feel of paper are part of the pleasure, so REME had to support the book rather than replace it.",
    rStat1n: "4", rStat1l: "core insights shaped the design brief",
    rStat2n: "3", rStat2l: "adults interviewed on reading habits",
    rStat3n: "5", rStat3l: "month individual IoT project",
    rStat4n: "10+", rStat4l: "prototypes built &amp; tested",

    critHeading: "Principles for<br />a calmer read",
    crit1t: "Minimise distraction", crit1d: "No screen to check. REME keeps your attention on the page, not on itself.",
    crit2t: "Calm environment", crit2d: "Warm ambient light and a soft form that make sitting down to read feel inviting.",
    crit3t: "Motivation", crit3d: "Gentle prompts and small rewards that nudge without nagging.",
    crit4t: "Ergonomics", crit4d: "A holder that keeps the book rested and in an open environment.",
    crit5t: "Nostalgia", crit5d: "Built for physical books, because the paper is half the point.",
    crit6t: "Manufacturability", crit6d: "Designed to actually be made, with laser cut and 3D printed parts.",

    ideaHeading: "Designing around<br />the book",
    ideaBody: "I treated the reminder device and the book holder as one system from the start. The interesting questions were about behaviour rather than form. When should it prompt you? How bright should the light be? How do you reward someone for reading without turning it into a game they will abandon? Sketching happened alongside those questions, not before them.",

    devHeading: "From concepts<br />to one direction",
    devATag: "Light-led", devAtext: "A concept built around warm reading light first, with everything else secondary.",
    devBTag: "Holder-led", devBtext: "A book holder first, prioritising comfort and keeping pages open hands-free.",
    devCTag: "Companion", devCtext: "A small reminder object that lives nearby and nudges you to pick the book up.",
    devFinalText: "None of the three worked alone. REME is what happened when the light, the holder and the reminder became one product.",

    cadHeading: "Modeling the<br />reading companion",
    cadBody: "The form, the light housing and the holder mechanism were modelled in Fusion 360 and SolidWorks, then broken down into parts that could be laser cut and 3D printed. Working in CAD early forced practical answers about how the light sits relative to the page and how the holder folds away when it is not in use.",

    protoHeading: "Built, lit,<br />and tested",
    p1phase: "Foam &amp; form", p1h: "Getting the size right", p1p: "Foam board and printed models tested how big the holder needed to be for real books, and where the light and controls should sit so they never get in the way.",
    p2phase: "Light &amp; feedback", p2h: "Tuning the light", p2p: "LED tests were about feel as much as function. The light had to be warm enough to be cosy and bright enough to read by, and the reminders had to arrive gently, not demand attention.",
    p3phase: "UI &amp; testing", p3h: "Interaction &amp; UI", p3p: "A Figma UI exploration and rounds of user testing shaped how REME prompts and rewards. Every version got quieter than the one before it.",

    finalTitle: "Reme.",

    resHeading: "Where it<br />landed",
    res1n: "10+", res1l: "prototypes from foam board to 3D printed models",
    res2n: "1", res2l: "resolved product combining light, holder and reminders",
    res3n: "5", res3l: "month individual IoT project",
    res4n: "0", res4l: "screens between the reader and the page",
    ben1: "A calm, screen-free setup that makes it easier to start reading and easier to stay there.",
    ben2: "Small prompts and rewards that support the habit without turning reading into a chore.",
    ben3: "A modern object that respects why people love physical books in the first place.",

    reflStatement: "The quietest version encouraged reading the most.",
    refl1: "Grounding the design in how people actually read, rather than how I imagined they read, kept REME honest. Most of the early feature ideas died in testing, and rightly so.",
    refl2: "I started this project adding things and finished it removing them. Every round of testing pointed the same way: quieter is better.",
    refl3: "Next I would run a longer study with real usage figures, and refine how the reminder system adapts to each reader's rhythm.",
    refl4: "Prototyping with real light and real books early on taught me more than any sketch. The environment shapes the will to read far more than the object does."
  });

  /* ---- UX / UI Design ---- */
  var UXUI = clone(SMILEO, {
    title: "Soil Testing Kit",
    cat: "Sustainability Design · Group Project — 2025",
    heroSub: "<b>A low-tech, flatpack soil testing kit</b> built for an Engineers Without Borders competition. It lets farmers in Kameswaram, Tamil Nadu check their soil's health with nothing more than a jar, water and a printed chart.",
    heroChips: ["Sustainability", "Group Project", "Product Design"],
    heroCopyright: "(© 2025)",
    heroClient: "Studio 401 · Group Project",

    ovBody: "The brief came from an Engineers Without Borders competition: propose an innovative, low-complexity solution that lines up with the UN Sustainability Goals. Our team of four chose Kameswaram, a fishing and farming village of around 5,600 people in Tamil Nadu. Decades of pesticide runoff, saline groundwater and repeated disasters, including the 2004 tsunami and Cyclone Gaja in 2018, have worn the soil down badly. We kept asking ourselves what a farmer there could actually get hold of, and the answer shaped everything. The kit we designed tests soil texture and health using a recycled glass jar, water and a printed guide. Nothing else. On the team side, I split the work into specific tasks and managed our time and organisation. I ran the interviews myself, and took the lead on the packaging design and the storyboard.",
    ovRoleLabel: "My Role", ovRole: "Research, Concept Development, Prototyping &amp; Testing",
    ovDurationLabel: "Team", ovDuration: "Minju Baik, Ezra Acheson, Chris Gilmer &amp; Milan Kalita",
    ovToolsLabel: "Tools", ovTools: "Figma · Blender · Cardboard &amp; Glass Prototyping",
    ovTeamLabel: "Location", ovTeam: "Kameswaram, Tamil Nadu, India",
    ovDeliverablesLabel: "Deliverables", ovDeliverables: "Secondary &amp; user research · Concept generation · Physical soil testing · Cardboard prototype · Blender renders · Figma mock-up",

    chStatement: "Good soil is the foundation of Kameswaram's economy, and its farmers have no easy way to test it.",
    chP1: "Kameswaram's fertile land has been degraded by decades of excessive fertiliser and pesticide use, saline groundwater, and repeated natural disasters. The 2004 tsunami and 2018 Cyclone Gaja left farmers with poor yields and few reliable freshwater sources.",
    chP2: "Most farmers in the region have no easy way to know what state their soil is in. So fertiliser gets overused, crops get planted in ground that doesn't suit them, and chances for more resilient farming slip by.",
    chP3: "Our answer was a soil testing kit that needs no electricity and no training. If a farmer can fill a jar with water they can read their soil, pick better crops, and farm more sustainably.",

    rHeading: "Understanding The<br />Land And Its People",
    r1h: "Local voices confirmed the region's fragility",
    r1p: "I interviewed two design students from Kerala which is the neighbouring state from Tamil Nadu, and the problems they described sounded exactly like Kameswaram's. Saltwater corroding everything, rains you can't predict, heavy pesticide use, and nowhere for waste to go.",
    r2h: "Soil quality underpins the whole economy",
    r2p: "The desk research kept arriving at the same point. Fertile soil drives crop yield, food security, biodiversity and climate resilience. Meanwhile runoff, erosion and salinity came up again and again as the region's most urgent soil problems.",
    rStat1n: "5,600", rStat1l: "residents of Kameswaram relying on farming &amp; fishing",
    rStat2n: "2004", rStat2l: "and in 2018 the tsunami and Cyclone Gaja events that devastated the region",
    rStat3n: "6", rStat3l: "identified soil problems, from nutrient depletion to salinity",
    rStat4n: "9", rStat4l: "existing organic solutions benchmarked, from biochar to mulching",

    critHeading: "Six Goals,<br />Six Problems",
    crit1t: "Soil Monitoring", crit1d: "Real-time insight into pH, nutrient levels and moisture so farmers can act on their soil's actual state.",
    crit2t: "Crop Selection", crit2d: "Data-driven guidance on which crops suit a farmer's specific soil texture and condition.",
    crit3t: "Sustainability", crit3d: "Practices that maintain soil health while increasing yield and reducing environmental impact.",
    crit4t: "Nutrient Depletion", crit4d: "Decades of chemical fertiliser use have stripped the soil of nitrogen, phosphorus and potassium.",
    crit5t: "Water Retention", crit5d: "Degraded soil struggles to retain water, leaving crops stressed during dry periods.",
    crit6t: "Understanding", crit6d: "Many farmers lack the knowledge or tools to monitor and improve their soil's health.",

    ideaHeading: "From Soil To<br />Ocean Waste",
    ideaBody: "We started by mind mapping around soil, erosion and the seasons, and the map kept growing outwards into noise, air pollution, waste build-up and contaminated drinking water. Early concepts went in every direction. Fertiliser made from fish waste, tools cut from coconut shells and products built out of reclaimed ocean plastic. In the end the simplest idea won: a low-tech kit that tells a farmer what their soil actually is.",

    devHeading: "Testing The<br />Sediment Jar Method",
    devATag: "Sediment Test", devAtext: "Shake soil and water in a jar, leave it overnight, and it settles into sand, silt and clay layers you can measure.",
    devBTag: "Alkalinity Test", devBtext: "Mix soil, water and vinegar. If it bubbles, the soil is alkaline. A second test that needs nothing from a lab.",
    devCTag: "Soil Texture Map", devCtext: "A triangular chart turns the three layer measurements into a soil classification a farmer can act on.",
    devFinalText: "The final kit packs flat: a recycled glass jar, a cardboard ruler and the texture map, tested against soil from all over our campus.",

    cadHeading: "Rendering The<br />Sediment Layers",
    cadBody: "Before a physical kit existed, we rendered the jar in Blender with its sand, silt, clay and water layers, alongside the triangular classification map. The renders did a lot of work in explaining the concept quickly.",

    protoHeading: "Cardboard,<br />Glass &amp; Testing",
    p1phase: "Sample collection", p1h: "Testing real soil samples", p1p: "We pulled soil samples from all over the TU Dublin Grangegorman campus so the method would be proven against a proper range of soil types.",
    p2phase: "Sediment &amp; pH tests", p2h: "Two simple experiments", p2p: "The sediment test (soil and water, left overnight) and the alkalinity test (soil, water and vinegar) both worked with no specialist tools at all. That was the whole point, and it held.",
    p3phase: "Prototyping", p3h: "Cardboard ruler &amp; soil map", p3p: "A cardboard ruler measures each settled layer, and the triangular map turns those numbers into a soil type. We prototyped it all in cardboard so it stays cheap to cut and easy to carry.",

    finalTitle: "Soil Testing Kit",

    resHeading: "What The Testing<br />Confirmed",
    res1n: "3", res1l: "distinct sediment layers reliably separated in every sample",
    res2n: "24<b>hrs</b>", res2l: "settling time needed for accurate layer separation",
    res3n: "2", res3l: "tool-free tests used — sediment separation and alkalinity",
    res4n: "70<b>mm</b>", res4l: "standard glass-bottle diameter specified for accessibility",

    ben1: "A farmer can test their soil with a recycled glass jar, water and a printed guide. No electricity, no lab, no training.",
    ben2: "After mentor feedback we added a reusable digital pH stick and a bilingual English and Tamil collection guide, so the results are clearer and more accurate.",
    ben3: "Everything in the kit is something Kameswaram already has. Glass, cardboard and water for example. That is what makes it genuinely deployable rather than just a nice concept.",

    reflStatement: "Designing For People.",
    refl1: "We never visited Kameswaram, so the research had to carry us. Grounding every choice in real sources and a firsthand interview kept the concept specific instead of generic.",
    refl2: "Our first instincts were technical, sensors and electronics. Understanding what the village actually has pushed us toward the jar, the water and the chart. Which in long term is more beneficial for the local community.",
    refl3: "The pH stick and the bilingual guide both came out of mentor critique. The obvious next step is getting the kit into the hands of farmers in Kameswaram and learning from results from the initial testing in Tamil Nadu",
    refl4: "Designing for someone else's context means designing with their materials and constraints, not ours. The whole kit had to work with what is already lying around."
  });

  /* ---- Other Projects ---- */
  var OTHER = clone(SMILEO, {
    title: "Other Projects",
    cat: "Selected Works · Industrial Design — 2026",
    heroSub: "<b>A selection of explorations</b> across industrial and product design — experiments, side projects, and studies.",
    heroChips: ["Industrial Design", "Concept", "Studies"],
    heroClient: "Selected · Works",
    finalTitle: "Selected Works"
  });

  window.CS_CONTENT = { smileo: SMILEO, reme: REME, uxui: UXUI, other: OTHER };
  window.CS_ORDER = ["smileo", "reme", "uxui", "other"];
})();
