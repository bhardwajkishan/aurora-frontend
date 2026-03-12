import { useState } from "react";

import Topbar from "../components/layout/Topbar";
import StatsCards from "../components/dashboard/StatsCards";
import AnalyticsSection from "../components/dashboard/AnalyticsSection";
import TeamSection from "../components/dashboard/TeamSection";
import TimerWidget from "../components/dashboard/TimerWidget";

import InboxPreview from "../components/common/InboxPreview";
import MobileSidebar from "../components/layout/MobileSidebar";

export default function Dashboard() {

  const [openInbox, setOpenInbox] = useState(false);
  const [openSidebar, setOpenSidebar] = useState(false);

  return (
    <div className="min-h-screen p-4">

      {/* Dashboard Container */}
      <div className="
        flex
        h-[95vh]
        bg-white
        dark:bg-white-500
        rounded-2xl
        shadow-xl
        p-6
        transition-colors
        duration-300
      ">

        <div className="flex-1 flex flex-col overflow-y-auto">

          {/* Topbar */}
          <Topbar
            openInbox={() => setOpenInbox(true)}
            openSidebar={() => setOpenSidebar(true)}
          />

          {/* Stats */}
          <StatsCards />

          {/* Analytics */}
          <AnalyticsSection />

          {/* Team + Timer */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <TeamSection />
            <TimerWidget />
          </div>

        </div>

      </div>

      {/* Floating Panels */}
      <InboxPreview
        open={openInbox}
        onClose={() => setOpenInbox(false)}
      />

      <MobileSidebar
        open={openSidebar}
        onClose={() => setOpenSidebar(false)}
      />

    </div>
  );
}