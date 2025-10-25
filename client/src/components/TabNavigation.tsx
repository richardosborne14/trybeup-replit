import { Dumbbell, Users, MessageCircle } from "lucide-react";

interface Tab {
  id: string;
  label: string;
  icon: React.ReactNode;
}

interface TabNavigationProps {
  activeTab: string;
  onTabChange: (tabId: string) => void;
}

const tabs: Tab[] = [
  { id: "habits", label: "My Habits", icon: <Dumbbell className="w-5 h-5" /> },
  { id: "trybe", label: "My Trybe", icon: <Users className="w-5 h-5" /> },
  { id: "coach", label: "My Coach", icon: <MessageCircle className="w-5 h-5" /> },
];

export default function TabNavigation({ activeTab, onTabChange }: TabNavigationProps) {
  return (
    <div className="bg-gradient-to-r from-[hsl(var(--gradient-start))] to-[hsl(var(--gradient-end))] px-4 py-3">
      <div className="flex justify-around items-center gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-all ${
              activeTab === tab.id
                ? "bg-white/20 text-white"
                : "text-white/70 hover:text-white"
            }`}
            data-testid={`tab-${tab.id}`}
          >
            {tab.icon}
            <span className="text-xs font-medium">{tab.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
