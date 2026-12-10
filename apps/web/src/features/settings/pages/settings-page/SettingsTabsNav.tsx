import React from "react";
import { TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sliders, CreditCard, Building2, MessageCircle, Bell } from "lucide-react";

export const SettingsTabsNav: React.FC = () => {
  return (
    <TabsList className="flex items-center justify-start overflow-x-auto no-scrollbar h-auto gap-1 sm:grid sm:grid-cols-5 w-full bg-slate-100/80 dark:bg-slate-800/60 p-1 rounded-lg border">
      <TabsTrigger value="general" className="shrink-0 flex items-center gap-1.5 text-xs font-semibold py-2">
        <Sliders className="w-3.5 h-3.5" />
        General
      </TabsTrigger>
      <TabsTrigger value="billing" className="shrink-0 flex items-center gap-1.5 text-xs font-semibold py-2">
        <CreditCard className="w-3.5 h-3.5" />
        Subscription
      </TabsTrigger>
      <TabsTrigger value="store" className="shrink-0 flex items-center gap-1.5 text-xs font-semibold py-2">
        <Building2 className="w-3.5 h-3.5" />
        Store
      </TabsTrigger>
      <TabsTrigger value="whatsapp" className="shrink-0 flex items-center gap-1.5 text-xs font-semibold py-2">
        <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
        WhatsApp
      </TabsTrigger>
      <TabsTrigger value="notifications" className="shrink-0 flex items-center gap-1.5 text-xs font-semibold py-2">
        <Bell className="w-3.5 h-3.5" />
        Notifications
      </TabsTrigger>
    </TabsList>
  );
};
