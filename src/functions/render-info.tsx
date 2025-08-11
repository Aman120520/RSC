"use server";

import { Text } from "react-native";

export default async function renderInfo({ name }: { name: string }) {
  // Securely fetch data from an API, and read environment variables...

  // API Call happens here
  const name_async: string = await new Promise((resolve) => {
    setTimeout(() => resolve(name), 1000);
  });

  return <Text>Hello, {name_async}!</Text>;
}
