// Unique SVG map data for each trek — waypoints, lakes, and route path
// Based on actual geographical layouts of each trek

export interface MapWaypoint {
  x: number;
  y: number;
  label: string;
  isStart?: boolean;
  isEnd?: boolean;
}

export interface MapLake {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  label?: string;
}

export interface TrekMapData {
  waypoints: MapWaypoint[];
  lakes: MapLake[];
  routePath: string;
}

// Each trek has a completely unique route shape and waypoint layout

export const TREK_MAPS: Record<string, TrekMapData> = {
  // KGL: Sonamarg (SE) → Nichnai → Vishansar → Gadsar Pass → Satsar → Gangabal → Naranag (SW)
  // Long traverse across the range, roughly east-to-west
  kgl: {
    waypoints: [
      { x: 420, y: 470, label: "Sonamarg", isStart: true },
      { x: 350, y: 350, label: "Nichnai" },
      { x: 280, y: 200, label: "Vishansar" },
      { x: 340, y: 140, label: "Gadsar Pass" },
      { x: 230, y: 250, label: "Satsar" },
      { x: 140, y: 170, label: "Gangabal" },
      { x: 100, y: 480, label: "Naranag", isEnd: true },
    ],
    lakes: [
      { cx: 270, cy: 190, rx: 22, ry: 12, label: "Vishansar" },
      { cx: 355, cy: 155, rx: 16, ry: 9, label: "Gadsar" },
      { cx: 235, cy: 260, rx: 14, ry: 8, label: "Satsar" },
      { cx: 145, cy: 165, rx: 20, ry: 11, label: "Gangabal" },
      { cx: 125, cy: 185, rx: 13, ry: 7, label: "Nundkol" },
    ],
    routePath:
      "M420,470 C400,430 380,390 350,350 C330,310 310,260 280,200 C270,180 300,150 340,140 C360,140 340,180 300,210 C270,240 250,250 230,250 C210,250 180,220 140,170 C120,150 110,180 105,250 C100,340 100,420 100,480",
  },

  // Tarsar Marsar: Aru (S) → Lidderwat → Shekwas → Tarsar → Sundersar → Marsar → Homwas → Aru
  // Loop trek — starts and ends at Aru, goes north to the lakes then swings back
  tarsar: {
    waypoints: [
      { x: 250, y: 480, label: "Aru Valley", isStart: true },
      { x: 200, y: 380, label: "Lidderwat" },
      { x: 160, y: 280, label: "Shekwas" },
      { x: 140, y: 170, label: "Tarsar Lake" },
      { x: 250, y: 120, label: "Sundersar" },
      { x: 370, y: 150, label: "Marsar" },
      { x: 380, y: 300, label: "Homwas" },
      { x: 310, y: 480, label: "Aru (return)", isEnd: true },
    ],
    lakes: [
      { cx: 135, cy: 160, rx: 25, ry: 14, label: "Tarsar" },
      { cx: 255, cy: 110, rx: 18, ry: 10, label: "Sundersar" },
      { cx: 375, cy: 140, rx: 20, ry: 12, label: "Marsar" },
    ],
    routePath:
      "M250,480 C240,440 220,410 200,380 C180,350 170,320 160,280 C150,240 145,210 140,170 C138,140 180,120 250,120 C320,120 360,130 370,150 C380,170 385,240 380,300 C375,360 340,430 310,480",
  },

  // Kolahoi Glacier: Aru → Lidderwat → Satlanjan → Glacier viewpoint → back
  // Out-and-back route going straight north into the mountains
  kolahoi: {
    waypoints: [
      { x: 250, y: 470, label: "Aru Valley", isStart: true },
      { x: 230, y: 340, label: "Lidderwat" },
      { x: 200, y: 220, label: "Satlanjan" },
      { x: 180, y: 120, label: "Kolahoi Glacier" },
      { x: 250, y: 470, label: "Aru (return)", isEnd: true },
    ],
    lakes: [
      { cx: 175, cy: 110, rx: 30, ry: 15, label: "Glacier" },
    ],
    routePath:
      "M250,470 C245,420 240,380 230,340 C220,300 210,260 200,220 C190,180 185,150 180,120 C180,110 195,115 210,140 C230,180 235,230 240,280 C245,340 248,400 250,470",
  },

  // Naranag Gangabal: Naranag (S) → Trunkhol → Gangabal/Nundkol → back
  // Short trek going north to the twin lakes at base of Harmukh
  naranag: {
    waypoints: [
      { x: 250, y: 470, label: "Naranag", isStart: true },
      { x: 220, y: 300, label: "Trunkhol" },
      { x: 200, y: 180, label: "Gangabal" },
      { x: 170, y: 210, label: "Nundkol" },
      { x: 280, y: 470, label: "Naranag (return)", isEnd: true },
    ],
    lakes: [
      { cx: 195, cy: 170, rx: 28, ry: 15, label: "Gangabal" },
      { cx: 165, cy: 205, rx: 18, ry: 10, label: "Nundkol" },
    ],
    routePath:
      "M250,470 C245,420 235,370 220,300 C210,260 205,220 200,180 C198,170 185,180 170,210 C160,230 180,260 210,290 C240,320 260,400 280,470",
  },

  // Mawarnag: Ahlan → Guddarwani meadow → Alim Brari → Mawarnag twin lakes → back
  // Goes south into Breng Valley, out-and-back with a hook to the upper lake
  mawarnag: {
    waypoints: [
      { x: 350, y: 460, label: "Ahlan (Gaddol)", isStart: true },
      { x: 300, y: 350, label: "Guddarwani" },
      { x: 240, y: 240, label: "Alim Brari" },
      { x: 180, y: 150, label: "Mawarnag-I" },
      { x: 140, y: 90, label: "Mawarnag-II" },
      { x: 350, y: 460, label: "Return", isEnd: true },
    ],
    lakes: [
      { cx: 175, cy: 140, rx: 24, ry: 13, label: "Mawarnag-I" },
      { cx: 135, cy: 82, rx: 16, ry: 10, label: "Mawarnag-II" },
    ],
    routePath:
      "M350,460 C340,420 320,390 300,350 C280,310 260,280 240,240 C220,200 200,170 180,150 C165,135 150,110 140,90 C135,80 155,95 175,130 C200,170 230,230 270,300 C310,370 340,430 350,460",
  },

  // Shilsar: Base village → Forest camp → Shilsar Lake → high meadow → back
  // Linear route going northwest into high alpine zone
  shilsar: {
    waypoints: [
      { x: 400, y: 460, label: "Base Village", isStart: true },
      { x: 320, y: 360, label: "Forest Camp" },
      { x: 220, y: 230, label: "Shilsar Lake" },
      { x: 160, y: 140, label: "High Meadow" },
      { x: 320, y: 460, label: "Return", isEnd: true },
    ],
    lakes: [
      { cx: 215, cy: 220, rx: 26, ry: 14, label: "Shilsar" },
    ],
    routePath:
      "M400,460 C380,430 350,400 320,360 C290,320 260,280 220,230 C200,200 180,170 160,140 C150,125 170,140 200,180 C240,230 280,310 310,400 C315,430 318,450 320,460",
  },

  // Gurez Valley: Dawar → Chakwali → Tulail Valley → back
  // East-west route along the Kishanganga river valley
  gurez: {
    waypoints: [
      { x: 100, y: 300, label: "Dawar", isStart: true },
      { x: 220, y: 250, label: "Chakwali" },
      { x: 370, y: 200, label: "Tulail Valley" },
      { x: 100, y: 300, label: "Return", isEnd: true },
    ],
    lakes: [],
    routePath:
      "M100,300 C130,290 170,270 220,250 C270,230 320,215 370,200 C390,195 370,210 330,230 C280,255 200,280 100,300",
  },

  // Thajiwas Glacier: Sonamarg → Thajiwas → back
  // Very short, almost straight line
  "sonmarg-thajiwas": {
    waypoints: [
      { x: 300, y: 400, label: "Sonamarg", isStart: true },
      { x: 200, y: 180, label: "Thajiwas Glacier" },
      { x: 300, y: 400, label: "Return", isEnd: true },
    ],
    lakes: [
      { cx: 195, cy: 170, rx: 30, ry: 16, label: "Glacier" },
    ],
    routePath:
      "M300,400 C280,350 250,280 200,180 C190,160 210,170 230,210 C260,280 285,350 300,400",
  },

  // Gangabal Lake: Naranag → Butsheri → Trunkhol → Gangabal → Nundkol → back
  // Similar to Naranag but longer with extra loop to Nundkol
  gangabal: {
    waypoints: [
      { x: 300, y: 470, label: "Naranag", isStart: true },
      { x: 270, y: 380, label: "Butsheri" },
      { x: 230, y: 280, label: "Trunkhol" },
      { x: 180, y: 170, label: "Gangabal" },
      { x: 140, y: 200, label: "Nundkol" },
      { x: 300, y: 470, label: "Return", isEnd: true },
    ],
    lakes: [
      { cx: 175, cy: 160, rx: 26, ry: 14, label: "Gangabal" },
      { cx: 135, cy: 195, rx: 16, ry: 9, label: "Nundkol" },
      { cx: 250, cy: 130, rx: 14, ry: 8, label: "Kolesar" },
    ],
    routePath:
      "M300,470 C290,440 280,410 270,380 C260,340 250,310 230,280 C210,250 200,220 180,170 C170,150 155,170 140,200 C130,220 150,240 180,250 C220,270 260,350 290,440 C295,455 298,465 300,470",
  },

  // Vishansar Lake: Sonamarg → Nichnai → Vishansar → back
  // First half of the KGL route
  vishansar: {
    waypoints: [
      { x: 350, y: 460, label: "Sonamarg", isStart: true },
      { x: 280, y: 320, label: "Nichnai" },
      { x: 200, y: 170, label: "Vishansar Lake" },
      { x: 350, y: 460, label: "Return", isEnd: true },
    ],
    lakes: [
      { cx: 195, cy: 160, rx: 28, ry: 15, label: "Vishansar" },
      { cx: 240, cy: 130, rx: 14, ry: 8, label: "Kishansar" },
    ],
    routePath:
      "M350,460 C340,420 310,380 280,320 C260,280 240,230 200,170 C190,155 210,160 235,190 C270,240 310,340 340,430 C345,445 348,455 350,460",
  },
};
