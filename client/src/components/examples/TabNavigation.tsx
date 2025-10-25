import { useState } from "react";
import TabNavigation from "../TabNavigation";

export default function TabNavigationExample() {
  const [activeTab, setActiveTab] = useState("habits");

  return (
    <div className="max-w-md mx-auto">
      <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />
      <div className="p-4">
        <p>Active tab: {activeTab}</p>
      </div>
    </div>
  );
}
