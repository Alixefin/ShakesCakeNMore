'use client';
import { useState, useEffect } from 'react';
import { useQuery } from 'convex/react';
import { api } from '../../../convex/_generated/api';

export default function AnnouncementBanner() {
  const settings = useQuery(api.settings.get);
  const [dismissed, setDismissed] = useState(false);

  if (!settings?.announcementEnabled || !settings?.announcementText || dismissed) {
    return null;
  }

  return (
    <div className="announcement-banner" role="alert">
      <span>{settings.announcementText}</span>
      <button
        className="close-btn"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss announcement"
      >
        ✕
      </button>
    </div>
  );
}
