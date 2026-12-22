export type ProjectCategory =
  | "Motion Graphics"
  | "Narrative"
  | "Documentary"
  | "Commercial"
  | "Music Film";

export interface ProjectCollaborator {
  role: string;
  name: string;
}

export interface ProjectGalleryStill {
  src: string;
  alt: string;
  caption: string;
  aspect?: "wide" | "cinema";
}

export interface ProjectProcessNote {
  phase: string;
  title: string;
  detail: string;
}

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  role: string;
  year: string;
  runtime: string;
  format: string;
  featured: boolean;
  isSample: boolean;
  thumbnail: {
    src: string;
    alt: string;
  };
  heroStill: {
    src: string;
    alt: string;
  };
  video?: {
    src: string;
    poster: string;
    captionsSrc: string;
    durationLabel: string;
    aspectRatio?: "landscape" | "portrait";
    transcript: string[];
  };
  context: string;
  editorialApproach: string;
  processNotes: ProjectProcessNote[];
  collaborators: ProjectCollaborator[];
  gallery: ProjectGalleryStill[];
}

export interface ExperienceEntry {
  year: string;
  project: string;
  category: ProjectCategory;
  role: string;
  production: string;
}

export interface PhilosophyPrinciple {
  number: string;
  title: string;
  body: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export interface EditorProfile {
  name: string;
  monogram: string;
  title: string;
  location: string;
  availability: string;
  email: string;
  sampleNotice: string;
  positioningHeadline: string;
  positioningLead: string;
  editorialStatement: string;
  aboutIntro: string[];
  portrait: {
    src: string;
    alt: string;
  };
  specialties: string[];
  tools: string[];
  philosophy: PhilosophyPrinciple[];
  selectedExperience: ExperienceEntry[];
  socials: SocialLink[];
}

export interface ShowreelConfig {
  title: string;
  subtitle: string;
  durationLabel: string;
  videoSrc: string;
  posterSrc: string;
  posterAlt: string;
  captionsSrc: string;
  transcript: string[];
}

/**
 * Structured portfolio content.
 * Replace sample values in this file to update the entire site without editing layout components.
 * Note: All entries below are clearly marked sample entries; no real-world clients, awards,
 * testimonials, or third-party credits have been fabricated.
 */
export const editorProfile: EditorProfile = {
  name: "Mara Lind",
  monogram: "ML",
  title: "Film & Digital Editor",
  location: "Sample Studio — Available Worldwide",
  availability: "Booking select projects for Q2 / Q3",
  email: "hello@example.com",
  sampleNotice:
    "Sample portfolio edition — replace sample credits, reels, and contact details in src/data/portfolio.ts.",
  positioningHeadline: "Rhythm, restraint, and the cut that stays with you.",
  positioningLead:
    "Independent film and digital editor shaping narrative shorts, character-driven documentaries, and cinema-grade brand films—from raw dailies to picture lock.",
  editorialStatement:
    "Good editing disappears into feeling. Every cut is a decision about time: when to hold a breath on a quiet face, when to let sound lead the eye, and what to leave on the floor so the frame can speak.",
  aboutIntro: [
    "I work closely with directors, cinematographers, and sound designers from assembly through final picture lock. Whether untangling forty hours of observational documentary footage or distilling a commercial film down to thirty intentional seconds, my focus stays on emotional pacing over spectacle.",
    "This portfolio layout is populated with clearly identified sample projects and credits so prospective clients can inspect structure, visual pacing, and case-study depth before replacing the data module with live production work.",
  ],
  portrait: {
    src: "/images/editor-portrait.jpg",
    alt: "Moody photograph of a dark charcoal and warm walnut post-production film editing desk lit by an amber desk lamp beside a softly blurred reference monitor.",
  },
  specialties: [
    "Offline Narrative Assembly",
    "Documentary Structure & Story Shaping",
    "Commercial & Launch Film Pacing",
    "Sound-Led Cutting & Temp Mixes",
    "Director's Cuts & Theatrical Trailers",
  ],
  tools: [
    "Avid Media Composer",
    "DaVinci Resolve Studio",
    "Adobe Premiere Pro",
    "Frame.io Review Workflows",
    "Pro Tools Prep & Turnover",
  ],
  philosophy: [
    {
      number: "01",
      title: "Listen before cutting",
      body: "Room tone, breath, and cadence often reveal the true cut point long before the image does. Sound carries continuity so the eye never feels hurried.",
    },
    {
      number: "02",
      title: "Hold the frame a beat longer",
      body: "Speed is easy; tension requires restraint. Letting a single performance sit in silence often delivers more impact than three rapid reactions.",
    },
    {
      number: "03",
      title: "Protect the director's voice",
      body: "An edit suite works best as a calm, candid room where rough ideas can breathe, structural honesty comes first, and every version sharpens intent.",
    },
  ],
  selectedExperience: [
    {
      year: "2026",
      project: "Still Water (Sample Short)",
      category: "Narrative",
      role: "Lead Editor",
      production: "Sample Independent Production",
    },
    {
      year: "2026",
      project: "The Glass Foundry (Sample Documentary)",
      category: "Documentary",
      role: "Editor & Story Structure",
      production: "Sample Documentary Unit",
    },
    {
      year: "2025",
      project: "Nocturne Transit (Sample Spec)",
      category: "Commercial",
      role: "Offline & Rhythm Editor",
      production: "Sample Commercial Collective",
    },
    {
      year: "2025",
      project: "Quiet Hours (Sample Music Film)",
      category: "Music Film",
      role: "Editor",
      production: "Sample Acoustic Session",
    },
    {
      year: "2024",
      project: "Architecture of Silence (Sample Film)",
      category: "Documentary",
      role: "Lead Editor",
      production: "Sample Cultural Archive",
    },
    {
      year: "2024",
      project: "Afterlight (Sample Scene Study)",
      category: "Narrative",
      role: "Assembly & Picture Editor",
      production: "Sample Narrative Lab",
    },
  ],
  socials: [
    {
      label: "Vimeo",
      href: "https://vimeo.com",
      handle: "vimeo.com/sample-editor",
    },
    {
      label: "Instagram",
      href: "https://instagram.com",
      handle: "@sample.editor",
    },
    {
      label: "Letterboxd",
      href: "https://letterboxd.com",
      handle: "letterboxd.com/sample-editor",
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com",
      handle: "in/sample-editor",
    },
  ],
};

export const showreelConfig: ShowreelConfig = {
  title: "Selected Works Reel — Sample Preview",
  subtitle: "Narrative, Documentary & Commercial Excerpts · 2024–2026",
  durationLabel: "00:18",
  videoSrc: "/media/showreel-preview.mp4",
  posterSrc: "/images/hero-reel-poster.jpg",
  posterAlt:
    "Lone silhouette standing on a rain-slicked concrete overpass at dusk illuminated by warm amber reflections.",
  captionsSrc: "/media/showreel-captions.vtt",
  transcript: [
    "00:00 — Opening frame: dusk rain across a modernist concrete overpass; ambient city wash fades into low room tone.",
    "00:04 — Cut to Still Water (Sample Narrative): mist drifting across a timber boathouse illuminated by a single tungsten lantern.",
    "00:08 — Cut to The Glass Foundry (Sample Documentary): molten amber glass shaped in deep shadow, paced on workshop cadence.",
    "00:12 — Cut to Nocturne Transit (Sample Commercial): matte dark coupe moving beneath warm linear tunnel lights.",
    "00:15 — Final beat: solo cellist in Quiet Hours (Sample Music Film) holding a sustained note as light fades to obsidian.",
  ],
};

export const projectCategories: Array<"All" | ProjectCategory> = [
  "All",
  "Motion Graphics",
  "Narrative",
  "Documentary",
  "Commercial",
  "Music Film",
];

export const projects: Project[] = [
  {
    slug: "editor-rhythm-reel",
    title: "Rhythm & Pacing",
    subtitle:
      "9:16 editorial motion reel pairing 2.0s rhythmic cuts with a sweeping NLE playhead.",
    category: "Motion Graphics",
    role: "Picture & Motion Editor",
    year: "2026",
    runtime: "00:16",
    format: "9:16 · 30fps · -16 LUFS",
    featured: true,
    isSample: true,
    thumbnail: {
      src: "/images/reel-editor-rhythm-poster.jpg",
      alt: "Vertical 9:16 editorial motion frame showing a dark tunnel still, Pacing typography, and a gold NLE playhead.",
    },
    heroStill: {
      src: "/images/reel-editor-rhythm-poster.jpg",
      alt: "Vertical 9:16 editorial motion frame from Rhythm & Pacing.",
    },
    video: {
      src: "/media/reel-editor-rhythm.mp4",
      poster: "/images/reel-editor-rhythm-poster.jpg",
      captionsSrc: "/media/reel-editor-rhythm.vtt",
      durationLabel: "00:16 Editorial Reel",
      aspectRatio: "portrait",
      transcript: [
        "00:00 — The Cut Is Where Story Lives — 2.0s rhythmic pacing study.",
        "00:04 — Breath & Continuity — cutting on physical gesture and sound cues.",
        "00:08 — Restraint & Tension — holding the frame a beat longer.",
        "00:12 — Light & Time — Picture Lock by Mara Lind.",
      ],
    },
    context:
      "An original 9:16 motion-graphics reel designed to communicate editorial craft in sixteen seconds—combining live NLE playhead tracking, SMPTE metadata, and disciplined two-second picture cuts.",
    editorialApproach:
      "Every cut lands on a synthesized sub-bass and percussive click every 2.0 seconds, pairing serif editorial principles with widescreen plates adapted cleanly for vertical mobile viewing.",
    processNotes: [
      {
        phase: "01 · Rhythm",
        title: "8 beats at 2.0s intervals",
        detail:
          "Structured around eight distinct editorial pillars—Cut, Pacing, Breath, Continuity, Restraint, Tension, Light, and Picture Lock.",
      },
      {
        phase: "02 · Sound Design",
        title: "Synthesized beat markers",
        detail:
          "Built subtle low-end pulses and crisp transient clicks directly in ffmpeg and normalized to -16 LUFS.",
      },
    ],
    collaborators: [
      { role: "Editor & Motion", name: "Sample Original Reel" },
      { role: "Format", name: "720×1280 · H.264 30fps" },
      { role: "Audio", name: "AAC Stereo · -16 LUFS" },
    ],
    gallery: [
      {
        src: "/images/reel-editor-rhythm-poster.jpg",
        alt: "Vertical 9:16 frame showing Pacing title and gold NLE playhead.",
        caption: "Beat 02 — Pacing: momentum in shadow with live timeline scrub.",
        aspect: "wide",
      },
      {
        src: "/images/reel-timeline-craft-poster.jpg",
        alt: "NLE timeline breakdown UI showing V1, V2, and A1 tracks.",
        caption: "Companion timeline breakdown visual language.",
        aspect: "wide",
      },
    ],
  },
  {
    slug: "timeline-to-picture-lock",
    title: "Timeline to Picture Lock",
    subtitle:
      "Dark-UI motion breakdown of an editor's suite workflow from 40-hour dailies to final turnover.",
    category: "Motion Graphics",
    role: "Offline & Workflow Editor",
    year: "2026",
    runtime: "00:16",
    format: "9:16 · 30fps · NLE UI",
    featured: false,
    isSample: true,
    thumbnail: {
      src: "/images/reel-timeline-craft-poster.jpg",
      alt: "Dark charcoal NLE timeline breakdown showing V2, V1, and A1 tracks beneath a lakeside frame.",
    },
    heroStill: {
      src: "/images/reel-timeline-craft-poster.jpg",
      alt: "Vertical 9:16 frame from Timeline to Picture Lock.",
    },
    video: {
      src: "/media/reel-timeline-craft.mp4",
      poster: "/images/reel-timeline-craft-poster.jpg",
      captionsSrc: "/media/reel-timeline-craft.vtt",
      durationLabel: "00:16 Workflow Reel",
      aspectRatio: "portrait",
      transcript: [
        "00:00 — Stage 01 Assembly — 40 hours of dailies distilled into story beats.",
        "00:04 — Stage 02 Radio Cut — dialogue and room tone lead the timeline.",
        "00:08 — Stage 03 Fine Cut — rhythm, restraint, and trimming redundant reactions.",
        "00:12 — Stage 04 Turnover — Picture Lock with AAF, EDL, and reference pass.",
      ],
    },
    context:
      "Inspired by dark-mode UI motion graphics, this original 16-second piece visualizes how an editor transforms raw dailies into a locked timeline.",
    editorialApproach:
      "Uses a custom obsidian-and-charcoal NLE track layout (V2 titles, V1 picture, A1 dialogue/score) with a sweeping playhead to show progression from Assembly to Picture Lock.",
    processNotes: [
      {
        phase: "01 · UI Motion",
        title: "Progressive multi-track timeline",
        detail:
          "Each 4-second stage expands V1, V2, and A1 track density as the cut tightens from rough assembly to turnover.",
      },
      {
        phase: "02 · Clarity",
        title: "Specs-first framing",
        detail:
          "Displays frame rate, aspect ratio, loudness target, and deliverable format cleanly inside the suite card.",
      },
    ],
    collaborators: [
      { role: "Editor & Motion", name: "Sample Original Reel" },
      { role: "Format", name: "720×1280 · H.264 30fps" },
      { role: "Audio", name: "AAC Stereo · -16 LUFS" },
    ],
    gallery: [
      {
        src: "/images/reel-timeline-craft-poster.jpg",
        alt: "NLE timeline breakdown UI showing V2, V1, and A1 tracks.",
        caption: "Stage 01 — Mapping silence and eye-lines from 40 hours of dailies.",
        aspect: "wide",
      },
    ],
  },
  {
    slug: "kinetic-title-craft",
    title: "Kinetic Title & Sound",
    subtitle:
      "High-contrast editorial typography reel distilling an editor's philosophy on beat.",
    category: "Motion Graphics",
    role: "Motion & Title Designer",
    year: "2026",
    runtime: "00:14",
    format: "9:16 · 30fps · Kinetic Type",
    featured: false,
    isSample: true,
    thumbnail: {
      src: "/images/reel-kinetic-titles-poster.jpg",
      alt: "High-contrast gold and obsidian kinetic typography card reading Tension and Release.",
    },
    heroStill: {
      src: "/images/reel-kinetic-titles-poster.jpg",
      alt: "Vertical 9:16 frame from Kinetic Title & Sound.",
    },
    video: {
      src: "/media/reel-kinetic-titles.mp4",
      poster: "/images/reel-kinetic-titles-poster.jpg",
      captionsSrc: "/media/reel-kinetic-titles.vtt",
      durationLabel: "00:14 Kinetic Reel",
      aspectRatio: "portrait",
      transcript: [
        "00:00 — Good editing disappears into feeling.",
        "00:04 — Silence before sound — tension and release.",
        "00:08 — Every frame earned across narrative, documentary, and commercial work.",
        "00:12 — Mara Lind — Film & Digital Editor.",
      ],
    },
    context:
      "A 14-second pure kinetic-typography reel built strictly from the portfolio's obsidian, charcoal, ivory, and gold design system.",
    editorialApproach:
      "Alternates restrained serif statements with bold sans-serif punchlines and an inverted gold contrast card on the midpoint beat to demonstrate typographic rhythm and pacing.",
    processNotes: [
      {
        phase: "01 · Typography",
        title: "Editorial serif + bold sans contrast",
        detail:
          "Pairs Georgia editorial headlines with clean sans-serif punchlines and monospaced timecode stamps.",
      },
      {
        phase: "02 · Pacing",
        title: "Midpoint color inversion",
        detail:
          "Flips the 04 // CONTRAST card to solid gold with obsidian type at 00:06 to create a sharp visual accent.",
      },
    ],
    collaborators: [
      { role: "Editor & Motion", name: "Sample Original Reel" },
      { role: "Format", name: "720×1280 · H.264 30fps" },
      { role: "Audio", name: "AAC Stereo · -16 LUFS" },
    ],
    gallery: [
      {
        src: "/images/reel-kinetic-titles-poster.jpg",
        alt: "Gold and obsidian kinetic title card reading Tension and Release.",
        caption: "Midpoint beat — full-frame gold inversion on the fourth cut.",
        aspect: "wide",
      },
    ],
  },
  {
    slug: "still-water",
    title: "Still Water",
    subtitle: "Sample Narrative Short — Atmospheric drama shaped around silence and memory.",
    category: "Narrative",
    role: "Lead Editor",
    year: "2026",
    runtime: "14 min",
    format: "2.39:1 · 4K Cinema (Sample)",
    featured: true,
    isSample: true,
    thumbnail: {
      src: "/images/project-still-water.jpg",
      alt: "Weathered wooden boathouse beside a glassy mountain lake at blue hour with one warm amber window reflecting on dark water.",
    },
    heroStill: {
      src: "/images/project-still-water.jpg",
      alt: "Widescreen frame from Still Water showing a lakeside boathouse glowing softly in deep twilight.",
    },
    video: {
      src: "/media/showreel-preview.mp4",
      poster: "/images/project-still-water.jpg",
      captionsSrc: "/media/showreel-captions.vtt",
      durationLabel: "00:18 Sample Sequence",
      transcript: [
        "00:00 — Sample reel excerpt highlighting atmospheric transitions and held visual beats.",
        "00:04 — Exterior twilight establishing shot of the lakeside boathouse with natural ambient room tone.",
        "00:10 — Pacing study contrasting slow cross-dissolves with clean straight cuts on sound cues.",
      ],
    },
    context:
      "Conceived as a quiet chamber drama set across a single winter evening, this sample case study illustrates how minimal dialogue and long visual holds can carry narrative momentum without relying on expository montage.",
    editorialApproach:
      "The assembly began by stripping away nearly a third of scripted dialogue, letting eye-lines, water acoustics, and off-screen footsteps carry emotional turns. Cuts were timed to natural breath intervals so the film's final confrontation lands with earned stillness.",
    processNotes: [
      {
        phase: "01 · Assembly",
        title: "Mapping silence as dialogue",
        detail:
          "Built the first radio cut using only location ambience and unscripted pauses to identify where visual beats already answered emotional questions.",
      },
      {
        phase: "02 · Pacing",
        title: "Restraining the cross-cut",
        detail:
          "Replaced rapid shot-reverse-shot coverage with extended single takes, reserving close-ups exclusively for moments of irreversible decision.",
      },
      {
        phase: "03 · Turnover",
        title: "Sound-first picture lock",
        detail:
          "Delivered clean AAF and frame-accurate reference markers so the re-recording mixer could weave interior tungsten hum against exterior water.",
      },
    ],
    collaborators: [
      { role: "Director", name: "Sample Director Credit" },
      { role: "Cinematography", name: "Sample DP Credit" },
      { role: "Sound Design", name: "Sample Sound Credit" },
      { role: "Colorist", name: "Sample Color Credit" },
      { role: "Production", name: "Sample Independent Production" },
    ],
    gallery: [
      {
        src: "/images/project-still-water.jpg",
        alt: "Lakeside timber boathouse bathed in blue-hour twilight with warm interior lantern light.",
        caption: "Opening establishing beat — held seven seconds before the first interior cut.",
        aspect: "cinema",
      },
      {
        src: "/images/hero-reel-poster.jpg",
        alt: "Solitary figure on a rain-slicked overpass framed against distant blurred twilight.",
        caption: "Act two transition — wet asphalt reflection bridging exterior solitude to memory.",
        aspect: "wide",
      },
      {
        src: "/images/project-afterlight.jpg",
        alt: "Two figures seated quietly across a dark wood booth viewed through rain-streaked glass.",
        caption: "Closing dialogue rhythm — played predominantly from outside the glass for restraint.",
        aspect: "wide",
      },
    ],
  },
  {
    slug: "the-glass-foundry",
    title: "The Glass Foundry",
    subtitle: "Sample Documentary Short — Tactile portrait of craft, heat, and repetition.",
    category: "Documentary",
    role: "Editor & Story Structure",
    year: "2026",
    runtime: "11 min",
    format: "16:9 · Observational Doc (Sample)",
    featured: true,
    isSample: true,
    thumbnail: {
      src: "/images/project-glass-foundry.jpg",
      alt: "Molten amber glass glowing on a steel blowpipe inside a dark workshop illuminating gloved hands and dust motes.",
    },
    heroStill: {
      src: "/images/project-glass-foundry.jpg",
      alt: "Close observational documentary frame of molten amber glass glowing against deep foundry shadows.",
    },
    context:
      "A sample craft-documentary case study structured from unscripted workshop observation and intimate voice interviews—designed to honor physical process without over-explaining it.",
    editorialApproach:
      "Rather than anchoring the timeline to talking heads, interview lines were folded underneath hands at work: furnace doors opening, shears cutting molten glass, and cooling rhythms dictating the edit's tempo.",
    processNotes: [
      {
        phase: "01 · Paper Edit",
        title: "Finding thematic arcs in observation",
        detail:
          "Cataloged dailies by physical gesture—gathering, blowing, annealing—so the documentary structure mirrored the lifecycle of a single vessel.",
      },
      {
        phase: "02 · Rhythm",
        title: "Cutting to furnace percussion",
        detail:
          "Timed visual cuts to metallic clinks, flame intake, and breathing cycles, allowing voiceover to enter only when images opened space for reflection.",
      },
      {
        phase: "03 · Refinement",
        title: "Trimming redundancy",
        detail:
          "Cut four minutes from the rough assembly by trusting tactile close-ups to communicate mastery faster than verbal explanation.",
      },
    ],
    collaborators: [
      { role: "Director", name: "Sample Documentary Director" },
      { role: "Cinematography", name: "Sample Camera Unit" },
      { role: "Original Score", name: "Sample Composer Credit" },
      { role: "Production", name: "Sample Documentary Unit" },
    ],
    gallery: [
      {
        src: "/images/project-glass-foundry.jpg",
        alt: "Glowing amber glass held on a blowpipe inside a shadowed workshop.",
        caption: "Primary motif — molten light emerging from obsidian workshop shadow.",
        aspect: "cinema",
      },
      {
        src: "/images/project-architecture-silence.jpg",
        alt: "Sharp beam of late afternoon light cutting diagonally across textured concrete stone.",
        caption: "Finished work epilogue — quiet gallery light contrasting with the furnace floor.",
        aspect: "wide",
      },
    ],
  },
  {
    slug: "nocturne-transit",
    title: "Nocturne Transit",
    subtitle: "Sample Commercial Spec — Kinetic precision pared down to light, metal, and pulse.",
    category: "Commercial",
    role: "Offline & Rhythm Editor",
    year: "2025",
    runtime: "01:30",
    format: "2.39:1 · Brand Film (Sample)",
    featured: true,
    isSample: true,
    thumbnail: {
      src: "/images/project-nocturne-transit.jpg",
      alt: "Minimalist matte-black coupe gliding through a brutalist concrete tunnel lit by warm amber overhead strip lights.",
    },
    heroStill: {
      src: "/images/project-nocturne-transit.jpg",
      alt: "Widescreen commercial still of a dark coupe in a dimly lit concrete architectural tunnel.",
    },
    context:
      "A sample commercial launch film study demonstrating tight pacing, graphic match-cuts, and tactile sound integration across 90-second, 30-second, and 15-second deliverables.",
    editorialApproach:
      "Built around geometric light lines and restrained speed ramps—avoiding hyperactive flash-cutting in favor of deliberate momentum that lets industrial design details register cleanly.",
    processNotes: [
      {
        phase: "01 · Select Reels",
        title: "Matching light trajectories",
        detail:
          "Grouped shots by reflection direction and camera velocity so transitions feel continuous even across hard cuts.",
      },
      {
        phase: "02 · Cutdowns",
        title: "Designing modular 90s / 30s / 15s arcs",
        detail:
          "Engineered each cutdown independently from raw selects rather than shrinking the hero cut, preserving breath at every runtime.",
      },
    ],
    collaborators: [
      { role: "Director", name: "Sample Commercial Director" },
      { role: "Cinematography", name: "Sample DP Credit" },
      { role: "Sound & Mix", name: "Sample Audio House" },
      { role: "Production", name: "Sample Commercial Collective" },
    ],
    gallery: [
      {
        src: "/images/project-nocturne-transit.jpg",
        alt: "Matte charcoal coupe under linear amber tunnel lighting.",
        caption: "Hero tunnel pass — matched reflections across three consecutive camera mounts.",
        aspect: "cinema",
      },
      {
        src: "/images/hero-reel-poster.jpg",
        alt: "Rain-slicked concrete overpass illuminated by soft twilight amber.",
        caption: "Opening atmosphere — establishing urban stillness prior to ignition.",
        aspect: "wide",
      },
    ],
  },
  {
    slug: "quiet-hours",
    title: "Quiet Hours",
    subtitle: "Sample Music Film — Live acoustic performance cut as an intimate visual score.",
    category: "Music Film",
    role: "Editor",
    year: "2025",
    runtime: "05:40",
    format: "16:9 · Live Session (Sample)",
    featured: true,
    isSample: true,
    thumbnail: {
      src: "/images/project-quiet-hours.jpg",
      alt: "Solo cellist performing on a dark stage inside a brutalist concert hall beneath a single warm amber spotlight.",
    },
    heroStill: {
      src: "/images/project-quiet-hours.jpg",
      alt: "Wide performance still of a cellist framed in chiaroscuro amber spotlight inside an empty hall.",
    },
    context:
      "A sample single-take-inspired music film blending three synchronized camera angles of a solo cello composition performed in an empty concrete hall.",
    editorialApproach:
      "Instead of cutting on every bar or downbeat, camera transitions follow bow phrasing and dynamic swells—holding wide frames during delicate passages and moving close only when the strings press into resonance.",
    processNotes: [
      {
        phase: "01 · Sync & Multicam",
        title: "Phrasing over tempo",
        detail:
          "Marked musical breaths and harmonic shifts directly on the timeline so edits support phrasing rather than competing with the musician.",
      },
      {
        phase: "02 · Restraint",
        title: "Fewer cuts, stronger scale",
        detail:
          "Reduced total cut count by half between rough and fine cut, letting the architectural emptiness of the hall carry visual tension.",
      },
    ],
    collaborators: [
      { role: "Director", name: "Sample Music Director" },
      { role: "Performer", name: "Sample Musician Credit" },
      { role: "Recording Engineer", name: "Sample Audio Credit" },
      { role: "Production", name: "Sample Acoustic Session" },
    ],
    gallery: [
      {
        src: "/images/project-quiet-hours.jpg",
        alt: "Cellist illuminated by a single diagonal amber spotlight in a concrete hall.",
        caption: "Second movement hold — unbroken 42-second wide angle during diminuendo.",
        aspect: "cinema",
      },
      {
        src: "/images/project-architecture-silence.jpg",
        alt: "Monolithic concrete hall bathed in diagonal golden light.",
        caption: "Acoustic room-tone prelude before the first bow stroke.",
        aspect: "wide",
      },
    ],
  },
  {
    slug: "architecture-of-silence",
    title: "Architecture of Silence",
    subtitle: "Sample Cultural Documentary — How light moves through monolithic concrete spaces.",
    category: "Documentary",
    role: "Lead Editor",
    year: "2024",
    runtime: "08:20",
    format: "16:9 · Essay Film (Sample)",
    featured: false,
    isSample: true,
    thumbnail: {
      src: "/images/project-architecture-silence.jpg",
      alt: "Brutalist concrete gallery interior crossed by a sharp diagonal beam of late afternoon golden light.",
    },
    heroStill: {
      src: "/images/project-architecture-silence.jpg",
      alt: "Architectural study of golden sunlight traversing dark stone and concrete surfaces.",
    },
    context:
      "A sample architectural essay film tracking sunlight across a single brutalist gallery from dawn to dusk, paired with spare spoken notes on material permanence.",
    editorialApproach:
      "Structured strictly chronologically around solar progression—letting exposure shifts, footsteps, and subtle dissolves convey the passage of nine hours within eight minutes.",
    processNotes: [
      {
        phase: "01 · Sequence",
        title: "Editing by shadow angle",
        detail:
          "Arranged static locked-off plates by shadow geometry so each dissolve advances both time and spatial perspective.",
      },
      {
        phase: "02 · Narration",
        title: "Leaving air between sentences",
        detail:
          "Spaced brief essay excerpts twenty to thirty seconds apart so viewers experience the architecture directly.",
      },
    ],
    collaborators: [
      { role: "Director", name: "Sample Essay Director" },
      { role: "Cinematography", name: "Sample Architectural Unit" },
      { role: "Production", name: "Sample Cultural Archive" },
    ],
    gallery: [
      {
        src: "/images/project-architecture-silence.jpg",
        alt: "Golden light beam on dark concrete gallery floor.",
        caption: "16:40 plate — peak diagonal shadow across the east gallery corridor.",
        aspect: "cinema",
      },
      {
        src: "/images/project-quiet-hours.jpg",
        alt: "Shadowed brutalist concert interior lit by warm spotlight.",
        caption: "Evening resonance study — contrasting natural sunlight with artificial beam.",
        aspect: "wide",
      },
    ],
  },
  {
    slug: "afterlight",
    title: "Afterlight",
    subtitle: "Sample Narrative Scene Study — Unspoken distance across a late-night table.",
    category: "Narrative",
    role: "Assembly & Picture Editor",
    year: "2024",
    runtime: "06:15",
    format: "2.39:1 · Dramatic Scene (Sample)",
    featured: false,
    isSample: true,
    thumbnail: {
      src: "/images/project-afterlight.jpg",
      alt: "Two quiet silhouettes seated across a dark wood booth seen through rain-streaked glass illuminated by a warm lamp.",
    },
    heroStill: {
      src: "/images/project-afterlight.jpg",
      alt: "Rain-beaded window framing two figures seated across a dimly lit table at night.",
    },
    context:
      "A sample dramatic dialogue scene examining how subtle shifts in reaction timing change an audience's alignment between two characters.",
    editorialApproach:
      "Cut three contrasting passes—anchored to Speaker A, Speaker B, and an observational exterior perspective—before blending the strongest moments of hesitation into the final lock.",
    processNotes: [
      {
        phase: "01 · Performance",
        title: "Prioritizing micro-reactions",
        detail:
          "Selected takes with slightly imperfect phrasing where glances away from the table carried more truth than polished line reads.",
      },
      {
        phase: "02 · Structure",
        title: "Delaying the close-up",
        detail:
          "Kept the camera outside the rain-streaked window through the opening minute so entering the booth feels like crossing an emotional threshold.",
      },
    ],
    collaborators: [
      { role: "Director", name: "Sample Scene Director" },
      { role: "Cinematography", name: "Sample DP Credit" },
      { role: "Production", name: "Sample Narrative Lab" },
    ],
    gallery: [
      {
        src: "/images/project-afterlight.jpg",
        alt: "Two silhouettes across a dimly lit wood booth seen through wet glass.",
        caption: "Opening perspective — rain reflections layering city noise over quiet dialogue.",
        aspect: "cinema",
      },
      {
        src: "/images/project-still-water.jpg",
        alt: "Quiet dark lakeside boathouse with a single glowing warm window.",
        caption: "Companion tonal reference — warm tungsten light isolated against deep obsidian.",
        aspect: "wide",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  previous: Project;
  next: Project;
} {
  const index = projects.findIndex((project) => project.slug === slug);
  const safeIndex = index === -1 ? 0 : index;
  const previous = projects[(safeIndex - 1 + projects.length) % projects.length];
  const next = projects[(safeIndex + 1) % projects.length];
  return { previous, next };
}
