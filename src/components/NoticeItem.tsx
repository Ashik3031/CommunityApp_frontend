import React from "react";
import AppCard from "./Card";
import AppText from "./AppText";
import colors from "../theme/colors";

interface Props {
  title: string;
  description: string;
}

export default function NoticeItem({ title, description }: Props) {
  return (
    <AppCard>
      <AppText weight="bold">{title}</AppText>
      <AppText size={14} color={colors.gray}>{description}</AppText>
    </AppCard>
  );
}
