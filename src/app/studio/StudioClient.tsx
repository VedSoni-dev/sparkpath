"use client";

import dynamic from "next/dynamic";

// The studio reads browser storage and runs games in iframes, so it renders on the client only.
const Studio = dynamic(() => import("@/components/studio/Studio"), { ssr: false, loading: () => <div className="studio-loading">Loading Game Studio…</div> });

export default function StudioClient() {
  return <Studio />;
}
