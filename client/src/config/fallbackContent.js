import { FALLBACK_HERO } from './site';

export const FALLBACK_IMAGES = {
  campus:
    'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1800&auto=format&fit=crop',
  classroom:
    'https://images.unsplash.com/photo-1588072432836-e10032774350?q=80&w=1600&auto=format&fit=crop',
  scienceLab:
    'https://images.unsplash.com/photo-1513258496099-48168024aec0?q=80&w=1600&auto=format&fit=crop',
  sports:
    'https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=1600&auto=format&fit=crop',
  arts:
    'https://images.unsplash.com/photo-1511629091441-ee46146481b6?q=80&w=1600&auto=format&fit=crop',
  library:
    'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=1600&auto=format&fit=crop',
  faculty:
    'https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=1200&auto=format&fit=crop',
  event:
    'https://images.unsplash.com/photo-1497486751825-1233686d5d80?q=80&w=1400&auto=format&fit=crop',
  blog:
    'https://images.unsplash.com/photo-1513258496099-48168024aec0?q=80&w=1400&auto=format&fit=crop'
};

export const FALLBACK_HERO_MEDIA = {
  poster: FALLBACK_IMAGES.campus,
  videoWebm: '/videos/bluehill-hero-campus.webm',
  videoMp4: '/videos/7683855-hd_1920_1080_30fps.mp4'
};

export const FALLBACK_PROGRAMS = [
  {
    _id: 'p-1',
    slug: 'jr-kg-sr-kg-foundation',
    level: 'Pre Primary',
    title: 'Jr KG and Sr KG Foundation',
    summary:
      'Play-based learning for early childhood that builds language, confidence, social skills, and joyful curiosity.',
    description:
      'Our kindergarten classrooms blend guided inquiry, storytelling, and sensory exploration. Children build foundational literacy, numeracy, and social-emotional skills through age-appropriate activities.',
    highlights: [
      'Language-rich kindergarten classrooms',
      'Learning-through-play approach',
      'Parent partnership model',
      'Individual growth tracking'
    ],
    heroImage: FALLBACK_IMAGES.classroom
  },
  {
    _id: 'p-2',
    slug: 'grades-1-2-lower-primary',
    level: 'Primary',
    title: 'Grades 1 to 2 Lower Primary',
    summary:
      'Strong foundations in reading, writing, numeracy, and exploratory learning for young learners.',
    description:
      'Students in Grades 1 and 2 develop core subject skills through interactive lessons, theme-based projects, and guided practice.',
    highlights: [
      'Foundational literacy and numeracy',
      'Guided reading program',
      'Weekly creativity studios',
      'Continuous formative assessments'
    ],
    heroImage: FALLBACK_IMAGES.library
  },
  {
    _id: 'p-3',
    slug: 'grades-3-5-upper-primary',
    level: 'Upper Primary',
    title: 'Grades 3 to 5 Upper Primary',
    summary:
      'Concept-based learning with deeper academics, collaboration, and confidence-building activities.',
    description:
      'Upper primary learners engage in stronger conceptual understanding across math, science, language, social studies, and project-based learning.',
    highlights: [
      'Concept-focused classroom learning',
      'Skill-based assessments',
      'Clubs and activity integration',
      'Communication and leadership practice'
    ],
    heroImage: FALLBACK_IMAGES.scienceLab
  },
  {
    _id: 'p-4',
    slug: 'grades-6-8-middle-school',
    level: 'Middle School',
    title: 'Grades 6 to 8 Middle School',
    summary:
      'Academic rigor and skill development designed for pre-teen learners in middle school.',
    description:
      'Middle school students strengthen analytical thinking, communication, and subject depth while preparing for higher academic pathways.',
    highlights: [
      'STEM and language enrichment',
      'Project and presentation based learning',
      'Structured exam preparation habits',
      'Mentorship and wellbeing support'
    ],
    heroImage: FALLBACK_IMAGES.campus
  },
  {
    _id: 'p-5',
    slug: 'sports-performance-academy',
    level: 'Extracurricular',
    title: 'Sports and Wellness Program',
    summary:
      'Structured sports training and wellness activities for students from Jr KG to Grade 8.',
    description:
      'Our sports ecosystem promotes discipline, resilience, and performance through structured training and modern facilities.',
    highlights: [
      'Certified sports coaching',
      'Age-wise fitness routines',
      'Inter-school participation',
      'Teamwork and discipline building'
    ],
    heroImage: FALLBACK_IMAGES.sports
  },
  {
    _id: 'p-6',
    slug: 'creative-clubs-and-arts',
    level: 'Extracurricular',
    title: 'Creative Clubs and Arts',
    summary:
      'Music, art, theatre, and hobby clubs that nurture expression and confidence in children.',
    description:
      'Students explore creativity through guided arts, music, and performance opportunities designed for school-age children.',
    highlights: [
      'Music and visual arts sessions',
      'Theatre and performance practice',
      'Annual day participation',
      'Creative club pathways'
    ],
    heroImage: FALLBACK_IMAGES.arts
  }
];

export const FALLBACK_TESTIMONIALS = [
  {
    _id: 't-1',
    name: 'Sophia Rahman',
    designation: 'Parent',
    message:
      'Bluehill offers a rare balance of academic rigor, creativity, and personal attention for every learner.'
  },
  {
    _id: 't-2',
    name: 'Arjun Mehta',
    designation: 'Alumni',
    message:
      'The mentorship and activity-based learning at Bluehill built my confidence and made my middle school years meaningful.'
  },
  {
    _id: 't-3',
    name: 'Dr. Olivia Carter',
    designation: 'Education Consultant',
    message:
      'Bluehill has created an international campus culture with exceptional faculty and future-ready pedagogy.'
  }
];

export const FALLBACK_BLOGS = [
  {
    _id: 'b-1',
    slug: 'debate-championship-victory',
    title: 'Debate Championship Victory for Bluehill Scholars',
    excerpt:
      'Bluehill students secured first place at the inter-school debate championship with a compelling showcase of research and public speaking.',
    category: 'Achievements',
    publishedAt: '2026-01-10T00:00:00.000Z',
    coverImage:
      'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1400&auto=format&fit=crop',
    content:
      '<p>Bluehill students delivered an outstanding performance in this year\'s debate finals. Their preparation process included structured research workshops, faculty mentorship, and peer review rounds.</p><p>The school continues to invest in communication, critical thinking, and leadership pathways that prepare students for global opportunities.</p>'
  },
  {
    _id: 'b-2',
    slug: 'innovation-week-robotics-showcase',
    title: 'Innovation Week: Robotics and Future Tech Showcase',
    excerpt:
      'From autonomous prototypes to sustainability projects, students presented impactful ideas during Bluehill Innovation Week.',
    category: 'Innovation',
    publishedAt: '2026-01-22T00:00:00.000Z',
    coverImage:
      'https://images.unsplash.com/photo-1513258496099-48168024aec0?q=80&w=1400&auto=format&fit=crop',
    content:
      '<p>Innovation Week brought together students across grades to present robotics and design thinking projects. Judges from academia and industry evaluated creativity, feasibility, and social impact.</p><p>The event reinforces Bluehill\'s commitment to applied STEM learning in real-world contexts.</p>'
  },
  {
    _id: 'b-3',
    slug: 'science-exhibition-campus-highlights',
    title: 'Science Exhibition Highlights from Grades 8 to 12',
    excerpt:
      'Learners demonstrated strong scientific inquiry through interactive experiments, prototypes, and data-led presentations.',
    category: 'Science',
    publishedAt: '2026-02-05T00:00:00.000Z',
    coverImage:
      'https://images.unsplash.com/photo-1588072432836-e10032774350?q=80&w=1400&auto=format&fit=crop',
    content:
      '<p>The annual science exhibition showcased student-led innovation across biology, physics, chemistry, and computing. Visitors explored working models and research-backed demonstrations.</p><p>Bluehill\'s science faculty emphasized inquiry, experimentation, and communication as core scientific competencies.</p>'
  }
];

export const FALLBACK_EVENTS = [
  {
    _id: 'e-1',
    title: 'International Cultural Festival',
    location: 'Bluehill Amphitheatre',
    description:
      'A celebration of global cultures through performances, student showcases, and collaborative exhibits.',
    startDate: '2026-04-12T00:00:00.000Z',
    endDate: '2026-04-12T00:00:00.000Z',
    heroImage:
      'https://images.unsplash.com/photo-1497486751825-1233686d5d80?q=80&w=1400&auto=format&fit=crop'
  },
  {
    _id: 'e-2',
    title: 'Annual Sports Championship',
    location: 'Bluehill Sports Arena',
    description:
      'Track, field, team sports, and athletic showcases featuring students from all grade levels.',
    startDate: '2026-06-20T00:00:00.000Z',
    endDate: '2026-06-22T00:00:00.000Z',
    heroImage:
      'https://images.unsplash.com/photo-1526676037777-05a232554f77?q=80&w=1400&auto=format&fit=crop'
  },
  {
    _id: 'e-3',
    title: 'Bluehill Innovation Summit',
    location: 'Innovation Center',
    description:
      'Research pitches, startup simulations, and keynote sessions on future technologies and leadership.',
    startDate: '2026-08-08T00:00:00.000Z',
    endDate: '2026-08-08T00:00:00.000Z',
    heroImage:
      'https://images.unsplash.com/photo-1513258496099-48168024aec0?q=80&w=1400&auto=format&fit=crop'
  }
];

export const FALLBACK_GALLERY = [
  {
    _id: 'g-1',
    title: 'Modern Library Wing',
    altText: 'Students in modern school library',
    imageUrl:
      'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=1200&auto=format&fit=crop'
  },
  {
    _id: 'g-2',
    title: 'Collaborative Classroom',
    altText: 'Students learning in bright classroom',
    imageUrl:
      'https://images.unsplash.com/photo-1588072432836-e10032774350?q=80&w=1200&auto=format&fit=crop'
  },
  {
    _id: 'g-3',
    title: 'Campus Avenue',
    altText: 'Modern campus pathway',
    imageUrl:
      'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200&auto=format&fit=crop'
  },
  {
    _id: 'g-4',
    title: 'Science Research Lab',
    altText: 'Students in science lab',
    imageUrl:
      'https://images.unsplash.com/photo-1513258496099-48168024aec0?q=80&w=1200&auto=format&fit=crop'
  },
  {
    _id: 'g-5',
    title: 'Sports Day Arena',
    altText: 'School sports ground event',
    imageUrl:
      'https://images.unsplash.com/photo-1526676037777-05a232554f77?q=80&w=1200&auto=format&fit=crop'
  },
  {
    _id: 'g-6',
    title: 'Creative Arts Studio',
    altText: 'Music and arts room',
    imageUrl:
      'https://images.unsplash.com/photo-1511629091441-ee46146481b6?q=80&w=1200&auto=format&fit=crop'
  }
];

export const FALLBACK_FACULTY = [
  {
    _id: 'f-1',
    name: 'Dr. Eleanor Matthews',
    designation: 'Principal',
    department: 'Leadership',
    bio: 'Leads Bluehill with a strong focus on academic excellence, innovation, and inclusive student growth.',
    photo: FALLBACK_IMAGES.faculty
  },
  {
    _id: 'f-2',
    name: 'Marcus Lee',
    designation: 'Head of Secondary',
    department: 'Academic Leadership',
    bio: 'Specializes in curriculum design and future-ready assessment practices.',
    photo:
      'https://images.unsplash.com/photo-1526256262350-7da7584cf5eb?q=80&w=1200&auto=format&fit=crop'
  },
  {
    _id: 'f-3',
    name: 'Nadia Karim',
    designation: 'Head of Primary',
    department: 'Primary Education',
    bio: 'Builds inquiry-led learning systems that strengthen foundational skills.',
    photo:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1200&auto=format&fit=crop'
  },
  {
    _id: 'f-4',
    name: 'Daniel Ortega',
    designation: 'Director of Sports',
    department: 'Athletics',
    bio: 'Develops competitive sports pathways with a focus on discipline and wellbeing.',
    photo:
      'https://images.unsplash.com/photo-1542204625-de293a06df33?q=80&w=1200&auto=format&fit=crop'
  }
];

export const FALLBACK_NOTICES = [
  {
    _id: 'n-1',
    category: 'Academic',
    isPinned: true,
    publishedAt: '2026-02-01T00:00:00.000Z',
    title: 'Term 2 Assessment Calendar Published',
    body:
      'The detailed assessment schedule for Term 2 is now available. Parents can review the calendar from the parent portal.'
  },
  {
    _id: 'n-2',
    category: 'Admissions',
    isPinned: false,
    publishedAt: '2026-01-28T00:00:00.000Z',
    title: 'Admissions Open for 2026-27',
    body:
      'Applications are open across all grade levels. Families are encouraged to schedule campus tours and counseling sessions.'
  },
  {
    _id: 'n-3',
    category: 'Events',
    isPinned: false,
    publishedAt: '2026-01-21T00:00:00.000Z',
    title: 'Annual Cultural Festival Registrations',
    body:
      'Student registrations for performances and exhibition stalls are now open. Contact the events coordinator for details.'
  }
];

export const FALLBACK_HOME_SECTIONS = {
  hero: FALLBACK_HERO,
  about: {
    title: 'Care, Confidence, and Quality Learning from Jr KG to Grade 8',
    text:
      'Bluehill creates a nurturing school environment where children from Jr KG to Grade 8 grow intellectually, socially, and emotionally through balanced academics and activities.'
  },
  cta: {
    title: 'Admissions Open for Jr KG to Grade 8',
    text: 'Book a personalized campus visit and connect with our admissions counselors for your child.'
  }
};
