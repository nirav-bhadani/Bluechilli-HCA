import {
  Activity,
  Baby,
  Bone,
  Brain,
  CalendarCheck,
  ClipboardCheck,
  HeartPulse,
  MapPin,
  Microscope,
  Ribbon,
  ScanLine,
  Flower2,
  Stethoscope,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";

/* ---------- Getting started pathways ---------- */
export type Pathway = {
  title: string;
  description: string;
  icon: LucideIcon;
  cta: string;
  action: "book" | "consultant" | "gp" | "location";
};

export const pathways: Pathway[] = [
  {
    title: "Book an appointment",
    description: "Arrange a consultation with a specialist, often on the same or next day.",
    icon: CalendarCheck,
    cta: "Book now",
    action: "book",
  },
  {
    title: "Find a consultant",
    description: "Search over 3,000 leading consultants by name, specialty or location.",
    icon: Stethoscope,
    cta: "Search consultants",
    action: "consultant",
  },
  {
    title: "Book a GP appointment",
    description: "Same or next-day private GP appointments, in person or by video.",
    icon: UserRound,
    cta: "Book a GP",
    action: "gp",
  },
  {
    title: "Find a location",
    description: "30+ hospitals, outpatient and diagnostic centres across the UK.",
    icon: MapPin,
    cta: "View locations",
    action: "location",
  },
];

/* ---------- Clinical departments (6 featured service lines) ---------- */
export type Department = {
  title: string;
  description: string;
  icon: LucideIcon;
  image: string;
};

export const departments: Department[] = [
  {
    title: "Orthopaedics",
    description: "Robotic joint replacement, sports injuries and complex spinal surgery.",
    icon: Bone,
    image:
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Women's Health",
    description: "Gynaecology, breast care and screening led by specialist teams.",
    icon: Flower2,
    image:
      "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Cardiac Care",
    description: "Advanced diagnostics, interventional cardiology and heart surgery.",
    icon: HeartPulse,
    image:
      "https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Maternity",
    description: "Consultant-led maternity in private suites, with neonatal care on site.",
    icon: Baby,
    image:
      "https://images.unsplash.com/photo-1544027993-37dbfe43562a?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Neurology & Neurosurgery",
    description: "Complex brain and spine care with intra-operative MRI technology.",
    icon: Brain,
    image:
      "https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Cancer Care",
    description: "The UK's largest private cancer provider - proton therapy and CyberKnife.",
    icon: Ribbon,
    image:
      "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=900&q=80",
  },
];

/* ---------- Ways we care for you (services overview) ---------- */
export type CareWay = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const careWays: CareWay[] = [
  {
    title: "Outpatient care",
    description: "Consultations, minor procedures and follow-ups without an overnight stay.",
    icon: Stethoscope,
  },
  {
    title: "Tests & scans",
    description: "Rapid access to MRI, CT, PET-CT, ultrasound and pathology.",
    icon: ScanLine,
  },
  {
    title: "Day patient care",
    description: "Same-day surgery and treatment with a planned discharge home.",
    icon: CalendarCheck,
  },
  {
    title: "Inpatient treatment",
    description: "Complex surgery and care in private en-suite rooms.",
    icon: Activity,
  },
  {
    title: "Second opinion",
    description: "Expert review of your diagnosis and treatment plan for peace of mind.",
    icon: ClipboardCheck,
  },
  {
    title: "Physiotherapy",
    description: "Specialist rehabilitation to help you recover and move well again.",
    icon: Users,
  },
];

/* ---------- Hospitals (real HCA UK facilities) ---------- */
export type Hospital = {
  name: string;
  location: string;
  description: string;
  image: string;
  specialties: string[];
};

export const hospitals: Hospital[] = [
  {
    name: "The Wellington Hospital",
    location: "St John's Wood, London",
    description:
      "The largest private hospital in the UK, renowned for neurosurgery, cardiac and complex surgery.",
    image:
      "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=1200&q=80",
    specialties: ["Neurosurgery", "Cardiac", "Orthopaedics"],
  },
  {
    name: "The Harley Street Clinic",
    location: "Marylebone, London",
    description:
      "A world-class centre for cancer care and paediatrics in London's medical district.",
    image:
      "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80",
    specialties: ["Cancer", "Paediatrics", "Cardiology"],
  },
  {
    name: "The Portland Hospital",
    location: "Great Portland Street, London",
    description:
      "The UK's only private hospital dedicated entirely to women and children.",
    image:
      "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=1200&q=80",
    specialties: ["Maternity", "Women's Health", "Paediatrics"],
  },
  {
    name: "London Bridge Hospital",
    location: "London Bridge, London",
    description:
      "A leading multi-specialty hospital on the Thames, known for cardiac, liver and cancer services.",
    image:
      "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=1200&q=80",
    specialties: ["Cardiac", "Liver", "Cancer"],
  },
  {
    name: "The Princess Grace Hospital",
    location: "Marylebone, London",
    description:
      "Advanced diagnostics and surgery, known for orthopaedics, urology and robotic surgery.",
    image:
      "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1200&q=80",
    specialties: ["Orthopaedics", "Urology", "Robotics"],
  },
  {
    name: "The Christie Private Care",
    location: "Withington, Manchester",
    description:
      "Private cancer care in partnership with one of Europe's largest cancer centres.",
    image:
      "https://images.unsplash.com/photo-1504439468489-c8920d796a29?auto=format&fit=crop&w=1200&q=80",
    specialties: ["Cancer", "Oncology", "Diagnostics"],
  },
];

/* ---------- Consultants ---------- */
export type Consultant = {
  name: string;
  specialty: string;
  hospital: string;
  image: string;
  rating: number;
  experience: string;
};

export const consultants: Consultant[] = [
  {
    name: "Dr. Eleanor Whitfield",
    specialty: "Cardiology",
    hospital: "The Wellington Hospital",
    image:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=600&q=80",
    rating: 4.9,
    experience: "22 yrs",
  },
  {
    name: "Mr. Rajesh Menon",
    specialty: "Orthopaedic Surgery",
    hospital: "The Princess Grace Hospital",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=600&q=80",
    rating: 4.8,
    experience: "18 yrs",
  },
  {
    name: "Dr. Amara Okafor",
    specialty: "Oncology",
    hospital: "The Harley Street Clinic",
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80",
    rating: 5.0,
    experience: "25 yrs",
  },
  {
    name: "Prof. James Hartley",
    specialty: "Neurosurgery",
    hospital: "The Wellington Hospital",
    image:
      "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80",
    rating: 4.9,
    experience: "30 yrs",
  },
  {
    name: "Dr. Sophie Laurent",
    specialty: "Obstetrics",
    hospital: "The Portland Hospital",
    image:
      "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=600&q=80",
    rating: 4.9,
    experience: "16 yrs",
  },
  {
    name: "Mr. David Osei",
    specialty: "Urology",
    hospital: "London Bridge Hospital",
    image:
      "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80",
    rating: 4.7,
    experience: "20 yrs",
  },
];

export const specialties = [
  "All specialties",
  "Cardiology",
  "Oncology",
  "Orthopaedic Surgery",
  "Neurosurgery",
  "Obstetrics",
  "Urology",
];

export const regions = ["London", "Manchester", "Birmingham"];

/* ---------- Patient stories ---------- */
export type Testimonial = {
  title: string;
  excerpt: string;
  name: string;
  treatment: string;
  image: string;
  href: string;
  hasVideo?: boolean;
};

export const testimonials: Testimonial[] = [
  {
    title: "Richard's story",
    excerpt:
      "After experiencing what he thought was heartburn, Richard received rapid assessment and treatment that helped prevent a serious heart problem from becoming much worse.",
    name: "Richard",
    treatment: "Cardiac care · The Harborne Hospital",
    image:
      "https://www.hcahealthcare.co.uk/_next/image?url=https%3A%2F%2Fhcil-p-001.sitecorecontenthub.cloud%2Fapi%2Fpublic%2Fcontent%2F8d54e21df829480d873ad58d31825ba2%3Fv%3D3bdd1fbf&w=1080&q=75",
    href:
      "https://www.hcahealthcare.co.uk/patient-and-visitor-information/patient-information/patient-stories/when-symptoms-of-indigestion-became-something-much-more-serious",
  },
  {
    title: "Andrew's story",
    excerpt:
      "After a life-changing diagnosis, Andrew credits the physiotherapy team at The Christie Private Care with helping him rebuild strength and confidence.",
    name: "Andrew",
    treatment: "Rehabilitation care · The Christie Private Care",
    image:
      "https://www.hcahealthcare.co.uk/_next/image?url=https%3A%2F%2Fhcil-p-001.sitecorecontenthub.cloud%2Fapi%2Fpublic%2Fcontent%2Fa1afff786b6c40dba4a2795556b1ed7b%3Fv%3Dfbfa1886&w=1080&q=75",
    href:
      "https://www.hcahealthcare.co.uk/patient-and-visitor-information/patient-information/patient-stories/andrews-story",
  },
  {
    title: "Georgia's story",
    excerpt:
      "At just 20 years old, Georgia was preparing to open her own beauty salon when persistent symptoms led to an unexpected bowel cancer diagnosis.",
    name: "Georgia",
    treatment: "Cancer care · HCA Healthcare UK",
    image:
      "https://www.hcahealthcare.co.uk/_next/image?url=https%3A%2F%2Fhcil-p-001.sitecorecontenthub.cloud%2Fapi%2Fpublic%2Fcontent%2Ff1e6617bed7e4a58ba0681a6af3e46c3%3Fv%3D50750387&w=1080&q=75",
    href:
      "https://www.hcahealthcare.co.uk/patient-and-visitor-information/patient-information/patient-stories/georgias-story",
  },
  {
    title: "Mark's story",
    excerpt:
      "For years, left leg pain had been an irritating thing in Mark's life, with a dull ache behind his knee and calf that worsened when he was on his feet.",
    name: "Mark",
    treatment: "Orthopaedics · HCA Healthcare UK",
    image:
      "https://www.hcahealthcare.co.uk/_next/image?url=https%3A%2F%2Fhcil-p-001.sitecorecontenthub.cloud%2Fapi%2Fpublic%2Fcontent%2F192cafb64bc44ca5a6b14077b5f18759%3Fv%3D44ee43a7&w=1080&q=75",
    href:
      "https://www.hcahealthcare.co.uk/patient-and-visitor-information/patient-information/patient-stories/marks-story",
  },
  {
    title: "Hallie's story",
    excerpt:
      "When six-year-old Hallie was admitted to The Portland Hospital with abdominal pain, her family faced an anxious wait as concerns escalated after surgery.",
    name: "Hallie",
    treatment: "Paediatric care · The Portland Hospital",
    image:
      "https://www.hcahealthcare.co.uk/_next/image?url=https%3A%2F%2Fhcil-p-001.sitecorecontenthub.cloud%2Fapi%2Fpublic%2Fcontent%2F9424143033f24a669a6b6f88e3b27a53%3Fv%3D5ecdaa31&w=1080&q=75",
    href:
      "https://www.hcahealthcare.co.uk/patient-and-visitor-information/patient-information/patient-stories/hallies-story",
  },
  {
    title: "From a chronic cough to living (and loving) life - Jayne's story",
    excerpt:
      "After severe pneumonia, Jayne developed a chronic cough and voice loss for over a month, beginning a long journey toward diagnosis and recovery.",
    name: "Jayne",
    treatment: "Respiratory care · HCA Healthcare UK",
    image:
      "https://www.hcahealthcare.co.uk/_next/image?url=https%3A%2F%2Fhcil-p-001.sitecorecontenthub.cloud%2Fapi%2Fpublic%2Fcontent%2Ff0f24e4a675f49b08e677c5a8a4975db%3Fv%3De3c6cd15&w=1080&q=75",
    href:
      "https://www.hcahealthcare.co.uk/patient-and-visitor-information/patient-information/patient-stories/jaynes-story",
  },
  {
    title: "How a valve replacement helped Steve breathe easy again",
    excerpt:
      "When Steve discovered his breathlessness was due to a narrowed aortic valve, consultant-led TAVI treatment offered a less invasive alternative to open-heart surgery.",
    name: "Steve",
    treatment: "Cardiac care · The Harborne Hospital",
    image:
      "https://www.hcahealthcare.co.uk/_next/image?url=https%3A%2F%2Fhcil-p-001.sitecorecontenthub.cloud%2Fapi%2Fpublic%2Fcontent%2Fe50f45a5480842729a17a188f5a18d32%3Fv%3Dca877b6d&w=1080&q=75",
    href:
      "https://www.hcahealthcare.co.uk/patient-and-visitor-information/patient-information/patient-stories/how-a-valve-replacement-helped-steve-breathe-easy-again",
  },
  {
    title: "Back on track: How surgery helped a visitor from America get free from pain",
    excerpt:
      "A UK trip took an unexpected turn for Brandon, who underwent complex spinal surgery and shared his recovery journey from severe pain to restored mobility.",
    name: "Brandon",
    treatment: "Spinal surgery · HCA Healthcare UK",
    image:
      "https://www.hcahealthcare.co.uk/_next/image?url=https%3A%2F%2Fhcil-p-001.sitecorecontenthub.cloud%2Fapi%2Fpublic%2Fcontent%2Fe11c26ccef07489eb250f485c3e2a204%3Fv%3D84e41def&w=1080&q=75",
    href:
      "https://www.hcahealthcare.co.uk/patient-and-visitor-information/patient-information/patient-stories/brandons-story",
  },
  {
    title: "Graham's story",
    excerpt:
      "Graham shares his diagnosis of prostate cancer, treatment with robotic surgery, and his emotional and physical recovery at The Christie Private Care.",
    name: "Graham",
    treatment: "Cancer care · The Christie Private Care",
    image:
      "https://www.hcahealthcare.co.uk/_next/image?url=https%3A%2F%2Fhcil-p-001.sitecorecontenthub.cloud%2Fapi%2Fpublic%2Fcontent%2F3ff95108eddf497dbb0c905d6a0784bb%3Fv%3D675d35e3&w=1080&q=75",
    href:
      "https://www.hcahealthcare.co.uk/patient-and-visitor-information/patient-information/patient-stories/grahams-story",
  },
  {
    title: "A simple heart screening revealed Mahmoud's tumour",
    excerpt:
      "At 55 and feeling fitter than ever, Mahmoud booked a routine heart check-up that unexpectedly uncovered a serious condition.",
    name: "Mahmoud",
    treatment: "Cardiac diagnostics · HCA Healthcare UK",
    image:
      "https://www.hcahealthcare.co.uk/_next/image?url=https%3A%2F%2Fhcil-p-001.sitecorecontenthub.cloud%2Fapi%2Fpublic%2Fcontent%2Fb8184c2594514ce3a9de7927ada66249%3Fv%3D549e7e59&w=1080&q=75",
    href:
      "https://www.hcahealthcare.co.uk/patient-and-visitor-information/patient-information/patient-stories/mahmouds-story",
  },
  {
    title: "Graeme's story",
    excerpt:
      "Persistent stomach pain led Graeme through testing to an unexpected prostate cancer diagnosis and innovative surgery at The Harborne Hospital.",
    name: "Graeme",
    treatment: "Urology · The Harborne Hospital",
    image:
      "https://www.hcahealthcare.co.uk/_next/image?url=https%3A%2F%2Fhcil-p-001.sitecorecontenthub.cloud%2Fapi%2Fpublic%2Fcontent%2Ff4f94d1ceaea46fdbda8c6a4717a99b4%3Fv%3De707ab16&w=1080&q=75",
    href:
      "https://www.hcahealthcare.co.uk/patient-and-visitor-information/patient-information/patient-stories/graemes-story",
  },
  {
    title: "Designing a new heart",
    excerpt:
      "Using his 3D printing expertise, David created a model of his own heart and ribcage to help plan endoscopic heart surgery.",
    name: "David",
    treatment: "Cardiac surgery · The Harley Street Clinic",
    image:
      "https://www.hcahealthcare.co.uk/_next/image?url=https%3A%2F%2Fhcil-p-001.sitecorecontenthub.cloud%2Fapi%2Fpublic%2Fcontent%2Fde238b2a6c2a4762bd3f08ee9f744ae9%3Fv%3D3b88bd51&w=1080&q=75",
    href:
      "https://www.hcahealthcare.co.uk/patient-and-visitor-information/patient-information/patient-stories/designing-a-new-heart",
  },
  {
    title: "I took an eight-hour flight to the States ten days after spinal surgery",
    excerpt:
      "After months of severe pain from a slipped disc, Sara underwent endoscopic keyhole spinal surgery and returned quickly to international travel.",
    name: "Sara",
    treatment: "Neurosurgery · The Harley Street Clinic",
    image:
      "https://www.hcahealthcare.co.uk/_next/image?url=https%3A%2F%2Fhcil-p-001.sitecorecontenthub.cloud%2Fapi%2Fpublic%2Fcontent%2F469bbd47d3904a07bf5e9b7f96cafc40%3Fv%3D7966ca41&w=1080&q=75",
    href:
      "https://www.hcahealthcare.co.uk/patient-and-visitor-information/patient-information/patient-stories/sara-murray-story",
  },
  {
    title: "Oluwatoyin's story",
    excerpt:
      "After a devastating recurrence of bowel cancer and a six-month prognosis, Oluwatoyin found hope through a clinical trial and precious time with her family.",
    name: "Oluwatoyin",
    treatment: "Oncology clinical trial · Sarah Cannon Research Institute",
    image:
      "https://www.hcahealthcare.co.uk/_next/image?url=https%3A%2F%2Fhcil-p-001.sitecorecontenthub.cloud%2Fapi%2Fpublic%2Fcontent%2Fe3e277b4527942a2a2d84c4b80fe539b%3Fv%3Dcc70542c&w=1080&q=75",
    href:
      "https://www.hcahealthcare.co.uk/patient-and-visitor-information/patient-information/patient-stories/oluwatoyins-story",
  },
  {
    title: "How Lister Fertility Clinic helped two fathers-to-be",
    excerpt:
      "Paul and Neil share their journey to fatherhood with support from the Lister Fertility Clinic and the birth of their son Felix.",
    name: "Paul and Neil",
    treatment: "Fertility care · Lister Fertility Clinic",
    image:
      "https://www.hcahealthcare.co.uk/_next/image?url=https%3A%2F%2Fhcil-p-001.sitecorecontenthub.cloud%2Fapi%2Fpublic%2Fcontent%2F7ca392cc272045e3a1f674878b908eae%3Fv%3D8e0f958a&w=1080&q=75",
    href:
      "https://www.hcahealthcare.co.uk/patient-and-visitor-information/patient-information/patient-stories/a-perfect-match",
  },
  {
    title: "Vanessa's story",
    excerpt:
      "Diagnosed with myeloma after severe back pain, Vanessa shares her long-term experience of blood cancer treatment and resilience.",
    name: "Vanessa",
    treatment: "Haematology · HCA Healthcare UK",
    image:
      "https://www.hcahealthcare.co.uk/_next/image?url=https%3A%2F%2Fhcil-p-001.sitecorecontenthub.cloud%2Fapi%2Fpublic%2Fcontent%2Fcc5b366585bd4236947d378839204555%3Fv%3D77493485&w=1080&q=75",
    href:
      "https://www.hcahealthcare.co.uk/patient-and-visitor-information/patient-information/patient-stories/vanessas-story",
  },
  {
    title: "Emilie's concussion story",
    excerpt:
      "Emilie urges others not to underestimate concussion and to seek specialist assessment early after head injury symptoms.",
    name: "Emilie",
    treatment: "Neurology · HCA Healthcare UK",
    image:
      "https://www.hcahealthcare.co.uk/_next/image?url=https%3A%2F%2Fhcil-p-001.sitecorecontenthub.cloud%2Fapi%2Fpublic%2Fcontent%2F985021eb8d1e4e139ec6eeb067917cdb%3Fv%3D757c3c9a&w=1080&q=75",
    href:
      "https://www.hcahealthcare.co.uk/patient-and-visitor-information/patient-information/patient-stories/emilies-concussion-story",
  },
  {
    title: "From a limp to ultramarathons",
    excerpt:
      "Following combined knee replacement surgery, Neil's life changed from limited mobility to returning to endurance running.",
    name: "Neil",
    treatment: "Orthopaedics · The Princess Grace Hospital",
    image:
      "https://www.hcahealthcare.co.uk/_next/image?url=https%3A%2F%2Fhcil-p-001.sitecorecontenthub.cloud%2Fapi%2Fpublic%2Fcontent%2Fdc0d93f920f1468caa26756d314bd818%3Fv%3D2b0d1feb&w=1080&q=75",
    href:
      "https://www.hcahealthcare.co.uk/patient-and-visitor-information/patient-information/patient-stories/from-a-limp-to-ultra-marathons-neils-story",
  },
  {
    title: "Michael's MAKO hip surgery to treat his arthritis",
    excerpt:
      "After worsening arthritis pain and long waits elsewhere, Michael pursued MAKO-assisted hip surgery to return to an active life.",
    name: "Michael",
    treatment: "Orthopaedics · HCA Healthcare UK",
    image:
      "https://www.hcahealthcare.co.uk/_next/image?url=https%3A%2F%2Fhcil-p-001.sitecorecontenthub.cloud%2Fapi%2Fpublic%2Fcontent%2F3baa2ec5e13b4071ba2895e1fa88dc25%3Fv%3D864fddfe&w=1080&q=75",
    href:
      "https://www.hcahealthcare.co.uk/patient-and-visitor-information/patient-information/patient-stories/michaels-mako-hip-surgery",
  },
  {
    title: "Rhiannon's courage: Recovering after scoliosis surgery",
    excerpt:
      "An active teenager, Rhiannon initially thought her back pain was sports-related before specialist assessment revealed scoliosis requiring surgery.",
    name: "Rhiannon",
    treatment: "Spinal care · The Portland Hospital",
    image:
      "https://www.hcahealthcare.co.uk/_next/image?url=https%3A%2F%2Fhcil-p-001.sitecorecontenthub.cloud%2Fapi%2Fpublic%2Fcontent%2F83e402371db245d0b996ba491e2831e3%3Fv%3Dbece6caa&w=1080&q=75",
    href:
      "https://www.hcahealthcare.co.uk/patient-and-visitor-information/patient-information/patient-stories/rhiannons-courage-recovering-after-scoliosis-surgery",
  },
  {
    title: "My birthing experience was all I could have hoped for",
    excerpt:
      "Elida and Rohan reflect on the birth of their daughter at The Portland Hospital and the support they received throughout maternity care.",
    name: "Elida and Rohan",
    treatment: "Maternity · The Portland Hospital",
    image:
      "https://www.hcahealthcare.co.uk/_next/image?url=https%3A%2F%2Fhcil-p-001.sitecorecontenthub.cloud%2Fapi%2Fpublic%2Fcontent%2F4289e13db6d648cdaa0e805c085c93a1%3Fv%3D38044976&w=1080&q=75",
    href:
      "https://www.hcahealthcare.co.uk/patient-and-visitor-information/patient-information/patient-stories/elidas-story",
  },
];

/* ---------- Latest news ---------- */
export type Article = {
  title: string;
  category: string;
  excerpt: string;
  image: string;
  readTime: string;
  date: string;
};

export const articles: Article[] = [
  {
    title: "HCA UK pioneers new proton therapy for hard-to-treat cancers",
    category: "Cancer Care",
    excerpt:
      "A new milestone in precision cancer treatment, delivering targeted therapy with fewer side effects.",
    image:
      "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1000&q=80",
    readTime: "6 min read",
    date: "12 Jun 2026",
  },
  {
    title: "Robotic knee replacement: what patients can expect",
    category: "Orthopaedics",
    excerpt:
      "How robotic-assisted surgery is improving precision and speeding up recovery for joint replacement.",
    image:
      "https://images.unsplash.com/photo-1550831107-1553da8c8464?auto=format&fit=crop&w=1000&q=80",
    readTime: "5 min read",
    date: "3 Jun 2026",
  },
  {
    title: "Heart health after 50: the checks that count",
    category: "Cardiology",
    excerpt:
      "Our cardiologists explain the screenings that make the biggest difference to long-term heart health.",
    image:
      "https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?auto=format&fit=crop&w=1000&q=80",
    readTime: "4 min read",
    date: "28 May 2026",
  },
];

export type Insurer = {
  name: string;
  logo: string;
  source: string;
};

export const insurers: Insurer[] = [
  {
    name: "Bupa",
    logo: "/brand/insurers/bupa.svg",
    source: "https://bupa.com",
  },
  {
    name: "AXA Health",
    logo: "/brand/insurers/axa.svg",
    source: "https://www.axa.co.uk",
  },
  {
    name: "Vitality",
    logo: "/brand/insurers/vitality.svg",
    source: "https://www.vitality.co.uk",
  },
  {
    name: "Aviva",
    logo: "/brand/insurers/aviva.svg",
    source: "https://www.aviva.co.uk",
  },
  {
    name: "Cigna",
    logo: "/brand/insurers/cigna.svg",
    source: "https://www.cigna.com",
  },
  {
    name: "WPA",
    logo: "/brand/insurers/wpa.svg",
    source: "https://www.wpa.org.uk",
  },
  {
    name: "Healix",
    logo: "/brand/insurers/healix.svg",
    source: "https://www.healix.com",
  },
  {
    name: "Allianz",
    logo: "/brand/insurers/allianz.svg",
    source: "https://www.allianz.com",
  },
];

export type Stat = {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  decimals?: number;
};

export const stats: Stat[] = [
  { value: 500, prefix: "£", suffix: "m+", label: "Invested in facilities" },
  { value: 30, suffix: "+", label: "Hospitals & clinics" },
  { value: 3000, suffix: "+", label: "Leading consultants" },
  { value: 32000, suffix: "+", label: "Verified patient reviews" },
];
