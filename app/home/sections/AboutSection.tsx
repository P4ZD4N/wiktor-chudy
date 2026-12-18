import { Briefcase } from 'lucide-react';
import Image from 'next/image';
import FadeIn from '../common/animations/FadeIn';
import ButtonPrimary from '../common/components/ButtonPrimary';
import ListItem from '../common/components/ListItem';
import SectionTitle from '../common/components/SectionTitle';
import SectionWrapper from '../common/components/SectionWrapper';

export default function AboutSection() {
  return (
    <SectionWrapper bgColor="background-2" id="about">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[20%] right-[-10%] h-[400px] w-[400px] rounded-full bg-primary opacity-10 blur-[120px]" />
        <div className="absolute bottom-[10%] left-[-10%] h-[400px] w-[400px] rounded-full bg-secondary opacity-10 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <FadeIn direction="up">
          <SectionTitle subtitle="Get to know me" title="About me" />
        </FadeIn>

        <div className="grid xl:grid-cols-12 gap-12 xl:gap-16 mt-12 items-start text-left">
          <div className="xl:col-span-7 flex flex-col gap-10">
            <FadeIn direction="up" delay={0.1}>
              <div className="flex flex-col gap-3">
                <p className="text-base sm:text-lg text-gray-400 leading-relaxed">
                  Professionally, I build{' '}
                  <strong className="text-gray-200 font-medium">
                    frontend
                  </strong>{' '}
                  applications for banks, where besides shipping new features, I
                  work on large Angular upgrades, performance, accessibility, UX
                  improvements and reducing production issues.
                </p>

                <p className="text-base sm:text-lg text-gray-400 leading-relaxed">
                  I&apos;m also Co-Founder of{' '}
                  <strong className="text-gray-200 font-medium">
                    WYSZCZAJ.TO
                  </strong>
                  , community-driven map of public toilets and bushes in Poland
                  that currently helps 1,000+ people every month in finding best
                  place when they need it. I take care of it end to end, working
                  on: UI/UX design, full-stack development, infrastructure,
                  marketing and planning what&apos;s next.
                </p>
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={0.15}>
              <div className="h-px w-full bg-gradient-to-r from-white/10 to-transparent" />
            </FadeIn>

            <FadeIn direction="up" delay={0.2}>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-200 mb-4">
                  What sets me apart
                </h2>
                <div className="flex flex-col gap-3">
                  <ListItem className="text-base sm:text-lg">
                    <strong className="text-gray-200 font-medium">
                      End-to-End thinking.
                    </strong>{' '}
                    I take full responsibility for features and look at them
                    from a broader perspective instead of only coding my part. I
                    consider user needs, constraints, edge cases and other
                    full-stack aspects of the solution.
                  </ListItem>
                  <ListItem className="text-base sm:text-lg">
                    <strong className="text-gray-200 font-medium">
                      UX Sensitivity.
                    </strong>{' '}
                    I pay attention to how the interface feels and works, not
                    only to the code behind it. I like talking directly with
                    users to understand what really makes their work easier.
                  </ListItem>
                  <ListItem className="text-base sm:text-lg">
                    <strong className="text-gray-200 font-medium">
                      Proactivity.
                    </strong>{' '}
                    I notice problems early and suggest improvements instead of
                    waiting for them to become bigger issues.
                  </ListItem>
                </div>
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={0.25}>
              <div className="h-px w-full bg-gradient-to-r from-white/10 to-transparent" />
            </FadeIn>

            <FadeIn direction="up" delay={0.3}>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-200 mb-4">
                  Recent impact
                </h2>
                <div className="flex flex-col gap-3">
                  <ListItem className="text-base sm:text-lg">
                    Decreased frontend application production build time by 60%
                    by upgrading Angular from v17 to v21, removing redundant
                    dependencies and replacing Webpack with esbuild + Vite.
                  </ListItem>
                  <ListItem className="text-base sm:text-lg">
                    Reduced frontend application error and bug occurrences from
                    100+ per day to zero.
                  </ListItem>
                  <ListItem className="text-base sm:text-lg">
                    Launched unit test CI pipeline for the first time in project
                    history.
                  </ListItem>
                  <ListItem className="text-base sm:text-lg">
                    Fully modernized UI for critical banking cybersecurity
                    application.
                  </ListItem>
                </div>
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={0.35}>
              <div className="h-px w-full bg-gradient-to-r from-white/10 to-transparent" />
            </FadeIn>

            <FadeIn direction="up" delay={0.5}>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-200 mb-4">
                  Open to
                </h2>
                <div className="flex flex-col gap-3">
                  <ListItem className="text-base sm:text-lg">
                    Full-stack, Frontend or Backend Engineer roles.
                  </ListItem>
                  <ListItem className="text-base sm:text-lg">
                    Projects with Java & Angular tech stack.
                  </ListItem>
                  <ListItem className="text-base sm:text-lg">
                    Collaborate with teams focused on solving meaningful
                    problems.
                  </ListItem>
                </div>
              </div>
            </FadeIn>
          </div>

          <div className="xl:col-span-5 flex flex-col items-center xl:items-end w-full xl:sticky xl:top-32 order-first xl:order-last">
            <div className="w-full sm:w-[400px] xl:w-full max-w-md flex flex-col gap-8">
              <FadeIn
                direction="up"
                delay={0.4}
                blur={false}
                className="w-full relative group"
              >
                <div className="absolute -inset-4 bg-primary opacity-20 blur-3xl rounded-full transition-opacity duration-500 group-hover:opacity-30" />

                <div className="relative p-2 rounded-2xl bg-white/5 border border-white/10 shadow-2xl transition-transform duration-500 group-hover:-translate-y-2">
                  <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden bg-background-1">
                    <Image
                      src="/me.jpeg"
                      alt="Wiktor Chudy"
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </div>
              </FadeIn>

              <FadeIn direction="up" delay={0.5}>
                <div className="w-full flex justify-center">
                  <ButtonPrimary
                    text="My experience"
                    href="#experience"
                    icon={<Briefcase size={20} />}
                  />
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
