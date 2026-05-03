'use client'

import { useEffect, useRef, useState } from 'react'
import { UNILAG_LOCATIONS, TYPE_CONFIG, MAP_CENTER, MAP_ZOOM, Location, LocationType } from '../data/locations'

interface MapProps {
  activeFilter: LocationType | 'all'
}

export default function UnilagMap({ activeFilter }: MapProps) {
  const mapRef = useRef<any>(null)
  const mapInstanceRef = useRef<any>(null)
  const markersRef = useRef<any[]>([])
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null)
  const [mapLoaded, setMapLoaded] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return

    const initMap = async () => {
      const L = (await import('leaflet')).default

      // Fix default icon issue
      delete (L.Icon.Default.prototype as any)._getIconUrl
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
        iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      })

      if (!mapInstanceRef.current && mapRef.current) {
        const map = L.map(mapRef.current, {
          center: MAP_CENTER,
          zoom: MAP_ZOOM,
          zoomControl: true,
          attributionControl: true,
        })

        // Dark-themed OpenStreetMap tile
        L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
          attribution: '© <a href="https://www.openstreetmap.org/copyright">OSM</a> © <a href="https://carto.com/attributions">CARTO</a>',
          subdomains: 'abcd',
          maxZoom: 20
        }).addTo(map)

        mapInstanceRef.current = map
        setMapLoaded(true)
      }
    }

    initMap()

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
        mapInstanceRef.current = null
      }
    }
  }, [])

  useEffect(() => {
    if (!mapLoaded || !mapInstanceRef.current) return

    const addMarkers = async () => {
      const L = (await import('leaflet')).default
      const map = mapInstanceRef.current

      // Clear existing markers
      markersRef.current.forEach(m => m.remove())
      markersRef.current = []

      const filteredLocations = activeFilter === 'all'
        ? UNILAG_LOCATIONS
        : UNILAG_LOCATIONS.filter(loc => loc.type === activeFilter)

      filteredLocations.forEach(location => {
        const config = TYPE_CONFIG[location.type]

        // Custom SVG marker
        const markerHtml = `
          <div style="
            width: 36px; height: 36px;
            background: ${config.bgColor};
            border: 2px solid ${config.color};
            border-radius: 50%;
            display: flex; align-items: center; justify-content: center;
            font-size: 16px;
            box-shadow: 0 0 12px ${config.color}60;
            cursor: pointer;
            transition: all 0.2s;
          ">
            ${config.emoji}
          </div>
        `

        const customIcon = L.divIcon({
          html: markerHtml,
          className: '',
          iconSize: [36, 36],
          iconAnchor: [18, 36],
          popupAnchor: [0, -36],
        })

        const popupContent = `
          <div style="min-width: 220px; font-family: 'DM Sans', sans-serif;">
            <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
              <span style="font-size: 20px;">${config.emoji}</span>
              <strong style="color: #00FF88; font-size: 14px;">${location.name}</strong>
            </div>
            <p style="color: #E8F5EE; font-size: 12px; margin: 6px 0; line-height: 1.5;">${location.description}</p>
            ${location.priceRange ? `<div style="background: rgba(255,215,0,0.1); border: 1px solid rgba(255,215,0,0.3); border-radius: 8px; padding: 4px 8px; margin: 6px 0; color: #FFD700; font-size: 12px; font-weight: 600;">💰 ${location.priceRange}</div>` : ''}
            ${location.hours ? `<div style="color: #6B8F7A; font-size: 11px; margin: 4px 0;">🕐 ${location.hours}</div>` : ''}
            ${location.tips ? `<div style="background: rgba(0,166,81,0.1); border-left: 3px solid #00A651; padding: 6px 8px; margin: 6px 0; color: #E8F5EE; font-size: 11px; border-radius: 0 6px 6px 0;">💡 ${location.tips}</div>` : ''}
            ${location.tags ? `<div style="display: flex; flex-wrap: wrap; gap: 4px; margin-top: 8px;">${location.tags.map(t => `<span style="background: rgba(0,166,81,0.15); border: 1px solid rgba(0,166,81,0.3); color: #00A651; font-size: 10px; padding: 2px 6px; border-radius: 4px;">${t}</span>`).join('')}</div>` : ''}
          </div>
        `

        const marker = L.marker([location.lat, location.lng], { icon: customIcon })
          .addTo(map)
          .bindPopup(popupContent, {
            maxWidth: 280,
            closeButton: true,
          })

        marker.on('click', () => {
          setSelectedLocation(location)
        })

        markersRef.current.push(marker)
      })
    }

    addMarkers()
  }, [mapLoaded, activeFilter])

  return (
    <div className="relative w-full">
      <div ref={mapRef} className="map-container" style={{ height: '380px' }} />
      {!mapLoaded && (
        <div className="absolute inset-0 flex items-center justify-center" style={{ background: '#0A1A10', borderRadius: '12px' }}>
          <div className="text-center">
            <div className="w-8 h-8 border-2 border-green-500 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
            <p className="text-sm" style={{ color: '#6B8F7A' }}>Loading UNILAG map...</p>
          </div>
        </div>
      )}
      <div className="absolute bottom-2 left-2 z-10 flex gap-1 flex-wrap" style={{ maxWidth: '90%' }}>
        {Object.entries(TYPE_CONFIG).map(([type, config]) => (
          <div
            key={type}
            className="text-xs px-2 py-1 rounded-full flex items-center gap-1"
            style={{
              background: config.bgColor,
              border: `1px solid ${config.borderColor}`,
              color: config.color,
              backdropFilter: 'blur(8px)',
            }}
          >
            <span>{config.emoji}</span>
            <span className="hide-mobile">{config.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
