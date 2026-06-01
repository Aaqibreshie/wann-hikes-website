'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './page.module.css';

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQSection {
  title: string;
  items: FAQItem[];
}

const faqData: FAQSection[] = [
  {
    title: 'General Questions',
    items: [
      {
        question: 'What is the best time to trek in Kashmir?',
        answer:
          'The ideal trekking season in Kashmir runs from July to September. During these months, the snow has melted from most high-altitude passes, meadows are lush and green, and wildflowers are in full bloom. The weather is relatively stable with daytime temperatures between 10–25°C, making it perfect for multi-day treks like the Kashmir Great Lakes and Tarsar Marsar.',
      },
      {
        question: 'Do I need prior trekking experience?',
        answer:
          'It depends on the trek you choose. We offer treks across easy, moderate, and challenging difficulty levels. Beginner-friendly treks like the Yusmarg Meadow trail require no prior experience, while high-altitude treks like the Kashmir Great Lakes are best suited for those who have completed at least one multi-day trek before. Each trek page lists the recommended experience level to help you decide.',
      },
      {
        question: 'What is the typical group size?',
        answer:
          'Our groups typically consist of 8 to 15 trekkers. This ensures a balance between a lively group atmosphere and personalized attention from our trek leaders. Smaller groups also minimize our environmental footprint on the trails. For private or corporate groups, we can arrange custom batch sizes—just reach out to us.',
      },
      {
        question: 'Are solo trekkers welcome?',
        answer:
          'Absolutely! A large number of our trekkers join solo and leave with lifelong friends. You will be part of a group of like-minded adventurers, and our experienced guides ensure everyone feels included and safe throughout the journey. We also have a community group where solo trekkers can connect before the trek.',
      },
      {
        question: 'What is the minimum age requirement?',
        answer:
          'The minimum age to join our treks is 14 years, provided the trekker is accompanied by a parent or legal guardian. Solo trekkers must be at least 18 years of age. There is no strict upper age limit—what matters most is your fitness level and willingness to embrace the mountains. We have had trekkers in their 60s complete our trails!',
      },
    ],
  },
  {
    title: 'Trek Preparation',
    items: [
      {
        question: 'What fitness level is required?',
        answer:
          'We recommend a moderate level of cardiovascular fitness. As a baseline, you should be able to comfortably jog 5 kilometres without stopping. We suggest starting a fitness routine at least 6–8 weeks before your trek—include brisk walking, jogging, stair climbing, and squats. On higher-altitude treks, good stamina and leg strength make a significant difference in your overall experience.',
      },
      {
        question: 'What should I pack for a trek?',
        answer:
          'Pack in layers: a moisture-wicking base layer, a warm fleece or down jacket, and a waterproof/windproof outer shell. Essential items include sturdy trekking shoes (broken in beforehand), a 50–60L backpack, a rain poncho, sunscreen, sunglasses, a headlamp, water bottles, and personal medications. We provide a detailed packing checklist after booking, tailored to your specific trek and season.',
      },
      {
        question: 'Is altitude sickness a concern?',
        answer:
          'Yes, altitude sickness can affect anyone, regardless of fitness level, on treks that go above 3,500 metres. We mitigate this by building acclimatization days into our itineraries, maintaining a gradual ascent profile, and having our guides trained in recognizing early symptoms. We also carry basic medical supplies including Diamox. If symptoms become severe, we have evacuation protocols in place for your safety.',
      },
      {
        question: 'Do you provide trekking gear?',
        answer:
          'We provide all major camping gear including high-quality tents, sleeping bags rated for sub-zero temperatures, trekking poles, crampons (when needed), and a fully-equipped kitchen setup at campsites. Personal gear such as clothing, trekking shoes, backpacks, and toiletries should be arranged on your own. Rental options for select gear can be arranged upon request at an additional cost.',
      },
    ],
  },
  {
    title: 'Booking & Logistics',
    items: [
      {
        question: 'How do I book a trek?',
        answer:
          'Booking is simple! You can reserve your spot directly through our Reserve page on the website. Choose your preferred trek and batch dates, fill in your details, and make the payment. Alternatively, you can contact us via email or phone and our team will walk you through the process. We recommend booking early as popular batches fill up fast, especially during peak season.',
      },
      {
        question: 'What is included in the trek price?',
        answer:
          'Our trek fee includes accommodation in tents at all campsites, all meals from dinner on Day 1 to lunch on the last day (vegetarian and non-vegetarian options), an experienced certified trek leader, support staff, all necessary permits and forest fees, and transportation from Srinagar to the trek base point and back. It does not include travel to and from Srinagar, personal gear, or travel insurance.',
      },
      {
        question: 'What is the cancellation policy?',
        answer:
          'We understand plans can change. If you cancel 30 or more days before the trek start date, you receive a full refund. Cancellations made between 15 and 30 days before departure are eligible for a 50% refund. Unfortunately, cancellations less than 15 days before the trek start date are non-refundable. However, you can transfer your booking to another person at no additional charge up to 7 days before departure.',
      },
      {
        question: 'How do I reach the trek starting point?',
        answer:
          'All our treks start with a pickup from Srinagar. We arrange shared transport (usually a tempo traveller) from a designated meeting point in Srinagar to the trek basecamp. Most trekkers fly into Sheikh ul-Alam International Airport (SXR) in Srinagar. We recommend arriving a day early to rest and explore the city. Detailed joining instructions with the exact meeting point and time are shared one week before your trek.',
      },
    ],
  },
];

function AccordionItem({ item }: { item: FAQItem }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={styles.item}>
      <button
        className={`${styles.question} ${isOpen ? styles.questionActive : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <span>{item.question}</span>
        <span className={`${styles.icon} ${isOpen ? styles.iconActive : ''}`}>
          {isOpen ? '−' : '+'}
        </span>
      </button>
      <div className={`${styles.answer} ${isOpen ? styles.answerOpen : ''}`}>
        <p className={styles.answerText}>{item.answer}</p>
      </div>
    </div>
  );
}

export default function FAQ() {
  return (
    <div className={styles.page}>
      <div className="container">
        <div className={styles.header}>
          <h1 className={styles.title}>Frequently Asked Questions</h1>
          <p className={styles.subtitle}>
            Everything you need to know before hitting the trails in Kashmir.
            Can&apos;t find your answer? Feel free to reach out to us.
          </p>
        </div>

        {faqData.map((section) => (
          <div key={section.title} className={styles.section}>
            <h2 className={styles.sectionTitle}>{section.title}</h2>
            {section.items.map((item) => (
              <AccordionItem key={item.question} item={item} />
            ))}
          </div>
        ))}

        <div className={styles.cta}>
          <h2 className={styles.ctaTitle}>Still have questions?</h2>
          <p className={styles.ctaText}>
            Our team is happy to help with anything about your upcoming trek.
          </p>
          <Link href="/contact" className={styles.ctaButton}>
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
