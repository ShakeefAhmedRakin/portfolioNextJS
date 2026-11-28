import { buttonVariants } from "@/components/ui/button";
import { ScrollLink } from "@/components/ui/scroll-link";
import { TypographyH1, TypographyP } from "@/components/ui/typography";
import { SectionWrapper } from "@/components/ui/wrappers";
import SiteConfig from "@/content/site-config";
import Image from "next/image";
import Link from "next/link";
import { GoLinkExternal } from "react-icons/go";

export default function HeroSection() {
  return (
    <SectionWrapper innerClassName="flex justify-between items-center flex-col lg:flex-row gap-8">
      <div className="animate-fade-up animate-ease animate-delay-200 animate-duration-[1500ms] animate-once relative aspect-video w-full shrink-0 lg:aspect-square lg:w-87.5">
        <Image
          src={SiteConfig.gallery.aboutHeroImage.src}
          blurDataURL={SiteConfig.gallery.aboutHeroImage.blurURL}
          placeholder="blur"
          priority
          fetchPriority="high"
          fill
          sizes="(min-width: 1024px) 350px, 100vw"
          title={SiteConfig.gallery.aboutHeroImage.name}
          draggable={false}
          alt={SiteConfig.gallery.aboutHeroImage.name}
          className="rounded-[50px] object-cover"
          style={{ objectPosition: "50% 29%" }}
        />
      </div>
      <div className="animate-fade-up animate-ease animate-delay-800 animate-duration-[1500ms] animate-once flex-1 space-y-2.5">
        <TypographyH1 className="font-light">ABOUT ME</TypographyH1>
        <TypographyP className="text-foreground/65 mt-2">
          I&apos;m a software engineer based in{" "}
          <span className="text-foreground/80 font-semibold">
            {SiteConfig.location}
          </span>
          , who enjoys solving complex engineering problems and turning ideas
          into well-structured products. I care deeply about writing clean,
          modular code, designing systems that scale, and building solutions
          that remain maintainable as they grow. Outside of engineering,
          I&apos;m into music, gaming, and anime.
        </TypographyP>
        <div className="mt-4 flex w-full flex-col gap-2 md:max-w-none md:flex-row">
          <div className="flex w-full md:w-auto">
            <ScrollLink
              to="experience"
              as="button"
              className={buttonVariants({
                variant: "outline",
                size: "lg",
                className:
                  "min-w-0 flex-1 border-r-0 bg-transparent text-xs md:w-36! md:flex-none",
              })}
            >
              Work Experience
            </ScrollLink>
            <ScrollLink
              to="expertise"
              as="button"
              className={buttonVariants({
                variant: "outline",
                size: "lg",
                className:
                  "min-w-0 flex-1 bg-transparent text-xs md:w-36! md:flex-none",
              })}
            >
              Technical Expertise
            </ScrollLink>
          </div>
          <Link
            href={SiteConfig.resumeLink}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({
              className: "w-full! text-xs md:w-36!",
              variant: "default",
              size: "lg",
            })}
            title="Full Resume"
            aria-label="View Full Resume"
          >
            Full Resume{" "}
            <GoLinkExternal size={10} className="mb-0.5 inline-block" />
          </Link>
        </div>
      </div>
    </SectionWrapper>
  );
}
