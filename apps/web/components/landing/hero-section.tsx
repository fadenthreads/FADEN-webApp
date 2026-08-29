"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { HeroFeatureBar } from "./hero-feature-bar";
import { HeroStats } from "./hero-stats";
import { fadeUp, fadeUpTransition, staggerContainer } from "@/lib/motion-presets";

interface HeroSectionProps {
  onExploreBoutiques?: () => void;
  onExploreClothing?: () => void;
  onExploreMaterials?: () => void;
}

type HeroOption =
  | { id: string; label: string; onClick?: () => void; href?: never; primary?: boolean }
  | { id: string; label: string; href: string; onClick?: never; primary?: boolean };

export function HeroSection({
  onExploreBoutiques,
  onExploreClothing,
  onExploreMaterials,
}: HeroSectionProps) {
  const t = useTranslations("Hero");
  const reducedMotion = useReducedMotion();

  const heroOptions: HeroOption[] = [
    { id: "boutiques", label: t("exploreBoutiques"), onClick: onExploreBoutiques, primary: true },
    { id: "clothing", label: t("exploreClothing"), onClick: onExploreClothing },
    { id: "materials", label: t("exploreMaterials"), onClick: onExploreMaterials },
    { id: "styling", label: t("exploreStyling"), href: "/alterations" },
    { id: "customize", label: t("customizeOutfit"), href: "/customize" },
    { id: "register-boutique", label: t("registerBoutique"), href: "/signup?next=/register-boutique&role=boutique_owner" },
    { id: "register-material", label: t("registerMaterialBusiness"), href: "/signup?next=/register-material-business" },
  ];

  const optionBoxClass =
    "inline-flex min-w-[9.25rem] max-w-[11rem] flex-col rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold tracking-wide shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:min-w-[10rem] sm:text-sm";

  return (
    <>
      <section
        aria-labelledby="hero-heading"
        className="faden-hero-studio relative overflow-hidden px-4 pb-8 pt-6 sm:pb-12 sm:pt-8 lg:px-12 lg:pb-14 lg:pt-12"
      >
        <motion.div
          className="relative z-10 mx-auto flex w-full max-w-container flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10"
          variants={staggerContainer}
          initial={reducedMotion ? false : "hidden"}
          animate="visible"
        >
          <div className="max-w-2xl">
            <motion.p
              variants={fadeUp}
              transition={fadeUpTransition}
              className="text-[11px] font-semibold tracking-[0.28em] text-gold sm:text-xs"
            >
              {t("eyebrow")}
            </motion.p>

            <motion.div variants={fadeUp} transition={fadeUpTransition} className="mt-3 sm:mt-4">
              <motion.h1
                id="hero-heading"
                className="font-display text-[1.75rem] font-semibold leading-[1.1] tracking-tight text-navy sm:text-4xl lg:text-[2.85rem]"
              >
                {t("headlinePrefix")}{" "}
                <span className="text-navy">{t("headlineTrust")}</span>
              </motion.h1>
              <p className="font-display mt-2.5 max-w-xl text-[15px] leading-relaxed text-navy/75 sm:mt-3 sm:text-lg">
                {t("tagline")}
              </p>
            </motion.div>

            <motion.div variants={fadeUp} transition={fadeUpTransition} className="mt-5 border-t border-navy/10 pt-4 sm:mt-6 sm:pt-5">
              <h2 className="text-[10px] font-semibold tracking-[0.32em] text-gold">{t("whyFaden")}</h2>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-foreground-muted sm:text-base">
                {t("subtitle")}
              </p>
            </motion.div>

            <motion.div
              variants={fadeUp}
              transition={fadeUpTransition}
              className="mt-6 flex flex-wrap gap-2 sm:mt-7"
            >
              {heroOptions.map((option) => {
                const className = `${optionBoxClass} ${
                  option.primary
                    ? "border-navy bg-navy text-white hover:bg-navy-light"
                    : "border-navy/15 bg-background-elevated text-navy hover:border-navy/30"
                }`;

                if (option.href) {
                  return (
                    <Link key={option.id} href={option.href} className={className}>
                      {option.label}
                    </Link>
                  );
                }

                return (
                  <button key={option.id} type="button" onClick={option.onClick} className={className}>
                    {option.label}
                  </button>
                );
              })}
            </motion.div>
          </div>

          <motion.div variants={fadeUp} transition={fadeUpTransition} className="w-full lg:max-w-sm lg:self-end">
            <HeroStats />
          </motion.div>
        </motion.div>
      </section>

      <HeroFeatureBar />
    </>
  );
}
