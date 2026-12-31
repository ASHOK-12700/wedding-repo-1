import React, { useEffect, useState } from 'react';
import { WEDDING_CONFIG } from '../config/weddingConfig';

interface CountdownParts {
  status: 'unconfigured' | 'counting' | 'reached';
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  formattedTarget: string;
}

function computeCountdown(): CountdownParts {
  const iso = WEDDING_CONFIG.ceremony.targetDateTimeISO;
  const tz = WEDDING_CONFIG.ceremony.targetTimezone || 'Asia/Kolkata';

  if (!iso) {
    const dateLabel = WEDDING_CONFIG.ceremony.dateDisplay || 'Auspicious Muhurtham Date';
    const timeLabel = WEDDING_CONFIG.ceremony.timeDisplay || 'Timing to be shared shortly';
    return {
      status: 'unconfigured',
      days: '—',
      hours: '—',
      minutes: '—',
      seconds: '—',
      formattedTarget: `${dateLabel} · ${timeLabel} (${WEDDING_CONFIG.ceremony.timezoneLabel})`,
    };
  }

  const targetMs = Date.parse(iso);
  if (Number.isNaN(targetMs)) {
    return {
      status: 'unconfigured',
      days: '—',
      hours: '—',
      minutes: '—',
      seconds: '—',
      formattedTarget: WEDDING_CONFIG.ceremony.dateDisplay || 'Ceremony date forthcoming',
    };
  }

  let formattedTarget = '';
  try {
    formattedTarget = new Intl.DateTimeFormat('en-IN', {
      timeZone: tz,
      dateStyle: 'long',
      timeStyle: 'short',
    }).format(new Date(targetMs));
  } catch {
    formattedTarget = WEDDING_CONFIG.ceremony.dateDisplay || '';
  }

  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return {
      status: 'reached',
      days: '00',
      hours: '00',
      minutes: '00',
      seconds: '00',
      formattedTarget,
    };
  }

  const totalSec = Math.floor(diff / 1000);
  return {
    status: 'counting',
    days: String(Math.floor(totalSec / 86400)).padStart(2, '0'),
    hours: String(Math.floor((totalSec % 86400) / 3600)).padStart(2, '0'),
    minutes: String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0'),
    seconds: String(totalSec % 60).padStart(2, '0'),
    formattedTarget,
  };
}

export const CountdownTimer: React.FC = () => {
  const [parts, setParts] = useState<CountdownParts>(() => computeCountdown());

  useEffect(() => {
    if (!WEDDING_CONFIG.ceremony.targetDateTimeISO) return;
    const id = window.setInterval(() => {
      setParts(computeCountdown());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  if (parts.status === 'reached') {
    return (
      <div className="countdown-box" aria-live="polite">
        <p className="countdown-reached">{WEDDING_CONFIG.ceremony.postCeremonyLabel}</p>
        {parts.formattedTarget && <p className="countdown-meta">{parts.formattedTarget}</p>}
      </div>
    );
  }

  return (
    <div className="countdown-box" aria-label="Wedding Muhurtham Countdown">
      <div className="countdown-grid" role="timer">
        {[
          { val: parts.days, label: 'Days' },
          { val: parts.hours, label: 'Hours' },
          { val: parts.minutes, label: 'Mins' },
          { val: parts.seconds, label: 'Secs' },
        ].map((cell) => (
          <div className="countdown-cell" key={cell.label}>
            <span className="countdown-num">{cell.val}</span>
            <span className="countdown-unit">{cell.label}</span>
          </div>
        ))}
      </div>
      <p className="countdown-meta">{parts.formattedTarget}</p>
    </div>
  );
};
