import renderInfo from "@/src/functions/render-info";
import React from "react";
import { ActivityIndicator } from "react-native";

export default function Index() {
  return (
    <React.Suspense fallback={<ActivityIndicator />}>
      {renderInfo({ name: "World" })}
    </React.Suspense>
  );
}
