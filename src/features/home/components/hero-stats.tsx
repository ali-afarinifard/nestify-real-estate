"use client";

import React, { memo } from "react";
import { Box, Paper, Typography, Grid, useTheme, alpha } from "@mui/material";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { toPersianNumber } from "@/lib/utils";
import { HERO_STATS } from "../constants/home.constants";

const EASE = [0.25, 0.46, 0.45, 0.94] as const;

function AnimatedNumber({
  value,
  isRTL,
}: {
  value: string | number;
  isRTL: boolean;
}) {
  const [display, setDisplay] = React.useState<string>(String(value));
  const ref = React.useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const shouldReduceMotion = useReducedMotion();

  React.useEffect(() => {
    if (!isInView) return;
    const str = String(value);

    if (shouldReduceMotion) {
      setDisplay(str);
      return;
    }

    const match = str.match(/[\d,]+/);
    if (!match || match.index === undefined) {
      setDisplay(str);
      return;
    }

    const numeric = parseInt(match[0].replace(/,/g, ""), 10);
    const prefix = str.slice(0, match.index);
    const suffix = str.slice(match.index + match[0].length);
    const duration = 1300;
    const startTime = performance.now();

    let frame: number;
    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(numeric * eased);
      setDisplay(`${prefix}${current.toLocaleString("en-US")}${suffix}`);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isInView, value, shouldReduceMotion]);

  return <span ref={ref}>{isRTL ? toPersianNumber(display) : display}</span>;
}

export const HeroStats = memo(function HeroStats() {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const { t, i18n } = useTranslation();
  const shouldReduceMotion = useReducedMotion();

  const isRTL = i18n.dir() === "rtl";

  return (
    <Paper
      component={motion.div}
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: EASE }}
      elevation={0}
      sx={{
        p: 3,
        borderRadius: 4,
        bgcolor: alpha(isDark ? "#1E293B" : "#fff", isDark ? 0.85 : 0.9),
        backdropFilter: "blur(16px)",
        border: `1px solid ${alpha("#fff", 0.15)}`,
      }}
    >
      <Typography variant="h6" fontWeight={700}>
        {t("home.stats.marketOverview")}
      </Typography>

      {/* Signature: canal-ripple divider */}
      <Box sx={{ position: "relative", height: 10, my: 1, overflow: "hidden" }}>
        <motion.svg
          width="100%"
          height="10"
          viewBox="0 0 200 10"
          preserveAspectRatio="none"
          style={{ position: "absolute", inset: 0 }}
        >
          <motion.path
            d="M0,5 Q10,1 20,5 T40,5 T60,5 T80,5 T100,5 T120,5 T140,5 T160,5 T180,5 T200,5"
            stroke={theme.palette.primary.main}
            strokeWidth={2}
            fill="none"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 0.55 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: "easeOut", delay: 0.25 }}
          />
        </motion.svg>
      </Box>

      <Grid
        container
        spacing={2}
        component="ul"
        aria-label="Market statistics"
        sx={{ listStyle: "none", p: 0, m: 0, mt: 0.5 }}
      >
        {HERO_STATS.map((stat, index) => {
          const label = t(stat.labelKey, stat.fallback);
          return (
            <Grid item xs={4} key={stat.labelKey} component="li">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08, ease: EASE }}
                whileHover={shouldReduceMotion ? {} : { y: -4 }}
              >
                <Box sx={{ textAlign: "center" }}>
                  <Box
                    sx={{ color: "primary.main", mb: 0.5 }}
                    aria-hidden="true"
                  >
                    {stat.icon}
                  </Box>
                  <Typography
                    variant="h4"
                    fontWeight={800}
                    color="primary.main"
                    aria-label={`${stat.value} ${label}`}
                  >
                    <AnimatedNumber value={stat.value} isRTL={isRTL} />
                  </Typography>
                  <Typography
                    variant="caption"
                    color="text.primary"
                    sx={{ lineHeight: 1.3, fontSize: "13px", fontWeight: 500 }}
                  >
                    {label}
                  </Typography>
                </Box>
              </motion.div>
            </Grid>
          );
        })}
      </Grid>

      <Box
        component={motion.div}
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3, ease: EASE }}
        sx={{
          mt: 2.5,
          p: 2,
          borderRadius: 2,
          bgcolor: alpha(theme.palette.primary.main, 0.08),
          border: `1px solid ${alpha(theme.palette.primary.main, 0.15)}`,
          position: "relative",
          overflow: "hidden",
        }}
      >
        {!shouldReduceMotion && (
          <motion.div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: 8,
              boxShadow: `0 0 0 1px ${alpha(theme.palette.primary.main, 0.2)}`,
              pointerEvents: "none",
            }}
            animate={{ opacity: [0.4, 0.9, 0.4] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
          />
        )}
        <Typography
          variant="caption"
          color="text.secondary"
          display="block"
          fontWeight={500}
          gutterBottom
        >
          {t("home.stats.avgPriceLabel")}
        </Typography>
        <Typography variant="h4" fontWeight={800} color="primary.main">
          {isRTL ? toPersianNumber("127,045,00 میلیارد") : "127,045,00 billion"}
        </Typography>
        <Typography variant="caption" color="success.main" fontWeight={600}>
          {t("home.stats.fromLastQuarter")}
        </Typography>
      </Box>
    </Paper>
  );
});
