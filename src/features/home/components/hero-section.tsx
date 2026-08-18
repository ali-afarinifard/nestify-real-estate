"use client";

import React, { memo } from "react";
import {
  Box,
  Container,
  Typography,
  Chip,
  Stack,
  IconButton,
  useTheme,
  alpha,
} from "@mui/material";
import {
  SearchRounded,
  MapRounded,
  KeyboardArrowDownRounded,
} from "@mui/icons-material";
import NextLink from "next/link";
import NextImage from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { HeroStats } from "./hero-stats";
import { QUICK_FILTERS } from "../constants/home.constants";

const EASE = [0.25, 0.46, 0.45, 0.94] as const;

const headlineContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
};

const wordVariant = {
  hidden: { opacity: 0, y: 26, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease: EASE },
  },
};

const dockVariant = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, delay: 0.55, ease: EASE },
  },
};

const dockChipContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.85 } },
};

const dockChipItem = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: EASE } },
};

export const HeroSection = memo(function HeroSection() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const { t, i18n } = useTranslation();
  const isRTL = i18n.dir() === "rtl";
  const shouldReduceMotion = useReducedMotion();

  const titleWords = t("home.hero.title").split(" ").filter(Boolean);

  return (
    <Box
      component="section"
      aria-label={t("home.hero.title")}
      sx={{
        position: "relative",
        minHeight: { xs: "auto", md: "94vh" },
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        pb: { xs: 8, md: 0 },
      }}
    >
      {/* Background image with slow Ken Burns zoom */}
      <Box sx={{ position: "absolute", inset: 0, zIndex: 0 }}>
        <motion.div
          style={{ position: "absolute", inset: 0 }}
          animate={shouldReduceMotion ? {} : { scale: [1, 1.09, 1] }}
          transition={
            shouldReduceMotion
              ? {}
              : { duration: 26, repeat: Infinity, ease: "easeInOut" }
          }
        >
          <NextImage
            src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1800&h=1000&fit=crop"
            alt="Amsterdam canal houses"
            fill
            priority
            sizes="100vw"
            style={{ objectFit: "cover" }}
          />
        </motion.div>
        <Box
          aria-hidden="true"
          sx={{
            position: "absolute",
            inset: 0,
            background: isDark
              ? "linear-gradient(135deg, rgba(1,17,46,0.95) 0%, rgba(7,55,122,0.7) 60%, rgba(0,0,0,0.4) 100%)"
              : "linear-gradient(135deg, rgba(1,17,46,0.88) 0%, rgba(7,55,122,0.6) 60%, rgba(0,0,0,0.2) 100%)",
          }}
        />
      </Box>

      {/* Ambient floating orbs */}
      {!shouldReduceMotion && (
        <>
          <motion.div
            aria-hidden="true"
            style={{
              position: "absolute",
              top: "8%",
              insetInlineStart: "-6%",
              width: 340,
              height: 340,
              borderRadius: "50%",
              background: `radial-gradient(circle, ${alpha(
                theme.palette.secondary.main,
                0.35,
              )}, transparent 70%)`,
              filter: "blur(60px)",
              pointerEvents: "none",
              zIndex: 0,
            }}
            animate={{ x: [0, 30, 0], y: [0, 22, 0] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            aria-hidden="true"
            style={{
              position: "absolute",
              bottom: "6%",
              insetInlineEnd: "10%",
              width: 260,
              height: 260,
              borderRadius: "50%",
              background: `radial-gradient(circle, ${alpha(
                "#FCD34D",
                0.25,
              )}, transparent 70%)`,
              filter: "blur(50px)",
              pointerEvents: "none",
              zIndex: 0,
            }}
            animate={{ x: [0, -20, 0], y: [0, -26, 0] }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1.5,
            }}
          />
        </>
      )}

      <Container
        maxWidth="xl"
        sx={{
          position: "relative",
          zIndex: 1,
          py: { xs: 8, md: 14 },
        }}
      >
        {/* relative wrapper: anchors the floating stats card */}
        <Box sx={{ position: "relative" }}>
          {/* eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <Chip
              label={t("home.hero.realEstatePlatformTitle")}
              sx={{
                bgcolor: alpha("#fff", 0.15),
                color: "#fff",
                backdropFilter: "blur(8px)",
                fontWeight: 600,
                mb: 3,
                border: `1px solid ${alpha("#fff", 0.2)}`,
              }}
            />
          </motion.div>

          {/* headline — freed from the two-column grid, own generous width */}
          <Typography
            component="h1"
            variant="h1"
            sx={{
              color: "#fff",
              fontSize: {
                xs: "2.4rem",
                sm: "3.2rem",
                md: "4.2rem",
                lg: "5rem",
              },
              fontWeight: 900,
              lineHeight: 1.03,
              letterSpacing: "-0.04em",
              mb: 3,
              maxWidth: { xs: "100%", md: "62%", lg: "58%" },
              textShadow: "0 2px 24px rgba(0,0,0,0.25)",
            }}
          >
            <motion.span
              variants={headlineContainer}
              initial="hidden"
              animate="visible"
              style={{ display: "inline" }}
            >
              {titleWords.map((word, i) => (
                <motion.span
                  key={i}
                  variants={wordVariant}
                  style={{ display: "inline-block", whiteSpace: "pre" }}
                >
                  {word + " "}
                </motion.span>
              ))}
            </motion.span>
            <Box
              component={motion.span}
              variants={wordVariant}
              initial="hidden"
              animate="visible"
              sx={{
                display: "block",
                background: `linear-gradient(90deg, ${theme.palette.secondary.main}, #FCD34D, ${theme.palette.secondary.main})`,
                backgroundSize: "200% auto",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                animation: shouldReduceMotion
                  ? "none"
                  : "heroShimmer 4.5s linear infinite",
                "@keyframes heroShimmer": {
                  "0%": { backgroundPosition: "0% center" },
                  "100%": { backgroundPosition: "200% center" },
                },
              }}
            >
              {t("home.hero.highlight")}
            </Box>
          </Typography>

          {/* subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35, ease: EASE }}
          >
            <Typography
              component="p"
              variant="h6"
              sx={{
                color: alpha("#fff", 0.8),
                fontWeight: 400,
                mb: 5,
                maxWidth: { xs: "100%", md: "50%" },
              }}
            >
              {t("home.hero.subtitle")}
            </Typography>
          </motion.div>

          {/* floating glass command-dock: search entry + quick filters + map */}
          <Box sx={{ maxWidth: { xs: "100%", md: 640 } }}>
            <Box
              component={motion.div}
              variants={dockVariant}
              initial="hidden"
              animate="visible"
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.25,
                p: 1,
                pl: 2.5,
                pr: 1,
                borderRadius: 999,
                bgcolor: alpha("#fff", 0.14),
                backdropFilter: "blur(20px)",
                border: `1px solid ${alpha("#fff", 0.22)}`,
                boxShadow: "0 20px 60px rgba(0,0,0,0.28)",
                flexWrap: { xs: "wrap", sm: "nowrap" },
              }}
            >
              <SearchRounded sx={{ color: alpha("#fff", 0.75) }} />

              <Box
                component={NextLink}
                href="/listings"
                sx={{
                  color: "#fff",
                  fontWeight: 600,
                  fontSize: "0.95rem",
                  textDecoration: "none",
                  whiteSpace: "nowrap",
                  order: { xs: 1, sm: 0 },
                  "&:hover": { opacity: 0.85 },
                }}
              >
                {t("home.hero.browseButton")}
              </Box>

              <Box
                sx={{
                  width: "1px",
                  alignSelf: "stretch",
                  bgcolor: alpha("#fff", 0.2),
                  display: { xs: "none", sm: "block" },
                }}
              />

              <Stack
                component={motion.div}
                variants={dockChipContainer}
                initial="hidden"
                animate="visible"
                direction="row"
                flexWrap="wrap"
                sx={{ gap: 0.75, flexGrow: 1, order: { xs: 2, sm: 1 } }}
                role="list"
                aria-label="Quick property filters"
              >
                {QUICK_FILTERS.map((f) => (
                  <motion.div
                    key={f.labelKey}
                    variants={dockChipItem}
                    whileHover={
                      shouldReduceMotion ? {} : { y: -2, scale: 1.05 }
                    }
                    whileTap={{ scale: 0.95 }}
                  >
                    <Chip
                      label={t(f.labelKey)}
                      icon={f.icon}
                      component={NextLink}
                      href={`/listings?${
                        f.type
                          ? `type=${f.type}`
                          : `listingType=${f.listingType}`
                      }`}
                      clickable
                      size="small"
                      role="listitem"
                      sx={{
                        bgcolor: alpha("#fff", 0.14),
                        color: "#fff",
                        fontWeight: 600,
                        border: `1px solid ${alpha("#fff", 0.18)}`,
                        transition: "background-color 0.25s ease",
                        "&:hover": { bgcolor: alpha("#fff", 0.26) },
                        "& .MuiChip-icon": {
                          color: "#fff",
                          position: "relative",
                          right: isRTL ? "10px" : undefined,
                        },
                        "& .MuiChip-label": {
                          position: "relative",
                          top: !isRTL ? "1px" : undefined,
                        },
                      }}
                    />
                  </motion.div>
                ))}
              </Stack>

              <motion.div
                whileHover={shouldReduceMotion ? {} : { scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                style={{ order: 3 }}
              >
                <IconButton
                  component={NextLink}
                  href="/map"
                  aria-label={t("home.hero.mapButton")}
                  sx={{
                    bgcolor: "secondary.main",
                    color: "#fff",
                    "&:hover": { bgcolor: "secondary.dark" },
                  }}
                >
                  <MapRounded fontSize="small" />
                </IconButton>
              </motion.div>
            </Box>
          </Box>

          <Box sx={{ display: { xs: "block", md: "none" }, mt: 5 }}>
            <HeroStats />
          </Box>

          <Box
            sx={{
              display: { xs: "none", md: "block" },
              position: "absolute",
              insetInlineEnd: 0,
              top: 0,
              width: { md: 280, lg: 340 },
              zIndex: 2,
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 30, rotate: -2 }}
              animate={{ opacity: 1, y: 0, rotate: -2 }}
              transition={{ duration: 0.7, delay: 0.5, ease: EASE }}
              whileHover={
                shouldReduceMotion
                  ? {}
                  : { rotate: 0, scale: 1.02, transition: { duration: 0.3 } }
              }
              style={{ transformOrigin: "top center" }}
            >
              <HeroStats />
            </motion.div>
          </Box>
        </Box>
      </Container>

      {/* Scroll cue */}
      <motion.div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: 28,
          insetInlineStart: "50%",
          transform: "translateX(-50%)",
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 4,
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.85 }}
        transition={{ duration: 0.8, delay: 1.3 }}
      >
        <Typography
          variant="caption"
          sx={{
            color: alpha("#fff", 0.7),
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            fontSize: "11px",
            display: { xs: "none", md: "block" },
          }}
        >
          {t("home.hero.scrollHint", "Scroll")}
        </Typography>
        <motion.div
          animate={shouldReduceMotion ? {} : { y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <KeyboardArrowDownRounded
            sx={{
              color: alpha("#fff", 0.7),
              display: { xs: "none", md: "block" },
            }}
          />
        </motion.div>
      </motion.div>
    </Box>
  );
});
