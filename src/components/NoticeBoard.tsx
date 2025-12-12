import React from "react";
import { FlatList } from "react-native";
import { notices } from "../screens/Home/data/notices";
import NoticeItem from "./NoticeItem";

export default function NoticeBoard() {
  return (
    <FlatList
      data={notices}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <NoticeItem title={item.title} description={item.description} />
      )}
      scrollEnabled={false}
    />
  );
}
