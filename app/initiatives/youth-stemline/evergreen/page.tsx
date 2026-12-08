import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'YouthStemline Shapes the Future — The Greenhill Evergreen',
}

const PAGE_IMAGE = '/coverage/greenhill-evergreen.jpg'

// Transcribed from the printed page (The Evergreen, Nov 11, 2026, News 03),
// which only exists in print. Spellings are kept as printed.
type Block = { heading: string } | { text: string }

const ARTICLE: Block[] = [
  { text: 'Junior Ronak Ramnani joined YouthStemline in 2024 when one of the co-founders asked him to build its website.' },
  { text: 'A student-led organization, YouthStemline publishes articles by teenage writers and hosts workshops for children to share accurate information about STEM-related topics. Misinformation hurts future generations and their knowledge of science in the world, the group’s mission statement declares.' },
  { text: 'Ramnani says he never imagined how the invitation from Hockaday School junior Aravli Paliwal to build YouthStemline’s website would turn into so much more.' },
  { text: '“When I remember last summer when I started this, I didn’t expect it to take over my life,” Ramnani said.' },

  { heading: 'Publication' },
  { text: 'Just before Ramnani joined the organization, Paliwal created the concept for YouthStemline in May 2024. Drawing on her experience with a student-led political science-based publication, Paliwal saw a need for students interested in STEM to have an outlet.' },
  { text: 'The organization publishes articles about STEM topics for teenage readers. Ramnani says passionate writers drive the publication’s mission to make STEM interesting for readers.' },
  { text: 'Unlike many digital publications, YouthStemline does not set deadlines for its staff writers called “Stem Scribes.” Paliwal says the organization allows writers to explore new topics, thereby inspiring self-motivation and increasing the quality of articles.' },
  { text: '“We want to provide a space for these teenagers to be able to express their love for writing and STEM without a pressured environment,” Ramnani said. “I think a lot of times where kids are expected to write, especially when it comes to STEM, it’s in a very high-pressure environment in school or in competitions.”' },
  { text: 'The YouthStemline publication process involves an informal pitch before publication. The writer drafts the piece and submits it to a section editor and one of the four executive team members for final review.' },
  { text: 'The website published 26 articles in 2025 that reached readers across 41 countries, according to a YouthStemline Instagram post.' },
  { text: 'In the quest to reach a larger audience, the publication encountered stereotypes about its quality of work because of the age of the writers, Paliwal said.' },
  { text: '“I think that it’s such a harmful belief to think that because it was written by somebody that’s 15, they don’t know what they’re talking about,” Paliwal said. “It’s often people that are 15 that are interested in the most niche topics and have the most to say about them.”' },

  { heading: 'Workshop' },
  { text: 'YouthStemline’s workshop, TomorrowMakers, introduces children ages 4 to 12 to STEM in an interactive environment. The goal is to spark interest without the assignment-based learning that students receive in school.' },
  { text: 'These workshops are hosted across the Dallas-Fort Worth area, including the Preston Royal Branch Library and the Dallas Police Association. Each workshop includes an introduction to the topic, an interactive activity and exposure to a YouthStemline article with help from the workshop leaders.' },
  { text: '“By having group discussions, by having the older kids just say out loud what they think a topic is to teach the younger kids, it’s like a self-fulfilling prophecy,” Paliwal said.' },
  { text: 'Because artificial intelligence is expanding quickly, TomorrowMakers focuses on teaching students how AI functions.' },
  { text: '“AI is moving extremely fast,” Ramnani said. “We want to introduce AI topics to kids correctly, especially in a world where it’s going to be consumed by it.”' },

  { heading: 'Future Plans' },
  { text: 'Ramnani’s primary role focuses on outreach alongside running the website and social media accounts. He created a user-friendly website where individuals can read articles, sign up for TomorrowMakers workshops and receive reminder emails.' },
  { text: 'Ramnani also created a mobile app to make the publication more accessible. The app features notifications to announce new articles, an article history that allows readers to resume where they left off, a read-aloud feature and annotation tools.' },
  { text: '“It was more of a cool project for him to take on because he’s interested in this stuff rather than it offers so much benefit, it’s doing X, Y and Z,” Paliwal said. “I think it’s good to have fun with this stuff and if you’re driving everything towards an impact, you lose sight of what’s actually cool.”' },
  { text: 'Looking to the future, the organization aims to expand its TomorrowMakers workshops, even after the co-founders go to college, according to Ramnani. Another goal is to spread the group’s influence overseas, so more students have access to interactive STEM environments, Ramnani said.' },
  { text: 'Group leaders are “very ready for more,” said Greenhill junior Desi Garza, who oversees YouthStemline’s social media accounts. “They’re very adaptable, and just whatever helps build their community so that they can help DFW, they’re open to that.”' },
]

const BODY = { fontFamily: 'var(--font-garamond)', fontWeight: 400, lineHeight: 1.5, color: 'var(--text)', margin: 0 } as const

export default function EvergreenArticlePage() {
  return (
    <main className="relative w-full" style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      <div
        className="mx-auto grid gap-10 px-5 pb-24 md:grid-cols-[minmax(0,620px)_minmax(0,1fr)] md:gap-14 md:px-10"
        style={{ maxWidth: 1512, paddingTop: '56px' }}
      >
        {/* The printed page: after the text on mobile, a sticky column beside it on desktop. */}
        <a
          href={PAGE_IMAGE}
          target="_blank"
          rel="noopener noreferrer"
          className="block self-start transition-opacity hover:opacity-80 md:sticky md:top-10"
        >
          <Image
            src={PAGE_IMAGE}
            alt="Page 3 of The Evergreen, November 11, 2026, with the article YouthStemline Shapes the Future"
            width={876}
            height={1308}
            sizes="(max-width: 767px) 100vw, 700px"
            className="h-auto w-full md:h-[calc(100vh-80px)] md:w-auto md:max-w-full md:object-contain md:object-left-top"
            priority
          />
        </a>

        <article className="order-first">
          <Link
            href="/initiatives/youth-stemline"
            className="text-[18px] no-underline transition-opacity hover:opacity-60"
            style={{ ...BODY, display: 'inline-block' }}
          >
            ← Youth Stemline
          </Link>

          <p className="text-[18px] italic" style={{ ...BODY, paddingTop: '32px' }}>
            The Greenhill Evergreen · November 11, 2026
          </p>

          <h1
            className="text-[32px] md:text-[40px] leading-[1.05]"
            style={{ fontFamily: "'Redaction 20', var(--font-dm-sans), sans-serif", letterSpacing: '-0.02em', margin: 0, paddingTop: '12px' }}
          >
            YouthStemline Shapes the Future
          </h1>

          <p className="text-[18px]" style={{ ...BODY, paddingTop: '12px' }}>
            By Anvitha Sagi
          </p>

          <div style={{ paddingTop: '16px' }}>
            {ARTICLE.map((block, i) =>
              'heading' in block ? (
                <h2
                  key={i}
                  className="text-[18px]"
                  style={{ ...BODY, fontWeight: 700, paddingTop: '36px' }}
                >
                  {block.heading}
                </h2>
              ) : (
                <p key={i} className="text-[18px]" style={{ ...BODY, paddingTop: '12px' }}>
                  {block.text}
                </p>
              ),
            )}
          </div>
        </article>
      </div>
    </main>
  )
}
