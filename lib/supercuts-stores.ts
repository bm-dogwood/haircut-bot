// lib/supercuts-stores.ts
// All 53 partner Supercuts locations with pre-built Bitly booking links

export interface SupercutsStore {
  id: number;
  storeNum: string;
  name: string;
  city: string;
  state: string;
  address: string;
  bitlyLink: string;
  fullUrl: string;
  lat?: number;
  lng?: number;
  // Populated at runtime by Nominatim geocoding
}

export const SUPERCUTS_STORES: SupercutsStore[] = [
  // SoCal
  {
    id: 1,
    storeNum: "80660",
    name: "Apple Valley",
    city: "Apple Valley",
    state: "CA",
    address: "12218 Apple Valley Rd Ste 303",
    bitlyLink: "https://bit.ly/supercuts-apple-valley",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/ca/apple-valley/12218-apple-valley-rd-ste-303/80660",
  },
  {
    id: 2,
    storeNum: "8768",
    name: "Arcadia",
    city: "Arcadia",
    state: "CA",
    address: "411 E Huntington Dr Ste 105",
    bitlyLink: "https://bit.ly/supercuts-arcadia",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/ca/arcadia/411-e-huntington-dr-ste-105/8768",
  },
  {
    id: 3,
    storeNum: "80642",
    name: "Beaumont",
    city: "Beaumont",
    state: "CA",
    address: "1668 E 2nd St Unit D",
    bitlyLink: "https://bit.ly/supercuts-beaumont",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/ca/beaumont/1668-e-2nd-st-unit-d/80642",
  },
  {
    id: 4,
    storeNum: "8182",
    name: "Chino",
    city: "Chino",
    state: "CA",
    address: "12203 Central Ave",
    bitlyLink: "https://bit.ly/supercuts-chino",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/ca/chino/12203-central-ave/8182",
  },
  {
    id: 5,
    storeNum: "81073",
    name: "Chino Hills",
    city: "Chino Hills",
    state: "CA",
    address: "4200 Chino Hills Pkwy Ste 845",
    bitlyLink: "https://bit.ly/supercuts-chino-hills",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/ca/chino-hills/4200-chino-hills-pkwy-ste-845/81073",
  },
  {
    id: 6,
    storeNum: "8179",
    name: "Claremont",
    city: "Claremont",
    state: "CA",
    address: "926 W Foothill Blvd",
    bitlyLink: "https://bit.ly/supercuts-claremont",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/ca/claremont/926-w-foothill-blvd/8179",
  },
  {
    id: 7,
    storeNum: "81053",
    name: "Corona Crossings",
    city: "Corona",
    state: "CA",
    address: "2690 Tuscany St Ste D4-104",
    bitlyLink: "https://bit.ly/supercuts-corona-crossings",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/ca/corona/2690-tuscany-st-ste-d4-104/81053",
  },
  {
    id: 8,
    storeNum: "81893",
    name: "Corona Vista",
    city: "Corona",
    state: "CA",
    address: "924 E Ontario Ave Ste 104",
    bitlyLink: "https://bit.ly/supercuts-corona-vista",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/ca/corona/924-e-ontario-ave-ste-104/81893",
  },
  {
    id: 9,
    storeNum: "8030",
    name: "Covina",
    city: "Covina",
    state: "CA",
    address: "426 N Azusa Ave",
    bitlyLink: "https://bit.ly/supercuts-covina",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/ca/covina/426-n-azusa-ave/8030",
  },
  {
    id: 10,
    storeNum: "80009",
    name: "Covina 2",
    city: "Covina",
    state: "CA",
    address: "984 E Badillo St Ste B",
    bitlyLink: "https://bit.ly/supercuts-covina-2",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/ca/covina/984-e-badillo-st-ste-b/80009",
  },
  {
    id: 11,
    storeNum: "80085",
    name: "Duarte",
    city: "Duarte",
    state: "CA",
    address: "1010 Huntington Dr",
    bitlyLink: "https://bit.ly/supercuts-duarte",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/ca/duarte/1010-huntington-dr/80085",
  },
  {
    id: 12,
    storeNum: "80359",
    name: "Eastvale",
    city: "Eastvale",
    state: "CA",
    address: "12672 Limonite Ave Ste 3B",
    bitlyLink: "https://bit.ly/supercuts-eastvale",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/ca/eastvale/12672-limonite-ave-ste-3b/80359",
  },
  {
    id: 13,
    storeNum: "8780",
    name: "Hesperia",
    city: "Hesperia",
    state: "CA",
    address: "15733 Main St",
    bitlyLink: "https://bit.ly/supercuts-hesperia",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/ca/hesperia/15733-main-st/8780",
  },
  {
    id: 14,
    storeNum: "8924",
    name: "Highland",
    city: "Highland",
    state: "CA",
    address: "4130 E Highland",
    bitlyLink: "https://bit.ly/supercuts-highland",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/ca/highland/4130-e-highland/8924",
  },
  {
    id: 15,
    storeNum: "80590",
    name: "La Verne",
    city: "La Verne",
    state: "CA",
    address: "1612 Foothill Blvd",
    bitlyLink: "https://bit.ly/supercuts-la-verne",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/ca/la-verne/1612-foothill-blvd/80590",
  },
  {
    id: 16,
    storeNum: "80644",
    name: "MV Stoneridge",
    city: "Moreno Valley",
    state: "CA",
    address: "27120 Eucalyptus Blvd",
    bitlyLink: "https://bit.ly/supercuts-moreno-valley-stoneridge",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/ca/moreno-valley/27120-eucalyptus-blvd/80644",
  },
  {
    id: 17,
    storeNum: "8495",
    name: "Marina Del Rey",
    city: "Marina del Rey",
    state: "CA",
    address: "4371 Glencoe Ave",
    bitlyLink: "https://bit.ly/supercuts-marina-del-rey",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/ca/marina-del-rey/4371-glencoe-ave/8495",
  },
  {
    id: 18,
    storeNum: "8896",
    name: "Montclair",
    city: "Montclair",
    state: "CA",
    address: "9051 Central Ave",
    bitlyLink: "https://bit.ly/supercuts-montclair",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/ca/montclair/9051-central-ave/8896",
  },
  {
    id: 19,
    storeNum: "81119",
    name: "Moreno Valley",
    city: "Moreno Valley",
    state: "CA",
    address: "12510 Day St Ste A1",
    bitlyLink: "https://bit.ly/supercuts-moreno-valley",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/ca/moreno-valley/12510-day-st-ste-a1/81119",
  },
  {
    id: 20,
    storeNum: "80039",
    name: "Pasadena",
    city: "Pasadena",
    state: "CA",
    address: "1842 E Washington Blvd",
    bitlyLink: "https://bit.ly/supercuts-pasadena",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/ca/pasadena/1842-e-washington-blvd/80039",
  },
  {
    id: 21,
    storeNum: "80143",
    name: "Rancho Cucamonga",
    city: "Rancho Cucamonga",
    state: "CA",
    address: "12273 Highland Ave Ste 134",
    bitlyLink: "https://bit.ly/supercuts-rancho-cucamonga",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/ca/rancho-cucamonga/12273-highland-ave-ste-134/80143",
  },
  {
    id: 22,
    storeNum: "8778",
    name: "Riverside",
    city: "Riverside",
    state: "CA",
    address: "6131 Magnolia Ave",
    bitlyLink: "https://bit.ly/supercuts-riverside",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/ca/riverside/6131-magnolia-ave/8778",
  },
  {
    id: 23,
    storeNum: "8048",
    name: "San Bernardino",
    city: "San Bernardino",
    state: "CA",
    address: "525 E Hospitality Ln Ste B",
    bitlyLink: "https://bit.ly/supercuts-san-bernardino",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/ca/san-bernardino/525-e-hospitality-ln-ste-b/8048",
  },
  {
    id: 24,
    storeNum: "8129",
    name: "San Dimas",
    city: "San Dimas",
    state: "CA",
    address: "1383 W Arrow Hwy",
    bitlyLink: "https://bit.ly/supercuts-san-dimas",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/ca/san-dimas/1383-w-arrow-hwy/8129",
  },
  {
    id: 25,
    storeNum: "8052",
    name: "Santa Monica",
    city: "Santa Monica",
    state: "CA",
    address: "1828 Wilshire Blvd",
    bitlyLink: "https://bit.ly/supercuts-santa-monica",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/ca/santa-monica/1828-wilshire-blvd/8052",
  },
  {
    id: 26,
    storeNum: "80459",
    name: "Upland",
    city: "Upland",
    state: "CA",
    address: "1902 N Campus Ave Ste F",
    bitlyLink: "https://bit.ly/supercuts-upland",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/ca/upland/1902-n-campus-ave-ste-f/80459",
  },
  {
    id: 27,
    storeNum: "8571",
    name: "Victorville",
    city: "Victorville",
    state: "CA",
    address: "15667 Roy Rogers Dr Ste 109",
    bitlyLink: "https://bit.ly/supercuts-victorville",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/ca/victorville/15667-roy-rogers-dr-ste-109/8571",
  },
  {
    id: 28,
    storeNum: "8348",
    name: "Victorville 2",
    city: "Victorville",
    state: "CA",
    address: "14329 Bear Valley Rd Ste 3",
    bitlyLink: "https://bit.ly/supercuts-victorville-2",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/ca/victorville/14329-bear-valley-rd-ste-3/8348",
  },
  // OC
  {
    id: 29,
    storeNum: "81106",
    name: "Marina Village",
    city: "Huntington Beach",
    state: "CA",
    address: "5942 E Edinger Ave Ste 105",
    bitlyLink: "https://bit.ly/supercuts-huntington-beach",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/ca/huntington-beach/5942-e-edinger-ave-ste-105/81106",
  },
  // Temecula / Murrieta
  {
    id: 30,
    storeNum: "82436",
    name: "Menifee",
    city: "Menifee",
    state: "CA",
    address: "30120 Haun Rd Ste 410",
    bitlyLink: "https://bit.ly/supercuts-menifee",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/ca/menifee/30120-haun-rd-ste-410/82436",
  },
  {
    id: 31,
    storeNum: "82437",
    name: "Murrieta",
    city: "Murrieta",
    state: "CA",
    address: "41024 California Oaks Dr Ste B12",
    bitlyLink: "https://bit.ly/supercuts-murrieta",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/ca/murrieta/41024-california-oaks-dr-ste-b12/82437",
  },
  {
    id: 32,
    storeNum: "82438",
    name: "Temecula",
    city: "Temecula",
    state: "CA",
    address: "31950 Temecula Pkwy",
    bitlyLink: "https://bit.ly/supercuts-temecula",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/ca/temecula/31950-temecula-pkwy/82438",
  },
  {
    id: 33,
    storeNum: "82439",
    name: "Temecula Rancho",
    city: "Temecula",
    state: "CA",
    address: "30590 Rancho California Rd",
    bitlyLink: "https://bit.ly/supercuts-temecula-rancho",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/ca/temecula/30590-rancho-california-rd/82439",
  },
  // Las Vegas – SC-LV-14
  {
    id: 34,
    storeNum: "83337",
    name: "Centennial",
    city: "Las Vegas",
    state: "NV",
    address: "7920 W Tropical Pkwy Ste 140",
    bitlyLink: "https://bit.ly/supercuts-centennial",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/nv/las-vegas/7920-w-tropical-pkwy-ste-140/83337",
  },
  {
    id: 35,
    storeNum: "82303",
    name: "Charleston Commons",
    city: "Las Vegas",
    state: "NV",
    address: "135 N Nellis Blvd",
    bitlyLink: "https://bit.ly/supercuts-charleston-commons",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/nv/las-vegas/135-n-nellis-blvd/82303",
  },
  {
    id: 36,
    storeNum: "83339",
    name: "Durango",
    city: "Las Vegas",
    state: "NV",
    address: "7785 N Durango Rd Ste 145",
    bitlyLink: "https://bit.ly/supercuts-durango",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/nv/las-vegas/7785-n-durango-rd-ste-145/83339",
  },
  {
    id: 37,
    storeNum: "83336",
    name: "Grand Canyon",
    city: "Las Vegas",
    state: "NV",
    address: "4205 S Grand Canyon Dr Ste 5",
    bitlyLink: "https://bit.ly/supercuts-grand-canyon",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/nv/las-vegas/4205-s-grand-canyon-dr-ste-5/83336",
  },
  {
    id: 38,
    storeNum: "82909",
    name: "Hualapai",
    city: "Las Vegas",
    state: "NV",
    address: "9811 W Charleston Blvd Ste 3",
    bitlyLink: "https://bit.ly/supercuts-hualapai",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/nv/las-vegas/9811-w-charleston-blvd-ste-3/82909",
  },
  {
    id: 39,
    storeNum: "83338",
    name: "Rio Vista Plaza",
    city: "Las Vegas",
    state: "NV",
    address: "7065 W Ann Rd Ste 140",
    bitlyLink: "https://bit.ly/supercuts-rio-vista",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/nv/las-vegas/7065-w-ann-rd-ste-140/83338",
  },
  {
    id: 40,
    storeNum: "82298",
    name: "Sahara Square",
    city: "Las Vegas",
    state: "NV",
    address: "2620 S Maryland Pkwy Ste 15",
    bitlyLink: "https://bit.ly/supercuts-sahara-square",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/nv/las-vegas/2620-s-maryland-pkwy-ste-15/82298",
  },
  {
    id: 41,
    storeNum: "83335",
    name: "Siena",
    city: "Las Vegas",
    state: "NV",
    address: "10170 W Tropicana Ave Ste 159",
    bitlyLink: "https://bit.ly/supercuts-siena",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/nv/las-vegas/10170-w-tropicana-ave-ste-159/83335",
  },
  {
    id: 42,
    storeNum: "82302",
    name: "Sunrise",
    city: "Las Vegas",
    state: "NV",
    address: "6895 E Lake Mead Blvd Ste 4",
    bitlyLink: "https://bit.ly/supercuts-sunrise-lv",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/nv/las-vegas/6895-e-lake-mead-blvd-ste-4/82302",
  },
  {
    id: 43,
    storeNum: "82301",
    name: "Vegas Valley",
    city: "Las Vegas",
    state: "NV",
    address: "2775 S Nellis Blvd Ste 4",
    bitlyLink: "https://bit.ly/supercuts-vegas-valley",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/nv/las-vegas/2775-s-nellis-blvd-ste-4/82301",
  },
  {
    id: 44,
    storeNum: "82908",
    name: "Westland",
    city: "Las Vegas",
    state: "NV",
    address: "1291 S Decatur Blvd Ste 160",
    bitlyLink: "https://bit.ly/supercuts-westland-lv",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/nv/las-vegas/1291-s-decatur-blvd-ste-160/82908",
  },
  // Las Vegas – SC-LV-EE-1
  {
    id: 45,
    storeNum: "82142",
    name: "Decatur Rice",
    city: "North Las Vegas",
    state: "NV",
    address: "6150 N Decatur Blvd Ste 104",
    bitlyLink: "https://bit.ly/supercuts-decatur-rice",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/nv/north-las-vegas/6150-n-decatur-blvd-ste-104/82142",
  },
  {
    id: 46,
    storeNum: "82747",
    name: "Flamingo",
    city: "Las Vegas",
    state: "NV",
    address: "4011 S Buffalo Dr Ste 103B",
    bitlyLink: "https://bit.ly/supercuts-flamingo-lv",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/nv/las-vegas/4011-s-buffalo-dr-ste-103b/82747",
  },
  {
    id: 47,
    storeNum: "82614",
    name: "Parkway",
    city: "Las Vegas",
    state: "NV",
    address: "7575 W Washington Blvd Ste 119",
    bitlyLink: "https://bit.ly/supercuts-parkway-lv",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/nv/las-vegas/7575-w-washington-blvd-ste-119/82614",
  },
  {
    id: 48,
    storeNum: "82924",
    name: "Vista Commons",
    city: "Las Vegas",
    state: "NV",
    address: "11700 W Charleston Blvd Ste 130",
    bitlyLink: "https://bit.ly/supercuts-vista-commons",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/nv/las-vegas/11700-w-charleston-blvd-ste-130/82924",
  },
  // Phoenix
  {
    id: 49,
    storeNum: "82954",
    name: "Ahwatukee",
    city: "Phoenix",
    state: "AZ",
    address: "4722 E Ray Rd Ste 16",
    bitlyLink: "https://bit.ly/supercuts-ahwatukee",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/az/phoenix/4722-e-ray-rd-ste-16/82954",
  },
  {
    id: 50,
    storeNum: "82956",
    name: "Bell Towne Centre",
    city: "Phoenix",
    state: "AZ",
    address: "401 E Bell Rd Ste 20",
    bitlyLink: "https://bit.ly/supercuts-bell-towne",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/az/phoenix/401-e-bell-rd-ste-20/82956",
  },
  {
    id: 51,
    storeNum: "81658",
    name: "Deer Valley",
    city: "Phoenix",
    state: "AZ",
    address: "2805 W Agua Fria Fwy Ste 2B",
    bitlyLink: "https://bit.ly/supercuts-deer-valley",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/az/phoenix/2805-w-agua-fria-fwy-ste-2b/81658",
  },
  {
    id: 52,
    storeNum: "82958",
    name: "North Valley",
    city: "Peoria",
    state: "AZ",
    address: "8085 W Bell Rd",
    bitlyLink: "https://bit.ly/supercuts-north-valley",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/az/peoria/8085-w-bell-rd/82958",
  },
  {
    id: 53,
    storeNum: "82953",
    name: "Town & Country",
    city: "Phoenix",
    state: "AZ",
    address: "2037 E Camelback Rd",
    bitlyLink: "https://bit.ly/supercuts-town-country",
    fullUrl:
      "https://www.supercuts.com/locations/nearme/haircut/az/phoenix/2037-e-camelback-rd/82953",
  },
];

// Pre-geocoded coordinates for all stores (from Nominatim, cached here to avoid runtime API calls)
export const STORE_COORDS: Record<string, [number, number]> = {
  "80660": [34.4975, -117.2114],
  "8768": [34.1397, -118.0353],
  "80642": [33.9314, -116.9697],
  "8182": [34.0122, -117.689],
  "81073": [33.9909, -117.7289],
  "8179": [34.103, -117.7198],
  "81053": [33.8552, -117.5653],
  "81893": [33.8748, -117.5503],
  "8030": [34.09, -117.8878],
  "80009": [34.0833, -117.8556],
  "80085": [34.1397, -117.9674],
  "80359": [33.9718, -117.5517],
  "8780": [34.4126, -117.3133],
  "8924": [34.1206, -117.2067],
  "80590": [34.1, -117.7681],
  "80644": [33.9357, -117.2153],
  "8495": [33.9796, -118.4432],
  "8896": [34.0687, -117.6897],
  "81119": [33.8895, -117.2306],
  "80039": [34.1178, -118.0867],
  "80143": [34.1267, -117.5628],
  "8778": [33.9584, -117.3961],
  "8048": [34.0686, -117.2801],
  "8129": [34.1067, -117.8072],
  "8052": [34.0372, -118.4754],
  "80459": [34.1198, -117.6484],
  "8571": [34.4764, -117.3892],
  "8348": [34.4637, -117.3697],
  "81106": [33.7455, -117.987],
  "82436": [33.687, -117.1864],
  "82437": [33.5539, -117.1509],
  "82438": [33.4929, -117.1283],
  "82439": [33.5049, -117.1005],
  "83337": [36.2707, -115.2629],
  "82303": [36.1639, -115.0762],
  "83339": [36.2627, -115.2804],
  "83336": [36.1048, -115.3007],
  "82909": [36.1716, -115.2756],
  "83338": [36.2792, -115.2391],
  "82298": [36.1102, -115.1245],
  "83335": [36.0981, -115.254],
  "82302": [36.2032, -115.0476],
  "82301": [36.1495, -115.0762],
  "82908": [36.144, -115.2126],
  "82142": [36.2627, -115.2111],
  "82747": [36.1261, -115.2756],
  "82614": [36.1832, -115.2461],
  "82924": [36.1605, -115.298],
  "82954": [33.3242, -111.9772],
  "82956": [33.6379, -112.0684],
  "81658": [33.6616, -112.1356],
  "82958": [33.6404, -112.2402],
  "82953": [33.5083, -112.0243],
};
