import { Tabs } from "expo-router";
import { TabBar2 } from "@/components/TabBar2";

export default function Layout() {
  return (
    <Tabs
      tabBar={props=> <TabBar2 {...props} />}
    >
      <Tabs.Screen
        name="(documents)"
        options={{
          title: "Home",
          href: null
        }}
      />
      <Tabs.Screen
        name="general-data"
        options={{
          title: "Me"
        }}
      />
    </Tabs>
  );
}
