/**
 * Deep TMS page content — migrated from the standalone Google Site
 * (sites.google.com/view/deeptmswithdrravi). Kept as plain data so the
 * section components stay presentational and copy edits happen in one place.
 *
 * Contact details follow the main site (address + phone); opening hours are
 * the CLINIC's hours, which differ from Dr. Ravi's own consultation hours on
 * /contact.
 */
import type { LucideIcon } from 'lucide-react';
import {
  Armchair, Zap, Waves, Sparkles, Moon, Headphones, CarFront, ClipboardList,
} from 'lucide-react';

export const CLINIC = {
  name: 'Index Speciality Clinic Pvt. Ltd.',
  address: 'Shantipath 10, Street no. 10-8.1, Amarsingh, Kaski, Pokhara',
  mapsUrl: 'https://maps.app.goo.gl/VpnYPHY2JMAqmLFr7',
  phoneDisplay: '+977 9856085995',
  phoneHref: 'tel:+9779856085995',
  whatsappHref:
    'https://wa.me/9779856085995?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20Deep%20TMS%20treatment.',
  hours: 'Sunday to Friday, 9:00 AM to 6:00 PM',
  hoursShort: 'Sun – Fri, 9:00 AM – 6:00 PM',
};

/** In-page section anchors (also used by the hero chip nav). */
export const SECTION_LINKS = [
  { id: 'technology', label: 'Coil systems' },
  { id: 'how-it-works', label: 'How it works' },
  { id: 'session-care', label: 'Session care' },
  { id: 'patient-guide', label: 'Patient guide' },
  { id: 'suitability', label: 'Suitability' },
  { id: 'faq', label: 'FAQ' },
  { id: 'consultation', label: 'Book consultation' },
];

/* ─── Hero visualizer ─────────────────────────────────────────── */
export const COIL_MODES = {
  deep: {
    label: 'BrainsWay H-Coil (Deep TMS)',
    depth: '4.5 cm subcortical reach',
    volume: '17 cm³ broad field',
    reach: 'Broad H-Coil wrap across DLPFC and ACC',
  },
  standard: {
    label: 'Standard Figure-8 TMS',
    depth: '1.5 cm superficial reach',
    volume: '3 cm³ narrow focal cone',
    reach: 'Single superficial cortical focal spot',
  },
} as const;
export type CoilMode = keyof typeof COIL_MODES;

/* ─── Why this clinic ─────────────────────────────────────────── */
export const HIGHLIGHTS = [
  {
    title: 'Consultant psychiatric oversight',
    body: 'Every candidate undergoes comprehensive diagnostic evaluation, cortical Motor Threshold mapping, and individualized dose calibration led by Dr. Ravi Raj Timasina.',
  },
  {
    title: 'Authentic H-Coil clinical platform',
    body: 'Equipped with genuine BrainsWay H-Coil helmets cleared by the US FDA for Major Depressive Disorder, Anxious Depression, Obsessive-Compulsive Disorder, and Smoking Cessation.',
  },
  {
    title: 'Out-of-town patient coordination',
    body: 'Patients traveling from outside Pokhara receive pre-visit tele-screening, coordinated daily appointment windows, and local accommodation guidance near Amarsinghchowk.',
  },
];

/* ─── Coil protocols ──────────────────────────────────────────── */
export interface Coil {
  id: 'h1' | 'h7' | 'h4';
  tab: string;
  title: string;
  paragraphs: string[];
  stats: { label: string; value: string }[];
}

export const COILS: Coil[] = [
  {
    id: 'h1',
    tab: 'H1 Coil (Depression)',
    title: 'H1 Coil for Major Depressive Disorder and Anxious Depression',
    paragraphs: [
      'The H1 Coil delivers broad, deep magnetic stimulation across the bilateral and left dorsolateral prefrontal cortex (DLPFC). By activating deeper subcortical mood networks without requiring high surface currents, it overcomes the focal targeting limitations of standard Figure-8 coils.',
      'Indicated for adults with Major Depressive Disorder (including late-life depression and depression with comorbid anxiety symptoms) who have not achieved satisfactory relief from antidepressant medications.',
    ],
    stats: [
      { label: 'Primary neural target', value: 'Bilateral & Left DLPFC' },
      { label: 'Session duration', value: '20 minutes daily' },
      { label: 'Typical acute course', value: '20 to 36 sessions' },
      { label: 'Real-world response', value: 'Approx. 4 in 5 patients' },
    ],
  },
  {
    id: 'h7',
    tab: 'H7 Coil (OCD)',
    title: 'H7 Coil for Obsessive-Compulsive Disorder (OCD)',
    paragraphs: [
      "Obsessive-Compulsive Disorder involves hyperactive cortico-striato-thalamo-cortical circuits located deeper along the brain's midline. The H7 Coil is specifically engineered to reach the Anterior Cingulate Cortex (ACC) and Medial Prefrontal Cortex (mPFC).",
      'Each session begins with a brief, individualized symptom provocation supervised by our clinical team to activate target circuits immediately before magnetic neuromodulation.',
    ],
    stats: [
      { label: 'Primary neural target', value: 'ACC & Medial PFC' },
      { label: 'Session duration', value: '18 minutes daily' },
      { label: 'Typical acute course', value: '29 sessions (6 weeks)' },
      { label: 'Regulatory status', value: 'First FDA-cleared OCD TMS' },
    ],
  },
  {
    id: 'h4',
    tab: 'H4 Coil (Smoking)',
    title: 'H4 Coil for Short-Term Smoking Cessation',
    paragraphs: [
      'Chronic nicotine dependence alters reward and craving pathways deep inside the bilateral insular cortex and prefrontal cortex. The H4 Coil stimulates these deeper craving structures directly to reduce cue-induced nicotine urges.',
      'Provides a non-pharmacological option for adults seeking to quit smoking without nicotine replacement side effects or oral cessation medication intolerance.',
    ],
    stats: [
      { label: 'Primary neural target', value: 'Bilateral Insula & PFC' },
      { label: 'Session duration', value: '18 minutes per visit' },
      { label: 'Protocol structure', value: '15 daily + 3 weekly visits' },
      { label: 'Systemic medication', value: 'None required' },
    ],
  },
];

export const COMPARISON = {
  columns: ['BrainsWay Deep TMS (H-Coil)', 'Standard Figure-8 TMS', 'Oral psychiatric medication'],
  rows: [
    {
      param: 'Penetration depth',
      values: ['Up to 4.5 cm (17 cm³ broad field)', 'Approx. 1.5 cm (3 cm³ superficial focal spot)', 'Systemic bloodstream distribution'],
    },
    {
      param: 'Target volume',
      values: ['Broad bilateral neural networks', 'Narrow focal spot (higher targeting miss risk)', 'Non-selective whole-body receptors'],
    },
    {
      param: 'Session duration',
      values: ['18 to 20 minutes outpatient', '37 minutes (conventional protocols)', 'Daily long-term dosing'],
    },
    {
      param: 'Anesthesia or memory loss',
      values: ['None (fully awake, drive immediately)', 'None', 'None (may cause cognitive dulling)'],
    },
    {
      param: 'Systemic side effects',
      values: ['No weight gain, sedation, or sexual side effects', 'Transient scalp tapping', 'Weight gain, fatigue, GI upset, sexual dysfunction'],
    },
  ],
};

/* ─── Step sequences (How it works / Session care) ────────────── */
export interface SequenceStep {
  tab: string;
  title: string;
  description: string;
  icon: LucideIcon;
  meta?: { label: string; value: string }[];
  points?: string[];
}

export const STAGES: SequenceStep[] = [
  {
    tab: 'Helmet fit',
    title: 'Flexible cushioned H-Coil helmet alignment',
    description:
      'While you sit comfortably awake wearing soft acoustic earplugs, the cushioned H-Coil helmet conforms gently to your head over the prefrontal cortex. No anesthesia, needles, or surgical implants are involved.',
    icon: Armchair,
    meta: [
      { label: 'Biophysical mechanism', value: 'Non-invasive external positioning' },
      { label: 'Patient sensation', value: 'Comfortable seated posture, earplugs in place' },
      { label: 'Target parameter', value: 'Calibrated to individual Motor Threshold' },
    ],
  },
  {
    tab: 'Magnetic pulse',
    title: 'Brief alternating magnetic pulse generation',
    description:
      'Controlled electrical current flows through the patented multi-loop H-Coil windings, producing brief 1.5 Tesla magnetic pulses comparable to an MRI scanner that pass cleanly through skin and skull bone without attenuation.',
    icon: Zap,
    meta: [
      { label: 'Biophysical mechanism', value: '1.5 Tesla pulsed electromagnetic field' },
      { label: 'Patient sensation', value: 'Light rhythmic tapping on the scalp' },
      { label: 'Target parameter', value: 'Zero attenuation across skull bone' },
    ],
  },
  {
    tab: 'Deep depolarization',
    title: 'Deep cortical Faraday induction and depolarization',
    description:
      'Up to 4.5 cm beneath the skull, the magnetic field induces localized micro-currents in dormant prefrontal and anterior cingulate neurons, depolarizing cell membranes and triggering healthy action potentials.',
    icon: Waves,
    meta: [
      { label: 'Biophysical mechanism', value: 'Faraday electromagnetic induction' },
      { label: 'Patient sensation', value: 'Painless activation of deep mood and OCD circuits' },
      { label: 'Target parameter', value: '17 cm³ bilateral cortical volume' },
    ],
  },
  {
    tab: 'Synaptic plasticity',
    title: 'Multi-week synaptic plasticity and network balance',
    description:
      'Across 20 to 30 daily outpatient sessions (Weeks 1 to 4), repeated stimulation strengthens dendritic connections and restores balanced neurotransmitter signaling while you remain fully alert.',
    icon: Sparkles,
    meta: [
      { label: 'Biophysical mechanism', value: 'Long-term potentiation (neuroplasticity)' },
      { label: 'Patient sensation', value: 'Progressive improvement in mood, sleep, and focus' },
      { label: 'Target parameter', value: '20 minutes daily, 5 days per week' },
    ],
  },
];

export const CARE_PHASES: SequenceStep[] = [
  {
    tab: 'Before session',
    title: 'Before your Deep TMS session',
    description:
      'Simple preparation steps before entering the treatment suite in Pokhara ensure accurate helmet alignment and uninterrupted comfort.',
    icon: Moon,
    points: [
      'Sleep normally the night before and eat a light meal or snack; no fasting is required.',
      'Take your regular prescribed medications unless instructed otherwise by Dr. Ravi Raj Timasina.',
      'Remove all metallic and magnetic items above the shoulders, including hairpins, earrings, glasses, hearing aids, and smartwatches.',
      'Arrive 15 minutes early in Pokhara wearing comfortable clothing with clean, dry hair and soft acoustic earplugs ready.',
    ],
  },
  {
    tab: 'During session',
    title: 'During your 20-minute session',
    description:
      'You remain completely awake and alert in a reclined clinical chair while the cushioned H-Coil helmet delivers targeted magnetic pulses.',
    icon: Headphones,
    points: [
      'Sit comfortably awake in the ergonomic treatment chair with no anesthesia or sedation.',
      'Wear medical earplugs while the cushioned H-Coil helmet is gently positioned over the targeted scalp landmark.',
      'Feel rhythmic tapping sensations on the scalp for 20 minutes while reading, listening to music, or resting quietly.',
      'Communicate immediately with the supervising clinician if you want helmet positioning adjusted.',
    ],
  },
  {
    tab: 'After session',
    title: 'After your session completes',
    description:
      'Once the cushioned helmet lifts, you leave the clinic immediately with clear cognition and zero recovery restrictions.',
    icon: CarFront,
    points: [
      'Resume normal daily activities, work, study, and driving right away with zero recovery downtime.',
      'Note any mild, temporary scalp tenderness or brief headache, which typically fades after the first few sessions.',
      'Stay hydrated and track daily mood, sleep, and focus milestones across your 20 to 30 outpatient sessions.',
      'Attend scheduled follow-up reviews at Index Speciality Clinic in Shantipath, Amarsinghchowk.',
    ],
  },
];

/* ─── Patient guide ───────────────────────────────────────────── */
export const NEED = {
  title: 'Why Deep TMS is needed when medications or therapy fall short',
  paragraphs: [
    'In clinical depression and obsessive-compulsive disorder, specific regions of the prefrontal cortex and anterior cingulate cortex show reduced metabolic activity and disrupted neural signaling. While oral antidepressants alter neurotransmitter levels throughout the entire body, clinical studies demonstrate that once two adequate medication trials fail to produce remission, the chance of a third medication succeeding drops below 15 percent.',
    'BrainsWay Deep TMS uses focused electromagnetic pulses to induce gentle electrical currents directly within those underactive brain circuits. Repeated stimulation promotes neuroplasticity, strengthening healthy synaptic connections without surgery, anesthesia, or systemic drug side effects.',
  ],
  cards: [
    {
      title: 'Treatment-resistant symptoms',
      body: 'Recommended when persistent low mood, anhedonia, or intrusive obsessions continue despite prescribed medication and psychotherapy.',
    },
    {
      title: 'Medication side-effect intolerance',
      body: 'Ideal for patients who experience unacceptable weight gain, daytime sedation, emotional blunting, or sexual side effects from oral pills.',
    },
    {
      title: 'Expected treatment schedule',
      body: 'A standard course consists of 20 to 36 outpatient sessions delivered 5 days per week over 4 to 6 weeks, with each stimulation session lasting 20 minutes.',
    },
  ],
};

export const PREP_CHECKLIST = [
  {
    title: 'Remove metallic and electronic items above the shoulders',
    body: 'Before entering the treatment room, remove eyeglasses, hairpins, clips, earrings, nose rings, hearing aids, smartwatches, mobile phones, and magnetic bank cards.',
  },
  {
    title: 'Complete metal and medical implant screening',
    body: 'Inform Dr. Ravi Raj Timasina of any cardiac pacemakers, cochlear implants, cerebral aneurysm clips, cranial stents, or metallic fragments near the head or neck. Standard dental fillings and braces are safe.',
  },
  {
    title: 'Maintain normal sleep and regular caffeine intake',
    body: 'Get a normal night of sleep before your session and maintain your usual morning tea or coffee routine. Sudden caffeine withdrawal, excessive alcohol, or sleep deprivation can alter your cortical motor threshold.',
  },
  {
    title: 'Arrive with clean, dry hair without heavy oils or metallic accessories',
    body: 'Keep hair clean and dry without thick hair oils, styling gels, or metallic hair extensions so the cushioned H-Coil helmet rests comfortably and accurately against your scalp.',
  },
  {
    title: 'Continue prescribed medications unless advised otherwise',
    body: 'No fasting is required. Eat a normal meal and take your regular prescribed psychiatric or medical tablets as scheduled unless Dr. Timasina advises an adjustment.',
  },
  {
    title: 'Wear comfortable clothing and bring prior medical records',
    body: 'Wear relaxed, comfortable attire. On Day 1, bring previous psychiatric prescriptions, lab reports, or brain imaging records, and allow 45 to 60 minutes for initial cortical mapping.',
  },
];

export const SAFETY = {
  title: 'Expected safety profile and transient sensations',
  intro:
    'BrainsWay Deep TMS has been evaluated in more than 60 clinical trials globally. Because magnetic pulses do not circulate through the bloodstream, patients avoid systemic medication side effects.',
  sensations: [
    {
      label: 'Mild scalp tapping or headache',
      body: 'Some patients notice temporary scalp discomfort or a mild tension headache during the first two or three sessions, which typically subsides quickly and responds to standard paracetamol.',
    },
    {
      label: 'Hearing protection',
      body: 'Soft foam earplugs are provided at every visit to comfortably dampen the clicking sound generated by the magnetic coil.',
    },
    {
      label: 'Seizure safety',
      body: 'The risk of seizure with Deep TMS is exceedingly rare (less than 0.01 percent) and is minimized through individualized Motor Threshold calibration and pre-treatment neurological screening.',
    },
  ],
  contraIntro:
    'Patients with non-removable ferromagnetic or conductive metal within 30 centimeters of the treatment helmet cannot undergo Deep TMS:',
  contraindications: [
    'Intracranial aneurysm clips, coils, or cerebral vascular stents',
    'Cochlear implants or implanted electronic hearing devices',
    'Deep brain stimulators, vagus nerve stimulators, or cardiac pacemakers',
    'Metallic shrapnel or bullet fragments in or near the head',
    'Uncontrolled epilepsy or untreated seizure disorders',
  ],
};

export const SESSION_TIMELINE = [
  {
    when: 'Day 1 (45 to 60 mins)',
    title: 'Motor Threshold mapping',
    body: 'Dr. Ravi Raj Timasina determines your individual Motor Threshold by observing a gentle thumb twitch, then positions the H-Coil helmet precisely over your target cortical region.',
    icon: ClipboardList,
  },
  {
    when: 'Daily visits (20 mins)',
    title: 'Seated outpatient stimulation',
    body: 'You sit comfortably reclined wearing protective earplugs. You remain fully awake and alert throughout the 20-minute session while feeling rhythmic tapping pulses on the scalp.',
    icon: Armchair,
  },
  {
    when: 'Immediately afterward',
    title: 'Zero recovery downtime',
    body: 'Once the helmet is lifted, you can drive yourself home, return to work or university classes, and resume normal daily activities without sedation or cognitive impairment.',
    icon: CarFront,
  },
  {
    when: 'Weeks 2 through 6',
    title: 'Progressive symptom relief',
    body: 'Patients typically report steadier sleep, improved daytime energy, and lifting of depressive or obsessive symptoms between sessions 10 and 20, consolidating through session 30.',
    icon: Sparkles,
  },
];

/* ─── Suitability quiz ────────────────────────────────────────── */
export const QUIZ_CONDITIONS = [
  { value: 'Major Depressive Disorder (MDD)', coil: 'H1 Coil', title: 'Major Depressive Disorder (MDD)', body: 'Persistent depressed mood, loss of interest, fatigue, or incomplete relief from antidepressants.' },
  { value: 'Anxious Depression', coil: 'H1 Coil', title: 'Anxious Depression', body: 'Depressive symptoms accompanied by significant anxiety, inner restlessness, or somatic tension.' },
  { value: 'Obsessive-Compulsive Disorder (OCD)', coil: 'H7 Coil', title: 'Obsessive-Compulsive Disorder (OCD)', body: 'Recurrent intrusive thoughts and compulsive behaviors unresponsive to SSRIs or psychotherapy.' },
  { value: 'Smoking Cessation', coil: 'H4 Coil', title: 'Smoking Addiction / Cessation', body: 'Targeted neuromodulation to reduce nicotine cravings and support smoking cessation.' },
];

export const QUIZ_HISTORY = [
  { value: 'Tried one or more medications without full remission', title: 'Tried one or more medications without full remission', body: 'Symptoms persist or relapse despite taking prescribed psychiatric medications.' },
  { value: 'Intolerable side effects from oral medications', title: 'Experienced intolerable side effects from oral medications', body: 'Weight gain, drowsiness, stomach upset, or sexual side effects make tablets difficult to continue.' },
  { value: 'Seeking non-invasive alternative before considering ECT', title: 'Seeking a non-invasive alternative before considering ECT', body: 'Looking for strong clinical efficacy without general anesthesia or memory impairment.' },
  { value: 'Initial psychiatric consultation or counseling only', title: 'Initial psychiatric consultation or psychotherapy only so far', body: 'Exploring evidence-based neuromodulation options with Dr. Ravi Raj Timasina.' },
];

export type SafetyLevel = 'standard' | 'seizure' | 'implant';
export const QUIZ_SAFETY: { value: string; level: SafetyLevel; title: string; body: string }[] = [
  { value: 'Standard safety profile (no cranial metal implants or seizure history)', level: 'standard', title: 'No cranial metal implants, pacemakers, or seizure history', body: 'Dental fillings, crowns, and standard braces are completely safe for Deep TMS.' },
  { value: 'History of seizures or neurological event (requires specialist evaluation)', level: 'seizure', title: 'History of seizures, epilepsy, or significant head injury', body: 'Requires individualized neurological risk assessment by Dr. Ravi Raj Timasina.' },
  { value: 'Implanted electronic or metallic device near head/neck (requires direct implant clearance)', level: 'implant', title: 'Cochlear implant, aneurysm clip, cranial stent, or pacemaker', body: 'Ferromagnetic or electronic devices near the head/neck require direct medical review before clearance.' },
];

/* ─── Booking form options ────────────────────────────────────── */
export const CITY_OPTIONS = [
  { value: 'Pokhara / Kaski', label: 'Pokhara / Kaski (Local resident)' },
  { value: 'Kathmandu Valley', label: 'Kathmandu / Lalitpur / Bhaktapur' },
  { value: 'Chitwan / Nawalpur', label: 'Chitwan / Nawalpur' },
  { value: 'Butwal / Bhairahawa', label: 'Butwal / Bhairahawa / Rupandehi' },
  { value: 'Other District in Nepal', label: 'Other district in Nepal' },
  { value: 'International / NRN', label: 'International / NRN visiting Nepal' },
];

export const MODE_OPTIONS = [
  { value: 'In-Person at Pokhara clinic', label: 'In-person at Shantipath, Amarsingh, Pokhara' },
  { value: 'Pre-Visit Tele-Consultation', label: 'Pre-visit tele-consultation (phone or video)' },
];

export const CONDITION_OPTIONS = [
  { value: 'Major Depressive Disorder (MDD)', label: 'Major Depressive Disorder (MDD)' },
  { value: 'Anxious Depression', label: 'Anxious Depression' },
  { value: 'Obsessive-Compulsive Disorder (OCD)', label: 'Obsessive-Compulsive Disorder (OCD)' },
  { value: 'Smoking Cessation', label: 'Smoking Cessation' },
  { value: 'Psychiatric Evaluation Needed', label: 'General psychiatric evaluation needed' },
];

/* ─── FAQ ─────────────────────────────────────────────────────── */
export const FAQS = [
  {
    q: 'How many Deep TMS sessions are required for a full course?',
    a: 'A typical acute treatment course for Major Depressive Disorder or Obsessive-Compulsive Disorder comprises 20 to 36 sessions delivered once daily, five days per week, over 4 to 6 weeks. Smoking cessation protocols involve 15 daily sessions followed by 3 weekly maintenance sessions.',
  },
  {
    q: 'Is the procedure painful or uncomfortable?',
    a: 'Deep TMS does not require anesthesia or sedation. During the 20-minute session, you feel a brisk, rhythmic tapping sensation on the scalp and hear a clicking sound muffled by protective earplugs. Most patients adjust comfortably within the first two or three visits.',
  },
  {
    q: 'How can patients from Kathmandu, Chitwan, or Butwal plan treatment in Pokhara?',
    a: 'Out-of-town patients begin with a pre-visit tele-screening with Dr. Ravi Raj Timasina so eligibility and safety checks are confirmed prior to travel. Our clinic desk in Amarsinghchowk assists with hotel and serviced apartment options nearby, and Pokhara Regional International Airport is approximately 10 minutes away.',
  },
  {
    q: 'Should I continue my current psychiatric medications during Deep TMS?',
    a: 'Yes. BrainsWay Deep TMS is safe and effective when administered alongside existing antidepressant or anti-obsessional medications. Never discontinue or taper prescribed tablets abruptly before starting TMS; Dr. Timasina will review your medication regimen during your consultation.',
  },
];
