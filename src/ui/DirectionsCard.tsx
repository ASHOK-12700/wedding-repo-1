import React from 'react';
import { WEDDING_CONFIG } from '../config/weddingConfig';

export const DirectionsCard: React.FC = () => {
  const { name, cityRegion, address, lat, lng, googleMapsUrl } = WEDDING_CONFIG.venue;
  const hasCoords = lat !== null && lng !== null;

  const displayName = name || 'Venue';
  const displayCity = cityRegion || '';
  const displayAddress = address || '';

  const resolvedGoogleUrl =
    googleMapsUrl ||
    (hasCoords
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${lat},${lng}`)}`
      : address
        ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`
        : null);

  const resolvedAppleUrl = hasCoords
    ? `https://maps.apple.com/?daddr=${encodeURIComponent(`${lat},${lng}`)}&q=${encodeURIComponent(displayName)}`
    : null;

  return (
    <div className="directions-plaque">
      <span className="gold-kicker">Arrival &amp; Directions</span>
      <h3 className="directions-plaque-heading">Venue &amp; Directions</h3>
      <p className="directions-plaque-venue">{displayName}</p>
      {displayCity && <p className="directions-plaque-sub">{displayCity}</p>}
      {displayAddress && displayAddress !== `${displayName}, ${displayCity}` && (
        <p className="directions-plaque-address">{displayAddress}</p>
      )}

      {hasCoords && (
        <p className="directions-plaque-coords">
          GPS: {lat}, {lng}
        </p>
      )}

      {resolvedGoogleUrl && (
        <div className="directions-actions">
          <a
            href={resolvedGoogleUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-champagne"
          >
            Open Google Maps ↗
          </a>
          {resolvedAppleUrl && (
            <a
              href={resolvedAppleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-emerald-outline"
            >
              Apple Maps ↗
            </a>
          )}
        </div>
      )}
    </div>
  );
};
