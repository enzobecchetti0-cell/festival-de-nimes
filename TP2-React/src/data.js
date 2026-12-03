// Données locales du festival (aucun appel réseau).
export const SCENES = {
  Atlas: { color: '#e4572e' },
  Écho: { color: '#7b4bc8' },
  Rivage: { color: '#0b7375' },
}

export const DAYS = [
  { id: 'samedi', label: 'Samedi' },
  { id: 'dimanche', label: 'Dimanche' },
]

// "groupe" regroupe visuellement les concerts d'une même plage horaire.
// simultane = true : les concerts du groupe se chevauchent (indiqué à la main, sans calcul).
export const GROUPS = {
  samedi: [
    { id: 's1', label: '15h – 16h30', simultane: true },
    { id: 's2', label: '17h – 18h30', simultane: true },
    { id: 's3', label: '19h – 21h', simultane: false },
  ],
  dimanche: [
    { id: 'd1', label: '15h – 16h30', simultane: true },
    { id: 'd2', label: '17h – 18h30', simultane: true },
    { id: 'd3', label: '19h – 21h', simultane: false },
  ],
}

export const CONCERTS = [
  { id: 'sa1', day: 'samedi', group: 's1', start: '15h00', end: '16h00', scene: 'Atlas', artist: 'Lune Rouge', style: 'Indie' },
  { id: 'sa2', day: 'samedi', group: 's1', start: '15h30', end: '16h30', scene: 'Écho', artist: 'Nébula', style: 'Électro' },
  { id: 'sa3', day: 'samedi', group: 's2', start: '17h00', end: '18h00', scene: 'Rivage', artist: 'Milo & June', style: 'Folk' },
  { id: 'sa4', day: 'samedi', group: 's2', start: '17h30', end: '18h30', scene: 'Atlas', artist: 'Les Orages', style: 'Rock' },
  { id: 'sa5', day: 'samedi', group: 's3', start: '19h00', end: '20h00', scene: 'Écho', artist: 'Kobalt', style: 'Techno' },
  { id: 'sa6', day: 'samedi', group: 's3', start: '20h00', end: '21h00', scene: 'Rivage', artist: 'Soleil Noir', style: 'Soul' },
  { id: 'di1', day: 'dimanche', group: 'd1', start: '15h00', end: '16h00', scene: 'Rivage', artist: 'Alba', style: 'Jazz' },
  { id: 'di2', day: 'dimanche', group: 'd1', start: '15h30', end: '16h30', scene: 'Atlas', artist: 'Velours', style: 'Pop' },
  { id: 'di3', day: 'dimanche', group: 'd2', start: '17h00', end: '18h00', scene: 'Écho', artist: 'Phase 7', style: 'House' },
  { id: 'di4', day: 'dimanche', group: 'd2', start: '17h30', end: '18h30', scene: 'Rivage', artist: 'Les Dunes', style: 'Folk' },
  { id: 'di5', day: 'dimanche', group: 'd3', start: '19h00', end: '20h00', scene: 'Atlas', artist: 'Nuit Blanche', style: 'Rock' },
  { id: 'di6', day: 'dimanche', group: 'd3', start: '20h00', end: '21h00', scene: 'Écho', artist: 'Mirage', style: 'Électro' },
]
