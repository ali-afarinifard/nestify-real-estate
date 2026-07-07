"use client";

import React from "react";
import { Chip, Stack } from "@mui/material";
import { useAppDispatch, useAppSelector, selectFilters } from "@/store";
import { filtersActions } from "@/store/slices";
import { countActiveFilters } from "@/lib/utils";
import { useTranslation } from "react-i18next";

export function ListingsFilterChips() {
  const dispatch = useAppDispatch();
  const filters = useAppSelector(selectFilters);
  const {t} = useTranslation();
  const activeFilterCount = countActiveFilters(filters);

  if (activeFilterCount === 0) return null;

  return (
    <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ mb: 3, gap: 1 }}>
      <Chip
        label={t("filters.clearAll")}
        size="small"
        color="error"
        variant="outlined"
        onClick={() => dispatch(filtersActions.resetFilters())}
      />
    </Stack>
  );
}