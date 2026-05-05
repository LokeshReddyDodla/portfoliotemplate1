// Sample doctor data — matches the JSON shape in §11 of the design spec.
// In production this is hydrated from the intake form.

export const doctorData = {
  identity: {
    fullName: 'Aris Thorne',
    postNoms: ['MBBS', 'MD (Internal Medicine)', 'DM Endocrinology'],
    role: {
      title: 'Consultant Endocrinologist',
      institution: 'Meridian Endocrine Clinic, Bengaluru'
    },
    summary:
      'I help adults reverse type-2 diabetes, manage thyroid disease, and lose weight sustainably using continuous glucose monitoring and the latest GLP-1 protocols. Sixteen years of practice, 12,000+ patients, one rule: evidence first, jargon never.',
    headshotUrl:
      'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=900&h=900&fit=crop&crop=faces&q=80'
  },

  expertise: {
    primarySpecialty: 'Diabetes & Metabolism',
    services: [
      {
        icon: 'droplet',
        title: 'Type-2 Diabetes Reversal',
        description:
          'Structured 12-week reversal program combining CGM data, nutrition, and medication tapering.'
      },
      {
        icon: 'thyroid',
        title: 'Thyroid Disorders',
        description:
          'Hypothyroidism, Hashimoto’s, Graves’ disease, and post-surgical management.'
      },
      {
        icon: 'scale',
        title: 'GLP-1 Weight Loss',
        description:
          'Semaglutide and tirzepatide protocols with monthly metabolic review and lifestyle coaching.'
      },
      {
        icon: 'pcos',
        title: 'PCOS & Metabolic Health',
        description:
          'Insulin-resistance focused care for PCOS, fertility planning, and prediabetes reversal.'
      },
      {
        icon: 'bone',
        title: 'Osteoporosis & Bone Health',
        description:
          'DEXA-led diagnosis, hormone evaluation, and long-term fracture-risk reduction.'
      },
      {
        icon: 'pituitary',
        title: 'Pituitary & Adrenal',
        description:
          'Acromegaly, Cushing’s, prolactinoma, and adrenal incidentaloma evaluation.'
      }
    ],
    philosophy:
      'I treat the patient, not the lab report. Every plan is built around your numbers, your routine, and what you can actually keep up with for the next ten years — not the next ten days.',
    usp: {
      title: 'AI-assisted CGM analytics',
      body: 'I read your continuous-glucose data alongside an AI model that flags micro-patterns most clinicians miss — dawn-phenomenon spikes, post-prandial drift, sleep-stage hypos. You leave each visit with a one-page action plan, not a prescription dump.',
      linkLabel: 'How the analytics work',
      linkHref: '#'
    }
  },

  impact: {
    patientsTreated: 12000,
    yearsInPractice: 16,
    extraStats: [
      { label: 'Medical camps', value: 42 },
      { label: 'Reversal program graduates', value: 890 }
    ],
    awards: [
      {
        title: 'Young Endocrinologist Award',
        body: 'Research Society for the Study of Diabetes in India (RSSDI)',
        year: 2021
      },
      {
        title: 'Best Clinical Research Paper',
        body: 'Endocrine Society of India',
        year: 2019
      },
      {
        title: 'Distinguished Faculty',
        body: 'AIIMS New Delhi, Visiting Programme',
        year: 2023
      },
      {
        title: 'Patient Choice Award',
        body: 'Practo Healthcare Awards',
        year: 2024
      }
    ]
  },

  research: {
    education: [
      {
        degree: 'DM Endocrinology',
        institution: 'All India Institute of Medical Sciences, New Delhi',
        year: 2014
      },
      {
        degree: 'MD Internal Medicine',
        institution: 'Christian Medical College, Vellore',
        year: 2010
      },
      {
        degree: 'MBBS',
        institution: 'Bangalore Medical College',
        year: 2006
      }
    ],
    publications: [
      {
        title: 'Real-world adherence to once-weekly GLP-1 receptor agonists in South Asian adults',
        journal: 'Lancet Diabetes & Endocrinology',
        year: 2023,
        href: '#'
      },
      {
        title: 'Continuous glucose monitoring as a behavioural intervention in early type-2 diabetes',
        journal: 'Diabetes Care',
        year: 2022,
        href: '#'
      },
      {
        title: 'Vitamin D status and insulin sensitivity in urban Indian women with PCOS',
        journal: 'Journal of Clinical Endocrinology & Metabolism',
        year: 2020,
        href: '#'
      },
      {
        title: 'Thyroid dysfunction in pregnancy: a five-year retrospective cohort',
        journal: 'Indian Journal of Endocrinology and Metabolism',
        year: 2018,
        href: '#'
      }
    ],
    trials: [
      {
        title: 'GLP-1 Adherence in Indian T2DM (GAIT-IN) — Principal Investigator',
        year: 2023
      },
      {
        title: 'Tirzepatide in Real-World Practice (TIRP) — Site Investigator',
        year: 2024
      }
    ],
    media: [
      {
        outlet: 'The Hindu',
        title: 'Reversing diabetes after 40: what actually works',
        href: '#'
      },
      {
        outlet: 'Mint Lounge',
        title: 'Why your CGM number matters more than your weight',
        href: '#'
      },
      {
        outlet: 'YourStory Health',
        title: 'GLP-1s in India: hype, cost, and the reality on the ground',
        href: '#'
      }
    ]
  },

  trust: {
    faqs: [
      {
        question: 'Can my type-2 diabetes really be reversed?',
        answer:
          'In many cases, yes — especially when caught within the first 5–7 years of diagnosis and BMI is still modifiable. Reversal here means HbA1c under 6.5 without diabetes medication, sustained for at least a year. Roughly 40% of my structured-program patients achieve and hold this. The rest meaningfully reduce their medication and complications.'
      },
      {
        question: 'What are the side effects of GLP-1 medications like semaglutide?',
        answer:
          'The most common are nausea, mild constipation, and reduced appetite — typically peaking in the first two weeks after a dose increase, then settling. Rarer concerns include gallbladder issues and pancreatitis; we screen for these before and during treatment. We start low, titrate slowly, and review every four weeks.'
      },
      {
        question: 'Do I need a continuous glucose monitor?',
        answer:
          'For 14 days, almost every adult with insulin resistance benefits from one — it shows you which foods spike your glucose specifically. For ongoing use, it depends on your treatment intensity. Patients on insulin or in active reversal protocols usually wear one full-time; everyone else uses it intermittently.'
      },
      {
        question: 'How long is a typical consultation?',
        answer:
          'First consultations are 45 minutes. Follow-ups are 20 minutes. We block enough time to actually look at your data — lab results, CGM exports, food logs — not just to refill prescriptions.'
      },
      {
        question: 'Do you offer online consultations?',
        answer:
          'Yes. After your first in-person visit, follow-ups can be online via secure video. Lab orders and prescriptions are issued digitally. International patients are seen by appointment in IST evenings.'
      }
    ],
    tips: [
      {
        tag: 'Diabetes',
        title: 'Walk after every meal',
        body: 'Even 10 minutes of walking after dinner blunts your post-meal glucose spike by 20–30%. It is the single highest-leverage habit in metabolic health.'
      },
      {
        tag: 'Thyroid',
        title: 'Take levothyroxine on an empty stomach',
        body: 'Wait 45–60 minutes before coffee, milk, or calcium supplements. This is the most common reason “my thyroid medicine isn’t working.”'
      },
      {
        tag: 'Weight',
        title: 'Sleep is a metabolic drug',
        body: 'Less than 6 hours of sleep raises insulin resistance and ghrelin within a week. No diet survives chronic sleep debt.'
      }
    ]
  },

  logistics: {
    address: [
      'Meridian Endocrine Clinic',
      '2nd Floor, 12 MG Road',
      'Bengaluru 560001'
    ],
    hours: [
      { day: 'Mon', hours: '9:00 AM – 5:00 PM' },
      { day: 'Tue', hours: '9:00 AM – 5:00 PM' },
      { day: 'Wed', hours: '9:00 AM – 1:00 PM' },
      { day: 'Thu', hours: '9:00 AM – 5:00 PM' },
      { day: 'Fri', hours: '9:00 AM – 5:00 PM' },
      { day: 'Sat', hours: '10:00 AM – 2:00 PM' },
      { day: 'Sun', hours: null }
    ],
    phone: '+91 80 4567 1234',
    whatsapp: 'https://wa.me/918045671234',
    bookingHref: 'https://book.meridianendocrine.com/dr-thorne',
    social: [
      { platform: 'linkedin', href: 'https://linkedin.com/in/dr-aris-thorne' },
      { platform: 'twitter', href: 'https://twitter.com/dr_aris_thorne' },
      { platform: 'instagram', href: 'https://instagram.com/dr.aristhorne' }
    ]
  }
};
