import React from "react";
//import { View, StyleSheet } from "react-native";
import AppText from "../components/AppText";
import AppCard from "../components/Card";
//import spacing from "../theme/spacing";
import colors from "../theme/colors";

interface Props {
  title: string;
  date: string;
  location: string;
}

export default function EventCard({ title, date, location }: Props) {
  return (
    <AppCard>
      <AppText weight="bold" size={16}>{title}</AppText>
      <AppText size={14} color={colors.gray}>{date}</AppText>
      <AppText size={14}>{location}</AppText>
    </AppCard>
  );
}
