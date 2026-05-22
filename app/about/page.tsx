import type { Metadata } from "next";
import type { ReactNode } from "react";
import { defaultOpenGraphImage } from "@/app/seo";
import ObviousReasons from "@/components/About/ObviousReasons";

export const metadata: Metadata = {
  title: "About - Faruq Adeyeye",
  description:
    "About Faruq Adeyeye, a Nigeria-based Product/UI/UX designer working across product design, web design, research, and graphic design.",
  openGraph: {
    title: "About - Faruq Adeyeye",
    description:
      "A short introduction to Faruq Adeyeye, his design practice, background, and interests.",
    url: "/about",
    siteName: "Faruq Adeyeye",
    images: [defaultOpenGraphImage],
    type: "profile",
  },
};

interface AboutSectionProps {
  label: string;
  children: ReactNode;
}

function AboutSection({ label, children }: AboutSectionProps) {
  return (
    <section className="flex flex-col gap-2">
      <p className="font-inter-14 font-semibold uppercase tracking-widest text-[#9A9A9A]">
        {label}
      </p>
      <div>{children}</div>
    </section>
  );
}

function BodyP({ children }: { children: ReactNode }) {
  return (
    <p className="font-inter-20 font-normal text-[#212121]">
      {children}
    </p>
  );
}

export default function AboutPage() {
  return (
    <main className="w-full px-4 sm:px-8 lg:px-[120px]">
      <div className="w-full max-w-[712px] mx-auto flex flex-col gap-16 py-16">
        <AboutSection label="Who am I">
          <div className="flex flex-col gap-4">
            <BodyP>
              I&apos;m Faruq Adeyeye, a designer raised in Nigeria, and I&apos;m
              currently trying my best to find my place in the growing world of
              design and tech. I grew up watching cartoons and drawing stuff,
              went on to study computer engineering at Obafemi Awolowo
              University, and now I spend my time building usable digital
              experiences for different kinds of people.
            </BodyP>
            <BodyP>
              My design practice currently involves product and web design,
              research and graphic design. I love learning new things and
              recently, I&apos;ve been typing a lot while using AI to code.
            </BodyP>
          </div>
        </AboutSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-[40px]">
          <AboutSection label="What I'm up to">
            <BodyP>
              Trying to get better at different kinds of design - graphics and
              branding especially
            </BodyP>
          </AboutSection>

          <AboutSection label="Why design">
            <BodyP>
              Apart from <ObviousReasons />, I wanted to be part of the cool
              people who build stuff for other people
            </BodyP>
          </AboutSection>
        </div>

        <AboutSection label="What I love">
          <div className="flex flex-col gap-4">
            <BodyP>
              Outside of design, it&apos;s a whole bunch of stuff. I&apos;m usually
              reading or watching historical content. Apart from that, playing
              football and football games, watching football (lifelong Chelsea
              fan), watching anime and movies, reading books and manga, and
              listening to music on Spotify and YouTube.
            </BodyP>
            <BodyP>
              I&apos;m currently reading about the patrician houses, and the
              great military and political figures of the ancient Roman empire.
            </BodyP>
          </div>
        </AboutSection>
      </div>
    </main>
  );
}

