import React from "react";
import { StyleSheet, ScrollView, View, Text } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

// loosened typing to avoid coupling to RootLayout types
type Props = NativeStackScreenProps<any, "PostDetail">;

export default function PostDetailScreen({ route }: Props) {
  const { title, content } = (route.params as any) || {};

  return (
    <View style={styles.container}>
      <Text>Détails Posts</Text>
      <Text>Item ID: {JSON.stringify(title)}</Text>
      <Text>Item Content : {JSON.stringify(content)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  title: {
    marginBottom: 12,
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
  },
});
