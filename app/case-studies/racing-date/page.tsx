import type { Metadata } from 'next'
import CaseStudyLayout, { SectionLink } from '@/components/CaseStudy/CaseStudyLayout'
import CaseStudySection from '@/components/CaseStudy/CaseStudySection'
import SectionText from '@/components/CaseStudy/SectionText'
import ImageGrid from '@/components/CaseStudy/ImageGrid'
import VideoEmbed from '@/components/CaseStudy/VideoEmbed'
import { defaultOpenGraphImage } from '@/app/seo'

export const metadata: Metadata = {
  title: 'Racing Date Case Study - Faruq Adeyeye',
  description:
    'A UI design case study for Racing Date, a niche mobile dating platform for auto-racing enthusiasts.',
  openGraph: {
    title: 'Racing Date Case Study - Faruq Adeyeye',
    description:
      'Interface design for a mobile dating app built around auto-racing interests, onboarding, matching, events, groups, and premium features.',
    url: '/case-studies/racing-date',
    siteName: 'Faruq Adeyeye',
    images: [defaultOpenGraphImage],
    type: 'article',
  },
}

// ─── SECTION DEFINITIONS ─────────────────────────────────────────────────────
// Drive the sidebar. Order here is the order they appear in the nav.

const SECTIONS: SectionLink[] = [
  { id: 'the-brief',                 label: 'The Brief' },
  { id: 'understanding-what-works',  label: 'Understanding What Works' },
  { id: 'components',                label: 'Styles and Components' },
  { id: 'final-designs',             label: 'Final Designs' },
]

// ─── PAGE ─────────────────────────────────────────────────────────────────────

export default function RacingDateCaseStudy() {
  return (
    <CaseStudyLayout sections={SECTIONS}>

      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <header className="mb-10">
        <h1 className="font-inter-24 font-bold text-[#212121] leading-[1.5] mb-4">
          Interface Design for a Mobile Dating Platform
        </h1>

        <p className="font-inter-16 text-[#555555] leading-[1.7] mb-8">
          User interface design for a niche dating platform targeted at auto-racing enthusiasts
        </p>

        {/* Project metadata */}
        <dl className="grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-5">
          {(
            [
              { label: 'PERIOD',  value: 'Q1 2025' },
              { label: 'ROLE',    value: 'UI Designer' },
            ] as const
          ).map(({ label, value }) => (
            <div key={label}>
              <dt className="font-inter-14 font-semibold text-[#9A9A9A] mb-1">{label}</dt>
              <dd className="font-inter-16 font-regular text-[#212121] leading-[1.7]">{value}</dd>
            </div>
          ))}
        </dl>
      </header>

      {/* ── SECTIONS ──────────────────────────────────────────────────────── */}
      {/*
        All sections live in a single div.space-y-10.
        This is the only spacing mechanism between sections; do not add
        vertical margin directly to <CaseStudySection>.
      */}
      <div className="space-y-10">

        {/* ── THE BRIEF ─────────────────────────────────────────────────── */}
                <CaseStudySection
                  id="the-brief"
                  title="The Brief: UI design for a mobile dating platform for auto-racing enthusiasts"
                >
                  <SectionText>
                    <p>
                      The brief was quite simple. Design the user experience for a dating application that 
                      caters to a unique set of users: auto-racing lovers. My role involved defining the direction
                      for the designs around an existing brand guideline, prioritising features to build, and creating
                      the UI designs for these features.
                    </p>
                  </SectionText>
                </CaseStudySection>
        
                {/* ── UNDERSTANDING WHAT WORKS ───────────────────────────────────────────────────── */}
                <CaseStudySection
                  id="understanding-what-works"
                  title="Understanding What Works"
                >
                  <SectionText>
                    <p>
                      In order to fully translate the requirements stated by the client for the mobile application, 
                      I had to take a look at how popular dating platforms designed their applications to understand 
                      what they did, why they did it, and how the did it. I made a list of questions I needed answers to, 
                      and then highlighted two major ones:
                    </p>
                    <ul>
                        <li>
                            How did they handle new user onboarding and collect personal information?
                        </li>
                        <li>
                            How was their subscription integrated into the application?
                        </li>
                    </ul>
                  </SectionText>
                  <SectionText>
                    <p>
                      My findings combined with the brief allowed me to come up with a user flow for the first version 
                      of the application, detailing features and suggestions for a more robust version in subsequent 
                      app versions.
                    </p>
                  </SectionText>
                    <ImageGrid
                    images={[
                        {
                            src: '/case-studies/racing-date/Design plan.jpg',
                            alt: 'User flow snippet showing features for the first version of the app',
                            caption: 'User flow snippet showing features for the first version of the app',
                        },
                    ]}
                    />
                  <SectionText>
                    <p>
                       I then used the flows to draw up initial sketches of what the application would look like to speed up the high 
                       fidelity design process.
                    </p>
                  </SectionText>
                </CaseStudySection>
        
                {/* ── COMPONENTS ──────────────────────────────────────── */}
                <CaseStudySection
                  id="components"
                  title="Styles and Components"
                >
                  <SectionText>
                    <p>
                      Wireframing my ideas helped me note down the initial components I would need and I could also increase 
                      the components and their states as needed during the design process. This kept my process quick as I didn&apos;t 
                      spend so much time designing components that could later be redundant for this version.
                    </p>
                    <p>
                       I designed colour styles, selected fonts and noted their uses, and used them alongside icons as primitives to 
                       create components. Then I detailed component states and their behaviours, and their interactions(e.g typing, swipe) when needed
                    </p>
                  </SectionText>
                  <ImageGrid
                    images={[
                        {
                            src: '/case-studies/racing-date/Components.png',
                            alt: 'Components for the mobile dating application',
                            caption: 'Components for the mobile dating application',
                        },
                    ]}
                    /> 
                </CaseStudySection>

        
                {/* ── FINAL DESIGNS ───────────────────────────────────────────────── */}
                <CaseStudySection
                  id="final-designs"
                  title="Final Designs"
                >
        
                  {/* Onboarding */}
                  <div className="mt-6 space-y-2">
                    <h3 className="font-inter-16 font-semibold text-[#212121]">Onboarding</h3>
                    <SectionText>
                      <p>
                        New users come into the app, create their account and fill in personal information that would inform 
                        the kind of people they would be be able to match with.
                      </p>
                    </SectionText>
                    <ImageGrid
                      images={[
                        {
                          src: '/case-studies/racing-date/Onboard 1.png',
                          alt: 'Onboarding screen showing how users select their preferred racing types',
                          caption: 'Onboarding screens showing how users select their preferred racing types',
                        },
                      ]}
                    />
                    <ImageGrid
                      images={[
                        {
                          src: '/case-studies/racing-date/Onboard 2.png',
                          alt: 'Onboarding screen showing how users set up their picture gallery',
                          caption: 'Onboarding screens showing how users set up their picture gallery',
                        },
                      ]}
                    />
                  </div>
        
                  {/* Matching */}
                  <div className="mt-6 space-y-2">
                    <h3 className="font-inter-16 font-semibold text-[#212121]">Matching</h3>
                    <SectionText>
                      <p>
                        The card swipe interaction kept the matching similar to other apps in the market so users 
                        can easily perform actions they might be familiar with. 
                      </p>
                      <p>
                        They can also edit their preset preferences in order to get different suggestions.
                      </p>
                    </SectionText>
                    <ImageGrid
                      images={[
                        {
                          src: '/case-studies/racing-date/Get a match.png',
                          alt: 'Screens showing a user getting notified of a match alongside likes',
                          caption: 'Screens showing a user getting notified of a match alongside likes',
                        },
                      ]}
                    />
                    <ImageGrid
                      images={[
                        {
                          src: '/case-studies/racing-date/Matches.png',
                          alt: 'Screens showing how a user could go through profile and find matches',
                          caption: 'Screens showing how a user could go through profile and find matches',
                        },
                      ]}
                    />
                  </div>
        
                  {/* Events and Groups */}
                  <div className="mt-6 space-y-2">
                    <h3 className="font-inter-16 font-semibold text-[#212121]">Events and Groups</h3>
                    <SectionText>
                      <p>
                        Events were set up as an alternative way to meet people within the app. Filters let them find 
                        events based on their preferences and choose whether they would attend or not. Users can also 
                        create their own events and people can join them.
                      </p>
                    </SectionText>
                    <ImageGrid
                      images={[
                        {
                          src: '/case-studies/racing-date/Events.png',
                          alt: 'Screens showing event listings',
                          caption: 'Screens showing event listings',
                        },
                      ]}
                    />
                    <SectionText>
                      <p>
                        Groups came about as a way for people attending events to communicate with each other. 
                        Choosing to attend an event automatically added users to a group and they could discuss 
                        the event in detail, and get to know one another before meeting up.
                      </p>
                    </SectionText>
                    <ImageGrid
                      images={[
                        {
                          src: '/case-studies/racing-date/Groups.png',
                          alt: 'Screens showing groups created for events',
                          caption: 'Screens showing groups created for events',
                        },
                      ]}
                    />
                  </div>
        
                  {/* Premium */}
                  <div className="mt-6 space-y-2">
                    <h3 className="font-inter-16 font-semibold text-[#212121]">Premium</h3>
                    <SectionText>
                      <p>
                        Certain features, like “Likes” where users could see those who liked their profiles, were hidden 
                        behind a paywall, while some others had their features limited.
                      </p>
                    </SectionText>
                    <ImageGrid
                      images={[
                        {
                          src: '/case-studies/racing-date/Premium.png',
                          alt: 'Screens showing the user&apos;s profile and premium features',
                          caption: 'Screens showing the user&apos;s profile and premium features',
                        },
                      ]}
                    />
                  </div>

                  {/* App Feedback */}
                  <div className="mt-6 space-y-2">
                    <h3 className="font-inter-16 font-semibold text-[#212121]">Application Feedback</h3>
                    <SectionText>
                      <p>
                        Reporting bugs and requesting assistance can easily be done in-app, allowing users to 
                        further explain their request and even add screenshots.
                      </p>
                    </SectionText>
                    <ImageGrid
                      images={[
                        {
                          src: '/case-studies/racing-date/Feedback.png',
                          alt: 'Screens showing the feedback submission process',
                          caption: 'Screens showing the feedback submission process',
                        },
                      ]}
                    />
                  </div>
                </CaseStudySection>
        
              </div>
              {/* End of sections. Next case study card goes here when ready */}
        
            </CaseStudyLayout>
          )
        } 
