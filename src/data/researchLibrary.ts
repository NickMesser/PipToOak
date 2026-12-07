export interface ResearchPillar {
  id: string;
  title: string;
  authorsOrOrg: string;
  ageSpan: string;
  coreFinding: string;
  whyUnbiased: string;
  appliedInPipToOak: string;
}

export const RESEARCH_LIBRARY: ResearchPillar[] = [
  {
    id: 'cdc-milestones',
    title: 'Learn the Signs. Act Early. (2022–2025 Revised Milestones)',
    authorsOrOrg: 'CDC & American Academy of Pediatrics',
    ageSpan: 'Ages 2–5 (incl. 24m & 30m)',
    coreFinding:
      'Calibrated to what at least 75% of children achieve by each exact checkpoint (adding a dedicated 30-month check) across social-emotional, language, cognitive, and physical domains.',
    whyUnbiased: 'Gives parents clear, practical developmental visibility without pushing premature academic drills.',
    appliedInPipToOak:
      'Every milestone in our Parent Tracker maps to CDC indicators—especially granular 24m and 30m milestones for two-year-olds.',
  },
  {
    id: 'hirsh-pasek-4-pillars',
    title: 'Four Pillars of Learning & Becoming Brilliant (The 6 Cs)',
    authorsOrOrg: 'Dr. Kathy Hirsh-Pasek & Dr. Roberta Michnick Golinkoff',
    ageSpan: 'Ages 2–12',
    coreFinding:
      'Digital media only produces deep learning when it is Active (minds-on), Engaged (free of flashing distractions), Meaningful (connected to real life), and Socially Interactive (co-play). Thriving humans need 6 Cs: Collaboration, Communication, Content, Critical Thinking, Creative Innovation, and Confidence.',
    whyUnbiased: 'Explicitly rejects rote memorization and flashy "chocolate-covered broccoli" ed-tech apps.',
    appliedInPipToOak:
      'Every game includes a calm low-distraction canvas, zero pop-up ads or loot boxes, and a real-time Co-Play prompt strip.',
  },
  {
    id: 'aap-coviewing',
    title: 'Bridging the Toddler "Video Deficit" via Interactive Co-Viewing',
    authorsOrOrg: 'American Academy of Pediatrics (AAP)',
    ageSpan: 'Ages 2–5',
    coreFinding:
      'Children under 3 learn dramatically less from solitary 2D screens than from real 3D human interaction. Adult co-viewing, responsive conversation, slow pacing, and real-world transfer bridge this gap.',
    whyUnbiased: 'Puts child neurodevelopment ahead of "time on app" engagement metrics.',
    appliedInPipToOak:
      'Age 2 defaults to calm pacing, built-in gentle session wind-down reminders, parent co-play lines, and 1:1 Off-Screen Quests.',
  },
  {
    id: 'harvard-ef',
    title: 'Executive Function: The Brain’s Air Traffic Control',
    authorsOrOrg: 'Center on the Developing Child, Harvard University',
    ageSpan: 'Ages 2–12',
    coreFinding:
      'Working Memory, Inhibitory Control, and Cognitive Flexibility predict lifelong academic resilience, emotional health, and real-world capability more strongly than early rote IQ.',
    whyUnbiased: 'Cross-cutting life skill that empowers math, reading, friendships, and emotional calm equally.',
    appliedInPipToOak:
      'Dedicated Brain Boss progression: Freeze-Dance (2y), Rule-Switch Sorting (3y), Pip Says (4y), Memory Stones (5y), Opposite Day (6–7y), Dual-Rule Trails (8–9y), Project Architect (10–12y).',
  },
  {
    id: 'montessori-practical-life',
    title: 'Sensitive Periods & Practical Life Independence',
    authorsOrOrg: 'Maria Montessori; Empirical RCTs by Angeline Lillard et al.',
    ageSpan: 'Ages 2–12',
    coreFinding:
      'Sensitive periods for Order (1–3y), Refined Movement (1.5–4y), Independence (2.5–6y), and Community Reasoning (6–12y) flourish through real practical work. Controlled studies confirm gains in fine-motor mastery, executive function, and long-term adult well-being.',
    whyUnbiased: 'Values cooking, tidying, dressing, budgeting, and caring for others as much as textbook subjects.',
    appliedInPipToOak:
      'Every age group has dedicated Practical Life games & real home quests—from washing veggies (Age 2) to first-aid triage and meal budgeting (Ages 10–12).',
  },
  {
    id: 'clements-sarama-math',
    title: 'Early Mathematics Learning Trajectories',
    authorsOrOrg: 'Dr. Douglas Clements & Dr. Julie Sarama',
    ageSpan: 'Ages 2–8+',
    coreFinding:
      'Children construct real number sense through visual trajectories—perceptual subitizing (1–3 at age 3, 4 at age 4), conceptual part-whole subitizing (age 5), AB/AAB patterning, and spatial arrays (ages 6–7)—far more effectively than rote counting drills.',
    whyUnbiased: 'Meets each child at their exact visual-conceptual stage without math anxiety.',
    appliedInPipToOak:
      'Math Garden scales directly along Clements & Sarama stages from Big/Small (2y) → Quick-Peek Subitizing (3–4y) → 5/10-Frames (5y) → Arrays (6–7y) → Fractions & Probability (8–12y).',
  },
  {
    id: 'uttal-spatial',
    title: 'Malleability of Spatial Skills & STEM Transfer Meta-Analysis',
    authorsOrOrg: 'Uttal, Newcombe et al. (2013), Psychological Bulletin (217 studies)',
    ageSpan: 'Ages 2–12',
    coreFinding:
      'Spatial reasoning is highly trainable (Hedges’ g = 0.47 overall; g ≈ 0.96 in early childhood), durable over time, eliminates gender gaps, and transfers broadly to mathematics, engineering, and science.',
    whyUnbiased: 'Tactile puzzles, blocks, maps, symmetry, and spatial language benefit every child regardless of background.',
    appliedInPipToOak:
      'Shape Nesting (2y), Tangram Critters (4y), Mirror Symmetry (5y), 90° Rotation (6–7y), Compass Maps (6–7y), and Scaled Blueprints (10–12y).',
  },
  {
    id: 'science-of-reading',
    title: 'Whitehurst Dialogic Reading & Scarborough’s Reading Rope',
    authorsOrOrg: 'Grover Whitehurst; Hollis Scarborough; Science of Reading Consensus',
    ageSpan: 'Ages 2–12',
    coreFinding:
      'Early oral language thrives on interactive PEER/CROWD conversations (2–4y), while skilled reading weaves automatic Word Recognition (phonological awareness + decoding) tightly with strategic Language Comprehension (vocabulary + background knowledge + reasoning).',
    whyUnbiased: 'Combines joyful storytelling & conversation with proven systematic phonics—never sacrificing comprehension or play.',
    appliedInPipToOak:
      'Peekaboo Meadow & Two-Word Maker (2y) → Who/What/Where (3y) → Rhymes (4y) → CVC Loom (5y) → Inference (6–7y) → Word Roots (8–9y) → Fact-Checking (10–12y).',
  },
  {
    id: 'casel-sel',
    title: 'Developmental Social-Emotional Learning (SEL) Arc',
    authorsOrOrg: 'CASEL & Mildred Parten Social Play Framework',
    ageSpan: 'Ages 2–12',
    coreFinding:
      'Emotional skill grows progressively from adult coregulation & naming basic feelings (2–3y) → self-calming & differing preferences (4–5y) → matching reaction to problem size (6–8y) → reframing thoughts & multi-party empathy (9–12y).',
    whyUnbiased: 'Treats empathy, calm, and conflict resolution as core human literacies alongside math and science.',
    appliedInPipToOak:
      'Heart Garden adapts its emotional scenarios and calm breathing pacer to every developmental tier.',
  },
  {
    id: 'ngss-causal',
    title: 'Born Scientists: Causal Reasoning & NGSS Inquiry',
    authorsOrOrg: 'Alison Gopnik, David Sobel, Deena Weisberg & NGSS Framework',
    ageSpan: 'Ages 2–12',
    coreFinding:
      'Toddlers intuitively test deterministic causes; preschoolers form "what-if" hypotheses; older kids master variable isolation and systemic models. Active phenomenon-driven science boosts literacy too.',
    whyUnbiased: 'Teaches HOW to investigate reality rather than memorizing trivia.',
    appliedInPipToOak:
      'Wonder Lab spans Tap-to-Discover Cause (2y) → Sink/Float (3y) → Sprout Lab (4y) → Ramps (5y) → Food Chains (6–7y) → Fair-Test Gliders (8–9y) → Watershed Sim (10–12y).',
  },
  {
    id: 'music-opera',
    title: 'Rhythm, Music & Whole-Brain Auditory-Motor Maturation',
    authorsOrOrg: 'Aniruddh Patel (OPERA Hypothesis) & USC Brain and Creativity Institute',
    ageSpan: 'Ages 2–12',
    coreFinding:
      'Active rhythm and music synchronization thickens the corpus callosum, accelerates phonological speech segmentation (helping reading), and boosts inhibitory executive function as effectively as exercise.',
    whyUnbiased: 'Frames music & art as core brain catalysts—not optional extras.',
    appliedInPipToOak:
      'Pentatonic Xylophone (2y, every note harmonizes!), Drum Echo (3y), 4-Beat Melody Loom (5y), Rhythm Grid (6–7y), Chord & Multi-Track Studios (8–12y).',
  },
  {
    id: 'sdt-finland-oecd',
    title: 'Intrinsic Motivation (SDT), Finnish Play ECEC, Jump$tart & OECD 2030',
    authorsOrOrg: 'Deci & Ryan (SDT); Finland ECEC; Jump$tart; OECD Learning Compass',
    ageSpan: 'Ages 2–12',
    coreFinding:
      'Extrinsic point-grinding triggers the overjustification effect and erodes curiosity. Autonomy, Competence, Relatedness, joyful play, financial/civic agency, and epistemic vigilance build resilient lifelong learners.',
    whyUnbiased: 'Zero manipulative streaks, zero leaderboards, zero commercial bias—pure curiosity and real-life readiness.',
    appliedInPipToOak:
      'Gentle celebration feedback, non-punitive learning, Needs/Wants → Spend/Save/Give → Unit Pricing → Fact-Checking & First-Aid real-life studios.',
  },
];
