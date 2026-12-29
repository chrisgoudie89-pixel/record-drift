// Record Drift (recorddrift.com) — Tokyo Listening Bar Edition
// Live MusicBrainz + Cover Art Archive + iTunes Backup Catalog & 30s Previews across 196 Countries

const COUNTRIES = [
  { code: "AF", name: "Afghanistan", region: "Asia", coords: "LAT 34.55°N • LNG 69.20°E" },
  { code: "AL", name: "Albania", region: "Europe", coords: "LAT 41.32°N • LNG 19.81°E" },
  { code: "DZ", name: "Algeria", region: "Africa", coords: "LAT 36.75°N • LNG 3.05°E" },
  { code: "AD", name: "Andorra", region: "Europe", coords: "LAT 42.50°N • LNG 1.52°E" },
  { code: "AO", name: "Angola", region: "Africa", coords: "LAT 8.83°S • LNG 13.23°E" },
  { code: "AG", name: "Antigua and Barbuda", region: "North America", coords: "LAT 17.12°N • LNG 61.84°W" },
  { code: "AR", name: "Argentina", region: "South America", coords: "LAT 34.60°S • LNG 58.38°W" },
  { code: "AM", name: "Armenia", region: "Asia", coords: "LAT 40.17°N • LNG 44.51°E" },
  { code: "AU", name: "Australia", region: "Oceania", coords: "LAT 35.28°S • LNG 149.13°E" },
  { code: "AT", name: "Austria", region: "Europe", coords: "LAT 48.20°N • LNG 16.37°E" },
  { code: "AZ", name: "Azerbaijan", region: "Asia", coords: "LAT 40.40°N • LNG 49.86°E" },
  { code: "BS", name: "Bahamas", region: "North America", coords: "LAT 25.04°N • LNG 77.35°W" },
  { code: "BH", name: "Bahrain", region: "Asia", coords: "LAT 26.22°N • LNG 50.58°E" },
  { code: "BD", name: "Bangladesh", region: "Asia", coords: "LAT 23.81°N • LNG 90.41°E" },
  { code: "BB", name: "Barbados", region: "North America", coords: "LAT 13.10°N • LNG 59.61°W" },
  { code: "BY", name: "Belarus", region: "Europe", coords: "LAT 53.90°N • LNG 27.56°E" },
  { code: "BE", name: "Belgium", region: "Europe", coords: "LAT 50.85°N • LNG 4.35°E" },
  { code: "BZ", name: "Belize", region: "North America", coords: "LAT 17.25°N • LNG 88.76°W" },
  { code: "BJ", name: "Benin", region: "Africa", coords: "LAT 6.49°N • LNG 2.62°E" },
  { code: "BT", name: "Bhutan", region: "Asia", coords: "LAT 27.47°N • LNG 89.63°E" },
  { code: "BO", name: "Bolivia", region: "South America", coords: "LAT 16.50°S • LNG 68.15°W" },
  { code: "BA", name: "Bosnia and Herzegovina", region: "Europe", coords: "LAT 43.85°N • LNG 18.41°E" },
  { code: "BW", name: "Botswana", region: "Africa", coords: "LAT 24.62°S • LNG 25.92°E" },
  { code: "BR", name: "Brazil", region: "South America", coords: "LAT 15.79°S • LNG 47.88°W" },
  { code: "BN", name: "Brunei", region: "Asia", coords: "LAT 4.90°N • LNG 114.94°E" },
  { code: "BG", name: "Bulgaria", region: "Europe", coords: "LAT 42.69°N • LNG 23.32°E" },
  { code: "BF", name: "Burkina Faso", region: "Africa", coords: "LAT 12.37°N • LNG 1.51°W" },
  { code: "BI", name: "Burundi", region: "Africa", coords: "LAT 3.38°S • LNG 29.36°E" },
  { code: "CV", name: "Cabo Verde", region: "Africa", coords: "LAT 14.93°N • LNG 23.51°W" },
  { code: "KH", name: "Cambodia", region: "Asia", coords: "LAT 11.55°N • LNG 104.92°E" },
  { code: "CM", name: "Cameroon", region: "Africa", coords: "LAT 3.84°N • LNG 11.50°E" },
  { code: "CA", name: "Canada", region: "North America", coords: "LAT 45.42°N • LNG 75.69°W" },
  { code: "CF", name: "Central African Republic", region: "Africa", coords: "LAT 4.39°N • LNG 18.55°E" },
  { code: "TD", name: "Chad", region: "Africa", coords: "LAT 12.13°N • LNG 15.05°E" },
  { code: "CL", name: "Chile", region: "South America", coords: "LAT 33.44°S • LNG 70.66°W" },
  { code: "CN", name: "China", region: "Asia", coords: "LAT 39.90°N • LNG 116.40°E" },
  { code: "CO", name: "Colombia", region: "South America", coords: "LAT 4.71°N • LNG 74.07°W" },
  { code: "KM", name: "Comoros", region: "Africa", coords: "LAT 11.71°S • LNG 43.25°E" },
  { code: "CG", name: "Congo", region: "Africa", coords: "LAT 4.26°S • LNG 15.24°E" },
  { code: "CR", name: "Costa Rica", region: "North America", coords: "LAT 9.92°N • LNG 84.09°W" },
  { code: "CI", name: "Côte d'Ivoire", region: "Africa", coords: "LAT 6.82°N • LNG 5.28°W" },
  { code: "HR", name: "Croatia", region: "Europe", coords: "LAT 45.81°N • LNG 15.98°E" },
  { code: "CU", name: "Cuba", region: "North America", coords: "LAT 23.11°N • LNG 82.36°W" },
  { code: "CY", name: "Cyprus", region: "Europe", coords: "LAT 35.18°N • LNG 33.38°E" },
  { code: "CZ", name: "Czechia", region: "Europe", coords: "LAT 50.07°N • LNG 14.43°E" },
  { code: "DK", name: "Denmark", region: "Europe", coords: "LAT 55.67°N • LNG 12.56°E" },
  { code: "DJ", name: "Djibouti", region: "Africa", coords: "LAT 11.57°N • LNG 43.14°E" },
  { code: "DM", name: "Dominica", region: "North America", coords: "LAT 15.30°N • LNG 61.38°W" },
  { code: "DO", name: "Dominican Republic", region: "North America", coords: "LAT 18.48°N • LNG 69.93°W" },
  { code: "CD", name: "DR Congo", region: "Africa", coords: "LAT 4.44°S • LNG 15.26°E" },
  { code: "EC", name: "Ecuador", region: "South America", coords: "LAT 0.18°S • LNG 78.46°W" },
  { code: "EG", name: "Egypt", region: "Africa", coords: "LAT 30.04°N • LNG 31.23°E" },
  { code: "SV", name: "El Salvador", region: "North America", coords: "LAT 13.69°N • LNG 89.21°W" },
  { code: "GQ", name: "Equatorial Guinea", region: "Africa", coords: "LAT 3.75°N • LNG 8.78°E" },
  { code: "ER", name: "Eritrea", region: "Africa", coords: "LAT 15.32°N • LNG 38.92°E" },
  { code: "EE", name: "Estonia", region: "Europe", coords: "LAT 59.43°N • LNG 24.75°E" },
  { code: "SZ", name: "Eswatini", region: "Africa", coords: "LAT 26.30°S • LNG 31.13°E" },
  { code: "ET", name: "Ethiopia", region: "Africa", coords: "LAT 9.03°N • LNG 38.74°E" },
  { code: "FJ", name: "Fiji", region: "Oceania", coords: "LAT 18.14°S • LNG 178.44°E" },
  { code: "FI", name: "Finland", region: "Europe", coords: "LAT 60.16°N • LNG 24.93°E" },
  { code: "FR", name: "France", region: "Europe", coords: "LAT 48.85°N • LNG 2.35°E" },
  { code: "GA", name: "Gabon", region: "Africa", coords: "LAT 0.41°N • LNG 9.46°E" },
  { code: "GM", name: "Gambia", region: "Africa", coords: "LAT 13.45°N • LNG 16.57°W" },
  { code: "GE", name: "Georgia", region: "Asia", coords: "LAT 41.71°N • LNG 44.82°E" },
  { code: "DE", name: "Germany", region: "Europe", coords: "LAT 52.52°N • LNG 13.40°E" },
  { code: "GH", name: "Ghana", region: "Africa", coords: "LAT 5.60°N • LNG 0.18°W" },
  { code: "GR", name: "Greece", region: "Europe", coords: "LAT 37.98°N • LNG 23.72°E" },
  { code: "GD", name: "Grenada", region: "North America", coords: "LAT 12.05°N • LNG 61.74°W" },
  { code: "GT", name: "Guatemala", region: "North America", coords: "LAT 14.63°N • LNG 90.50°W" },
  { code: "GN", name: "Guinea", region: "Africa", coords: "LAT 9.64°N • LNG 13.57°W" },
  { code: "GW", name: "Guinea-Bissau", region: "Africa", coords: "LAT 11.88°N • LNG 15.61°W" },
  { code: "GY", name: "Guyana", region: "South America", coords: "LAT 6.80°N • LNG 58.15°W" },
  { code: "HT", name: "Haiti", region: "North America", coords: "LAT 18.59°N • LNG 72.30°W" },
  { code: "HN", name: "Honduras", region: "North America", coords: "LAT 14.07°N • LNG 87.19°W" },
  { code: "HU", name: "Hungary", region: "Europe", coords: "LAT 47.49°N • LNG 19.04°E" },
  { code: "IS", name: "Iceland", region: "Europe", coords: "LAT 64.14°N • LNG 21.94°W" },
  { code: "IN", name: "India", region: "Asia", coords: "LAT 28.61°N • LNG 77.20°E" },
  { code: "ID", name: "Indonesia", region: "Asia", coords: "LAT 6.20°S • LNG 106.84°E" },
  { code: "IR", name: "Iran", region: "Asia", coords: "LAT 35.68°N • LNG 51.38°E" },
  { code: "IQ", name: "Iraq", region: "Asia", coords: "LAT 33.31°N • LNG 44.36°E" },
  { code: "IE", name: "Ireland", region: "Europe", coords: "LAT 53.34°N • LNG 6.26°W" },
  { code: "IL", name: "Israel", region: "Asia", coords: "LAT 31.76°N • LNG 35.21°E" },
  { code: "IT", name: "Italy", region: "Europe", coords: "LAT 41.90°N • LNG 12.49°E" },
  { code: "JM", name: "Jamaica", region: "North America", coords: "LAT 18.01°N • LNG 76.80°W" },
  { code: "JP", name: "Japan", region: "Asia", coords: "LAT 35.67°N • LNG 139.65°E" },
  { code: "JO", name: "Jordan", region: "Asia", coords: "LAT 31.94°N • LNG 35.92°E" },
  { code: "KZ", name: "Kazakhstan", region: "Asia", coords: "LAT 51.16°N • LNG 71.47°E" },
  { code: "KE", name: "Kenya", region: "Africa", coords: "LAT 1.29°S • LNG 36.82°E" },
  { code: "KI", name: "Kiribati", region: "Oceania", coords: "LAT 1.33°N • LNG 172.97°E" },
  { code: "KW", name: "Kuwait", region: "Asia", coords: "LAT 29.37°N • LNG 47.97°E" },
  { code: "KG", name: "Kyrgyzstan", region: "Asia", coords: "LAT 42.87°N • LNG 74.56°E" },
  { code: "LA", name: "Laos", region: "Asia", coords: "LAT 17.97°N • LNG 102.63°E" },
  { code: "LV", name: "Latvia", region: "Europe", coords: "LAT 56.94°N • LNG 24.10°E" },
  { code: "LB", name: "Lebanon", region: "Asia", coords: "LAT 33.89°N • LNG 35.50°E" },
  { code: "LS", name: "Lesotho", region: "Africa", coords: "LAT 29.31°S • LNG 27.48°E" },
  { code: "LR", name: "Liberia", region: "Africa", coords: "LAT 6.31°N • LNG 10.80°W" },
  { code: "LY", name: "Libya", region: "Africa", coords: "LAT 32.88°N • LNG 13.19°E" },
  { code: "LI", name: "Liechtenstein", region: "Europe", coords: "LAT 47.14°N • LNG 9.52°E" },
  { code: "LT", name: "Lithuania", region: "Europe", coords: "LAT 54.68°N • LNG 25.27°E" },
  { code: "LU", name: "Luxembourg", region: "Europe", coords: "LAT 49.61°N • LNG 6.13°E" },
  { code: "MG", name: "Madagascar", region: "Africa", coords: "LAT 18.87°S • LNG 47.50°E" },
  { code: "MW", name: "Malawi", region: "Africa", coords: "LAT 13.96°S • LNG 33.77°E" },
  { code: "MY", name: "Malaysia", region: "Asia", coords: "LAT 3.13°N • LNG 101.68°E" },
  { code: "MV", name: "Maldives", region: "Asia", coords: "LAT 4.17°N • LNG 73.50°E" },
  { code: "ML", name: "Mali", region: "Africa", coords: "LAT 12.63°N • LNG 8.00°W" },
  { code: "MT", name: "Malta", region: "Europe", coords: "LAT 35.89°N • LNG 14.51°E" },
  { code: "MH", name: "Marshall Islands", region: "Oceania", coords: "LAT 7.11°N • LNG 171.18°E" },
  { code: "MR", name: "Mauritania", region: "Africa", coords: "LAT 18.07°N • LNG 15.95°W" },
  { code: "MU", name: "Mauritius", region: "Africa", coords: "LAT 20.16°S • LNG 57.50°E" },
  { code: "MX", name: "Mexico", region: "North America", coords: "LAT 19.43°N • LNG 99.13°W" },
  { code: "FM", name: "Micronesia", region: "Oceania", coords: "LAT 6.92°N • LNG 158.16°E" },
  { code: "MD", name: "Moldova", region: "Europe", coords: "LAT 47.01°N • LNG 28.86°E" },
  { code: "MC", name: "Monaco", region: "Europe", coords: "LAT 43.73°N • LNG 7.42°E" },
  { code: "MN", name: "Mongolia", region: "Asia", coords: "LAT 47.88°N • LNG 106.90°E" },
  { code: "ME", name: "Montenegro", region: "Europe", coords: "LAT 42.43°N • LNG 19.25°E" },
  { code: "MA", name: "Morocco", region: "Africa", coords: "LAT 34.02°N • LNG 6.84°W" },
  { code: "MZ", name: "Mozambique", region: "Africa", coords: "LAT 25.96°S • LNG 32.57°E" },
  { code: "MM", name: "Myanmar", region: "Asia", coords: "LAT 19.76°N • LNG 96.07°E" },
  { code: "NA", name: "Namibia", region: "Africa", coords: "LAT 22.56°S • LNG 17.06°E" },
  { code: "NR", name: "Nauru", region: "Oceania", coords: "LAT 0.54°S • LNG 166.92°E" },
  { code: "NP", name: "Nepal", region: "Asia", coords: "LAT 27.71°N • LNG 85.32°E" },
  { code: "NL", name: "Netherlands", region: "Europe", coords: "LAT 52.36°N • LNG 4.90°E" },
  { code: "NZ", name: "New Zealand", region: "Oceania", coords: "LAT 41.28°S • LNG 174.77°E" },
  { code: "NI", name: "Nicaragua", region: "North America", coords: "LAT 12.11°N • LNG 86.23°W" },
  { code: "NE", name: "Niger", region: "Africa", coords: "LAT 13.51°N • LNG 2.12°E" },
  { code: "NG", name: "Nigeria", region: "Africa", coords: "LAT 9.07°N • LNG 7.39°E" },
  { code: "KP", name: "North Korea", region: "Asia", coords: "LAT 39.03°N • LNG 125.76°E" },
  { code: "MK", name: "North Macedonia", region: "Europe", coords: "LAT 41.99°N • LNG 21.42°E" },
  { code: "NO", name: "Norway", region: "Europe", coords: "LAT 59.91°N • LNG 10.75°E" },
  { code: "OM", name: "Oman", region: "Asia", coords: "LAT 23.58°N • LNG 58.40°E" },
  { code: "PK", name: "Pakistan", region: "Asia", coords: "LAT 33.68°N • LNG 73.04°E" },
  { code: "PW", name: "Palau", region: "Oceania", coords: "LAT 7.50°N • LNG 134.62°E" },
  { code: "PS", name: "Palestine", region: "Asia", coords: "LAT 31.95°N • LNG 35.23°E" },
  { code: "PA", name: "Panama", region: "North America", coords: "LAT 8.98°N • LNG 79.51°W" },
  { code: "PG", name: "Papua New Guinea", region: "Oceania", coords: "LAT 9.44°S • LNG 147.18°E" },
  { code: "PY", name: "Paraguay", region: "South America", coords: "LAT 25.26°S • LNG 57.57°W" },
  { code: "PE", name: "Peru", region: "South America", coords: "LAT 12.04°S • LNG 77.04°W" },
  { code: "PH", name: "Philippines", region: "Asia", coords: "LAT 14.59°N • LNG 120.98°E" },
  { code: "PL", name: "Poland", region: "Europe", coords: "LAT 52.22°N • LNG 21.01°E" },
  { code: "PT", name: "Portugal", region: "Europe", coords: "LAT 38.72°N • LNG 9.13°W" },
  { code: "QA", name: "Qatar", region: "Asia", coords: "LAT 25.28°N • LNG 51.53°E" },
  { code: "RO", name: "Romania", region: "Europe", coords: "LAT 44.42°N • LNG 26.10°E" },
  { code: "RU", name: "Russia", region: "Europe", coords: "LAT 55.75°N • LNG 37.61°E" },
  { code: "RW", name: "Rwanda", region: "Africa", coords: "LAT 1.94°S • LNG 30.06°E" },
  { code: "KN", name: "Saint Kitts and Nevis", region: "North America", coords: "LAT 17.30°N • LNG 62.71°W" },
  { code: "LC", name: "Saint Lucia", region: "North America", coords: "LAT 14.01°N • LNG 60.98°W" },
  { code: "VC", name: "Saint Vincent and the Grenadines", region: "North America", coords: "LAT 13.15°N • LNG 61.22°W" },
  { code: "WS", name: "Samoa", region: "Oceania", coords: "LAT 13.83°S • LNG 171.75°W" },
  { code: "SM", name: "San Marino", region: "Europe", coords: "LAT 43.94°N • LNG 12.45°E" },
  { code: "ST", name: "Sao Tome and Principe", region: "Africa", coords: "LAT 0.33°N • LNG 6.72°E" },
  { code: "SA", name: "Saudi Arabia", region: "Asia", coords: "LAT 24.71°N • LNG 46.67°E" },
  { code: "SN", name: "Senegal", region: "Africa", coords: "LAT 14.71°N • LNG 17.46°W" },
  { code: "RS", name: "Serbia", region: "Europe", coords: "LAT 44.78°N • LNG 20.44°E" },
  { code: "SC", name: "Seychelles", region: "Africa", coords: "LAT 4.61°S • LNG 55.45°E" },
  { code: "SL", name: "Sierra Leone", region: "Africa", coords: "LAT 8.46°N • LNG 13.23°W" },
  { code: "SG", name: "Singapore", region: "Asia", coords: "LAT 1.35°N • LNG 103.81°E" },
  { code: "SK", name: "Slovakia", region: "Europe", coords: "LAT 48.14°N • LNG 17.10°E" },
  { code: "SI", name: "Slovenia", region: "Europe", coords: "LAT 46.05°N • LNG 14.50°E" },
  { code: "SB", name: "Solomon Islands", region: "Oceania", coords: "LAT 9.44°S • LNG 159.97°E" },
  { code: "SO", name: "Somalia", region: "Africa", coords: "LAT 2.04°N • LNG 45.31°E" },
  { code: "ZA", name: "South Africa", region: "Africa", coords: "LAT 25.74°S • LNG 28.22°E" },
  { code: "KR", name: "South Korea", region: "Asia", coords: "LAT 37.56°N • LNG 126.97°E" },
  { code: "SS", name: "South Sudan", region: "Africa", coords: "LAT 4.85°N • LNG 31.57°E" },
  { code: "ES", name: "Spain", region: "Europe", coords: "LAT 40.41°N • LNG 3.70°W" },
  { code: "LK", name: "Sri Lanka", region: "Asia", coords: "LAT 6.92°N • LNG 79.86°E" },
  { code: "SD", name: "Sudan", region: "Africa", coords: "LAT 15.50°N • LNG 32.55°E" },
  { code: "SR", name: "Suriname", region: "South America", coords: "LAT 5.85°N • LNG 55.20°W" },
  { code: "SE", name: "Sweden", region: "Europe", coords: "LAT 59.32°N • LNG 18.06°E" },
  { code: "CH", name: "Switzerland", region: "Europe", coords: "LAT 46.94°N • LNG 7.44°E" },
  { code: "SY", name: "Syria", region: "Asia", coords: "LAT 33.51°N • LNG 36.27°E" },
  { code: "TW", name: "Taiwan", region: "Asia", coords: "LAT 25.03°N • LNG 121.56°E" },
  { code: "TJ", name: "Tajikistan", region: "Asia", coords: "LAT 38.55°N • LNG 68.78°E" },
  { code: "TZ", name: "Tanzania", region: "Africa", coords: "LAT 6.16°S • LNG 35.75°E" },
  { code: "TH", name: "Thailand", region: "Asia", coords: "LAT 13.75°N • LNG 100.50°E" },
  { code: "TL", name: "Timor-Leste", region: "Asia", coords: "LAT 8.55°S • LNG 125.56°E" },
  { code: "TG", name: "Togo", region: "Africa", coords: "LAT 6.12°N • LNG 1.22°E" },
  { code: "TO", name: "Tonga", region: "Oceania", coords: "LAT 21.13°S • LNG 175.20°W" },
  { code: "TT", name: "Trinidad and Tobago", region: "North America", coords: "LAT 10.65°N • LNG 61.50°W" },
  { code: "TN", name: "Tunisia", region: "Africa", coords: "LAT 36.80°N • LNG 10.18°E" },
  { code: "TR", name: "Turkey", region: "Asia", coords: "LAT 39.93°N • LNG 32.85°E" },
  { code: "TM", name: "Turkmenistan", region: "Asia", coords: "LAT 37.96°N • LNG 58.32°E" },
  { code: "TV", name: "Tuvalu", region: "Oceania", coords: "LAT 8.52°S • LNG 179.19°E" },
  { code: "UG", name: "Uganda", region: "Africa", coords: "LAT 0.34°N • LNG 32.58°E" },
  { code: "UA", name: "Ukraine", region: "Europe", coords: "LAT 50.45°N • LNG 30.52°E" },
  { code: "AE", name: "United Arab Emirates", region: "Asia", coords: "LAT 24.45°N • LNG 54.37°E" },
  { code: "GB", name: "United Kingdom", region: "Europe", coords: "LAT 51.50°N • LNG 0.12°W" },
  { code: "US", name: "United States", region: "North America", coords: "LAT 38.90°N • LNG 77.03°W" },
  { code: "UY", name: "Uruguay", region: "South America", coords: "LAT 34.90°S • LNG 56.16°W" },
  { code: "UZ", name: "Uzbekistan", region: "Asia", coords: "LAT 41.29°N • LNG 69.24°E" },
  { code: "VU", name: "Vanuatu", region: "Oceania", coords: "LAT 17.73°S • LNG 168.32°E" },
  { code: "VA", name: "Vatican City", region: "Europe", coords: "LAT 41.90°N • LNG 12.45°E" },
  { code: "VE", name: "Venezuela", region: "South America", coords: "LAT 10.48°N • LNG 66.90°W" },
  { code: "VN", name: "Vietnam", region: "Asia", coords: "LAT 21.02°N • LNG 105.83°E" },
  { code: "YE", name: "Yemen", region: "Asia", coords: "LAT 15.36°N • LNG 44.19°E" },
  { code: "ZM", name: "Zambia", region: "Africa", coords: "LAT 15.38°S • LNG 28.32°E" },
  { code: "ZW", name: "Zimbabwe", region: "Africa", coords: "LAT 17.82°S • LNG 31.05°E" }
];

// Archival Jazz Kissa / Blue Note inspired vinyl sleeve palettes
const SLEEVE_PALETTES = [
  ["#5c2c18", "#9a4f24"],
  ["#1d3b32", "#356151"],
  ["#1c2d42", "#2f4e6d"],
  ["#4d3716", "#8c6428"],
  ["#5e1f26", "#96363e"],
  ["#2c243d", "#4e3e6b"],
  ["#3d2b1f", "#6e4b34"],
  ["#213329", "#5c7041"]
];

const PRESETS = {
  "tokyo-jazz": { region: "Asia", cletter: "ALL", country: "JP", aletter: "ALL", decade: "ALL", genre: "jazz" },
  "japan-80s": { region: "Asia", cletter: "ALL", country: "JP", aletter: "ALL", decade: "1980s", genre: "ALL" },
  "brazil-70s": { region: "South America", cletter: "ALL", country: "BR", aletter: "ALL", decade: "1970s", genre: "ALL" },
  "ethiopia": { region: "Africa", cletter: "ALL", country: "ET", aletter: "ALL", decade: "ALL", genre: "ALL" },
  "iceland": { region: "Europe", cletter: "ALL", country: "IS", aletter: "ALL", decade: "ALL", genre: "ALL" },
  "jamaica-dub": { region: "North America", cletter: "ALL", country: "JM", aletter: "ALL", decade: "ALL", genre: "reggae" },
  "global-random": { region: "ALL", cletter: "ALL", country: "ALL", aletter: "ALL", decade: "ALL", genre: "ALL" }
};

const CRATE_STORAGE_KEY = "recordDriftCrate_v1";
const MB_ARTIST_CACHE_KEY = "recordDriftMbArtists_v2";
const MB_ALBUM_CACHE_KEY = "recordDriftMbAlbums_v1";
const MB_COUNT_CACHE_KEY = "recordDriftMbCounts_v1";
const CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours

// Diverse musical seed words for genuinely varied iTunes Storefront backup digging
const BACKUP_MUSIC_SEEDS = [
  "jazz", "soul", "funk", "folk", "rock", "blues", "acoustic", "quartet",
  "trio", "sessions", "midnight", "groove", "guitar", "piano", "brass",
  "rhythm", "dub", "synth", "ambient", "indie", "bossa", "fusion",
  "orchestra", "echo", "horizon", "velvet", "electric", "moon", "sun", "river"
];

const NOVELTY_FILTER_RE = /(national anthem|karaoke|lullaby|ringtone|sound effects|backing track|tribute to|\-\s*single$|\-\s*ep$)/i;

// Last-resort real vinyl vault (with authentic MusicBrainz Release-Group IDs across all 6 continents)
// Used ONLY if MusicBrainz, iTunes, AND Deezer are all unreachable or return 0 strict matches.
const KISSA_SAFETY_VAULT = [
  { id: "64d6d165-1b3a-3f98-8b27-d77e2d6e7b30", title: "For You", artist: "Tatsuro Yamashita", countryCode: "JP", year: "1982", genre: "city pop / funk / boogie" },
  { id: "a3f53a45-5b5a-31e4-927b-4191be9e5b27", title: "Mint Jams", artist: "Casiopea", countryCode: "JP", year: "1982", genre: "jazz fusion / funk" },
  { id: "90a7a4f7-5b6d-38d5-8c05-3e1c9d4d2c71", title: "Through the Looking Glass", artist: "Midori Takada", countryCode: "JP", year: "1983", genre: "ambient / minimalism / percussion" },
  { id: "8424d09e-959d-3d95-92b7-4c362e78b73e", title: "Timely!!", artist: "Anri", countryCode: "JP", year: "1983", genre: "city pop / synth-pop" },
  { id: "1c764c30-074e-33db-a5c7-470c702b4f21", title: "Scenery", artist: "Ryo Fukui", countryCode: "JP", year: "1976", genre: "jazz / hard bop" },
  { id: "43f58f51-6e3f-3447-b730-3d827e30bc8f", title: "Cat", artist: "Hiroshi Suzuki", countryCode: "JP", year: "1975", genre: "jazz / jazz fusion" },
  { id: "f1215e9d-606c-3b09-9d51-e6fc80c0d3ad", title: "A Tábua de Esmeralda", artist: "Jorge Ben", countryCode: "BR", year: "1974", genre: "mpb / samba rock / funk" },
  { id: "9f7d7677-f844-39e4-bd4e-2e8e8b651153", title: "Clube da Esquina", artist: "Milton Nascimento & Lô Borges", countryCode: "BR", year: "1972", genre: "mpb / psychedelic folk" },
  { id: "c1b29927-4468-3ef2-8b91-a21c3406d1a4", title: "Arthur Verocai", artist: "Arthur Verocai", countryCode: "BR", year: "1972", genre: "mpb / jazz / orchestral soul" },
  { id: "2c7f232c-51cc-3f02-a3e8-1d75c0635d93", title: "Racional, Vol. 1", artist: "Tim Maia", countryCode: "BR", year: "1975", genre: "soul / funk / mpb" },
  { id: "789982c0-74eb-3a2d-8851-e4b60b6cb2f2", title: "Mulatu of Ethiopia", artist: "Mulatu Astatke", countryCode: "ET", year: "1972", genre: "ethio-jazz / funk" },
  { id: "e3b9731b-3a94-39db-bb34-000a08414592", title: "Hailu Mergia & His Classical Instrument", artist: "Hailu Mergia", countryCode: "ET", year: "1985", genre: "ethio-jazz / synth / accordion" },
  { id: "3ef7f418-88f4-319f-b863-50dc34729992", title: "Ágætis byrjun", artist: "Sigur Rós", countryCode: "IS", year: "1999", genre: "post-rock / ambient" },
  { id: "c5b92074-d00d-3a6a-a18a-5d06d0779b5b", title: "Surprise Surprise", artist: "Mezzoforte", countryCode: "IS", year: "1982", genre: "jazz fusion / funk" },
  { id: "6921495b-c858-34fb-9214-272eb69f0628", title: "King Tubbys Meets Rockers Uptown", artist: "Augustus Pablo", countryCode: "JM", year: "1976", genre: "dub / reggae" },
  { id: "7df54006-7827-35b1-9f35-b29b4a772a90", title: "Super Ape", artist: "The Upsetters", countryCode: "JM", year: "1976", genre: "dub / reggae" },
  { id: "620d4269-6e45-3724-8e62-12c2bb0dc563", title: "Zombie", artist: "Fela Kuti & Africa 70", countryCode: "NG", year: "1976", genre: "afrobeat / funk / jazz" },
  { id: "2c7c8ef4-b9d8-3071-8c80-f82623c1089d", title: "Talking Timbuktu", artist: "Ali Farka Touré", countryCode: "ML", year: "1994", genre: "desert blues / folk / world" },
  { id: "d17f08b9-8f7a-32f2-b01f-d0e996b5cc87", title: "Buena Vista Social Club", artist: "Buena Vista Social Club", countryCode: "CU", year: "1997", genre: "son cubano / latin / jazz" },
  { id: "0f9366a9-9f64-322c-a6bb-e3083380d7e3", title: "Moon Safari", artist: "Air", countryCode: "FR", year: "1998", genre: "electronic / downtempo / ambient" },
  { id: "b6770a5c-c200-3cc5-a8b0-a9103f14a8fb", title: "Trans-Europe Express", artist: "Kraftwerk", countryCode: "DE", year: "1977", genre: "electronic / synth-pop" },
  { id: "1dc4c347-a1db-32aa-b14f-bc9cc507b843", title: "Kind of Blue", artist: "Miles Davis", countryCode: "US", year: "1959", genre: "jazz / modal jazz" },
  { id: "0b134572-4a8e-3c33-8257-68482f2d2c9e", title: "Blue Lines", artist: "Massive Attack", countryCode: "GB", year: "1991", genre: "trip-hop / electronic / soul" },
  { id: "97977234-9b3c-3e0e-a76f-f1d002f32f24", title: "Currents", artist: "Tame Impala", countryCode: "AU", year: "2015", genre: "psychedelic pop / rock / indie" },
  { id: "5c2d2520-9549-33e7-a702-98e53057d6e4", title: "Astral Weeks", artist: "Van Morrison", countryCode: "IE", year: "1968", genre: "folk / soul / jazz" },
  { id: "95eb3d66-6375-30d8-8f06-475e424423b0", title: "Jazz på svenska", artist: "Jan Johansson", countryCode: "SE", year: "1964", genre: "jazz / folk" },
  { id: "07b28f0d-19b8-3832-a540-2648f85f2f95", title: "Anadolu Pop", artist: "Barış Manço", countryCode: "TR", year: "1975", genre: "anatolian rock / psychedelic / folk" },
  { id: "e6580594-942c-3d48-90b5-d6502d201b2f", title: "Artaud", artist: "Pescado Rabioso", countryCode: "AR", year: "1973", genre: "rock / psychedelic folk" },
  { id: "65a0b3a4-d28a-3829-a086-76a8c0e4c640", title: "The Rise and Fall of Paramount Records", artist: "Various", countryCode: "US", year: "1952", genre: "blues / jazz" },
  { id: "0c1759d2-932b-3dc2-9829-d028c1f06980", title: "Music Has the Right to Children", artist: "Boards of Canada", countryCode: "GB", year: "1998", genre: "electronic / ambient / idm" },
  { id: "40a0e0e0-d275-37f3-8994-b20bc54c1999", title: "Highlife Time", artist: "Ebo Taylor", countryCode: "GH", year: "1977", genre: "highlife / afrobeat / funk" },
  { id: "a91d2b11-5658-384c-8d95-21e9b9711109", title: "Yat-Kha", artist: "Huun-Huur-Tu", countryCode: "MN", year: "1999", genre: "folk / world / traditional" }
];

function countryCodeToFlag(code) {
  if (!code || code.length !== 2) return "🌍";
  const upper = code.toUpperCase();
  return String.fromCodePoint(...[...upper].map(c => 127397 + c.charCodeAt(0)));
}

// Cover art URL for a record. Backup-catalog records carry their own cover; archive records have none.
function getCoverUrl(rec, size = 500) {
  if (rec.coverUrl) return rec.coverUrl;
  if (rec.source === "archive") return "";
  return `https://coverartarchive.org/release-group/${rec.id}/front-${size}`;
}

function parseCoords(coordsStr) {
  if (!coordsStr) return null;
  const m = coordsStr.match(/LAT\s+([\d.]+)°([NS])\s+•\s+LNG\s+([\d.]+)°([EW])/);
  if (!m) return null;
  const lat = (m[2] === "S" ? -1 : 1) * parseFloat(m[1]);
  const lng = (m[4] === "W" ? -1 : 1) * parseFloat(m[3]);
  return { lat, lng };
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function formatDuration(ms) {
  if (!ms || Number.isNaN(ms)) return "—";
  const totalSec = Math.round(ms / 1000);
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

function formatSeconds(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

// Persistent 24h LRU cache
function loadPersistentCache(storageKey) {
  const map = new Map();
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return map;
    const parsed = JSON.parse(raw);
    const now = Date.now();
    if (Array.isArray(parsed)) {
      parsed.forEach(([key, val]) => {
        if (val && typeof val.ts === "number" && now - val.ts < CACHE_TTL_MS) {
          map.set(key, val);
        }
      });
    }
  } catch (e) {}
  return map;
}

function savePersistentCache(storageKey, map, maxEntries) {
  try {
    const entries = [...map.entries()];
    const trimmed = entries.length > maxEntries ? entries.slice(entries.length - maxEntries) : entries;
    if (trimmed.length !== entries.length) {
      map.clear();
      trimmed.forEach(([k, v]) => map.set(k, v));
    }
    localStorage.setItem(storageKey, JSON.stringify(trimmed));
  } catch (e) {}
}

function loadCrateFromStorage() {
  try {
    const raw = localStorage.getItem(CRATE_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

// State
let currentRecord = null;
let isSpinning = false;
let audioEnabled = true;
let sharedAudioCtx = null;

let globeAngle = 0;
let globeSpeed = 0.008;
let lockedPin = null;
let pulsePhase = 0;

let lastApiCallTimestamp = 0;
let mbRequestQueue = Promise.resolve();
let mbCooldownUntil = 0;
let jsonpCounter = 0;
let coverRequestId = 0;
let previewRequestId = 0;
let previewAbortController = null;
let toastTimer = null;
let clearCrateArmed = false;

const artistListCache = loadPersistentCache(MB_ARTIST_CACHE_KEY);
const artistAlbumsCache = loadPersistentCache(MB_ALBUM_CACHE_KEY);
const artistCountCache = loadPersistentCache(MB_COUNT_CACHE_KEY);
const tracklistCache = new Map();
const sessionSeenIds = new Set();
let recentSpins = [];
let savedCrate = loadCrateFromStorage();

// DOM references
const countryLetterSelect = document.getElementById("countryLetterSelect");
const countrySelect = document.getElementById("countrySelect");
const artistLetterSelect = document.getElementById("artistLetterSelect");
const regionSelect = document.getElementById("regionSelect");
const decadeSelect = document.getElementById("decadeSelect");
const genreSelect = document.getElementById("genreSelect");
const matchCounter = document.getElementById("matchCounter");
const shareFilterBtn = document.getElementById("shareFilterBtn");
const resetFiltersBtn = document.getElementById("resetFiltersBtn");
const alertRetryBtn = document.getElementById("alertRetryBtn");
const alertResetBtn = document.getElementById("alertResetBtn");

const driftBtn = document.getElementById("driftBtn");
const driftBtnLabel = document.getElementById("driftBtnLabel");
const vinylDisc = document.getElementById("vinylDisc");
const tonearm = document.getElementById("tonearm");
const globeCanvas = document.getElementById("globeCanvas");
const ctx = globeCanvas.getContext("2d");
const deckStatusDot = document.getElementById("deckStatusDot");
const deckCoordsReadout = document.getElementById("deckCoordsReadout");
const rpmReadout = document.getElementById("rpmReadout");

const resultsSection = document.getElementById("resultsSection");
const emptyPromptState = document.getElementById("emptyPromptState");
const loadingState = document.getElementById("loadingState");
const loadingTitle = document.getElementById("loadingTitle");
const loadingSub = document.getElementById("loadingSub");
const noMatchAlert = document.getElementById("noMatchAlert");
const alertHeading = document.getElementById("alertHeading");
const alertMessage = document.getElementById("alertMessage");
const albumCard = document.getElementById("albumCard");

const previewAudioBox = document.getElementById("previewAudioBox");
const previewPlayBtn = document.getElementById("previewPlayBtn");
const previewTrackName = document.getElementById("previewTrackName");
const previewTimeLabel = document.getElementById("previewTimeLabel");
const previewProgressTrack = document.getElementById("previewProgressTrack");
const previewProgressFill = document.getElementById("previewProgressFill");
const previewAudioEl = document.getElementById("previewAudioEl");
const eqBars = document.getElementById("eqBars");

const tracklistSection = document.getElementById("tracklistSection");
const tracklistMeta = document.getElementById("tracklistMeta");
const tracklistItems = document.getElementById("tracklistItems");
const tracklistToggleBtn = document.getElementById("tracklistToggleBtn");
const tracklistBtnLabel = document.getElementById("tracklistBtnLabel");

const saveCrateBtn = document.getElementById("saveCrateBtn");
const saveCrateLabel = document.getElementById("saveCrateLabel");
const shareRecordBtn = document.getElementById("shareRecordBtn");
const shareRecordLabel = document.getElementById("shareRecordLabel");

const recentSpinsWrap = document.getElementById("recentSpinsWrap");
const recentSpinsStrip = document.getElementById("recentSpinsStrip");

const audioToggleBtn = document.getElementById("audioToggleBtn");
const audioIcon = document.getElementById("audioIcon");

const crateToggleBtn = document.getElementById("crateToggleBtn");
const crateCountBadge = document.getElementById("crateCountBadge");
const crateBackdrop = document.getElementById("crateBackdrop");
const crateDrawer = document.getElementById("crateDrawer");
const crateCloseBtn = document.getElementById("crateCloseBtn");
const crateEmptyState = document.getElementById("crateEmptyState");
const crateList = document.getElementById("crateList");
const crateFooter = document.getElementById("crateFooter");
const exportCrateBtn = document.getElementById("exportCrateBtn");
const clearCrateBtn = document.getElementById("clearCrateBtn");
const filtersToggleBtn = document.getElementById("filtersToggleBtn");
const filtersTray = document.getElementById("filtersTray");
const activeFilterCount = document.getElementById("activeFilterCount");
const toastEl = document.getElementById("toastEl");

function updateActiveFilterBadge() {
  if (!activeFilterCount) return;
  let count = 0;
  if (regionSelect.value !== "ALL") count++;
  if (countryLetterSelect.value !== "ALL") count++;
  if (countrySelect.value !== "ALL") count++;
  if (artistLetterSelect.value !== "ALL") count++;
  if (decadeSelect.value !== "ALL") count++;
  if (genreSelect.value !== "ALL") count++;
  activeFilterCount.textContent = String(count);
  activeFilterCount.classList.toggle("hidden", count === 0);
}

// HiDPI globe setup (144x144)
function setupHiDPIGlobe() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  globeCanvas.width = 144 * dpr;
  globeCanvas.height = 144 * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function showToast(msg) {
  if (!toastEl) return;
  clearTimeout(toastTimer);
  toastEl.textContent = msg;
  toastEl.classList.remove("hidden");
  toastTimer = setTimeout(() => {
    toastEl.classList.add("hidden");
  }, 2400);
}

// Crate management
function persistCrate() {
  try {
    localStorage.setItem(CRATE_STORAGE_KEY, JSON.stringify(savedCrate));
  } catch (e) {}
}

function isInCrate(recordId) {
  return savedCrate.some(item => item.id === recordId);
}

function updateSaveButtonUI() {
  if (!currentRecord) return;
  const saved = isInCrate(currentRecord.id);
  saveCrateBtn.classList.toggle("saved", saved);
  saveCrateLabel.textContent = saved ? "In Crate" : "Save to Crate";
}

function toggleCurrentInCrate() {
  if (!currentRecord) return;
  if (isInCrate(currentRecord.id)) {
    savedCrate = savedCrate.filter(item => item.id !== currentRecord.id);
    showToast(`Removed "${currentRecord.title}" from Crate`);
  } else {
    savedCrate.unshift(currentRecord);
    if (savedCrate.length > 60) savedCrate.pop();
    showToast(`Saved "${currentRecord.title}" to Crate`);
  }
  persistCrate();
  updateSaveButtonUI();
  renderCrateDrawer();
}

function renderCrateDrawer() {
  crateCountBadge.textContent = String(savedCrate.length);

  if (savedCrate.length === 0) {
    crateEmptyState.classList.remove("hidden");
    crateList.innerHTML = "";
    crateFooter.classList.add("hidden");
    return;
  }

  crateEmptyState.classList.add("hidden");
  crateFooter.classList.remove("hidden");
  crateList.innerHTML = "";

  savedCrate.forEach(item => {
    const row = document.createElement("div");
    row.className = "crate-item";

    const mainBtn = document.createElement("button");
    mainBtn.type = "button";
    mainBtn.className = "crate-item-main";
    mainBtn.title = `Place "${item.title}" onto the turntable`;

    const art = document.createElement("div");
    art.className = "crate-item-art";
    art.style.background = `linear-gradient(135deg, ${item.palette[0]} 0%, ${item.palette[1]} 100%)`;
    art.textContent = item.flag;

    const img = document.createElement("img");
    img.src = getCoverUrl(item, 250);
    img.alt = "";
    img.loading = "lazy";
    img.onerror = () => img.remove();
    art.appendChild(img);

    const info = document.createElement("div");
    info.className = "crate-item-info";

    const title = document.createElement("div");
    title.className = "crate-item-title";
    title.textContent = item.title;

    const sub = document.createElement("div");
    sub.className = "crate-item-sub";
    sub.textContent = item.artist;

    const meta = document.createElement("div");
    meta.className = "crate-item-meta";
    meta.textContent = `${item.flag} ${item.country} · ${item.year}`;

    info.appendChild(title);
    info.appendChild(sub);
    info.appendChild(meta);

    mainBtn.appendChild(art);
    mainBtn.appendChild(info);

    mainBtn.addEventListener("click", () => {
      closeCrateDrawer();
      if (isSpinning) return;
      noMatchAlert.classList.add("hidden");
      emptyPromptState.classList.add("hidden");
      currentRecord = item;
      playNeedleSound("drop");
      displayRecord(item, true);
    });

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "crate-remove-btn";
    removeBtn.title = "Remove from crate";
    removeBtn.setAttribute("aria-label", `Remove ${item.title} from crate`);
    removeBtn.textContent = "✕";
    removeBtn.addEventListener("click", () => {
      savedCrate = savedCrate.filter(x => x.id !== item.id);
      persistCrate();
      updateSaveButtonUI();
      renderCrateDrawer();
    });

    row.appendChild(mainBtn);
    row.appendChild(removeBtn);
    crateList.appendChild(row);
  });
}

function openCrateDrawer() {
  clearCrateArmed = false;
  clearCrateBtn.textContent = "Clear All";
  crateBackdrop.classList.remove("hidden");
  crateDrawer.classList.add("open");
  crateDrawer.setAttribute("aria-hidden", "false");
  crateToggleBtn.setAttribute("aria-expanded", "true");
}

function closeCrateDrawer() {
  crateBackdrop.classList.add("hidden");
  crateDrawer.classList.remove("open");
  crateDrawer.setAttribute("aria-hidden", "true");
  crateToggleBtn.setAttribute("aria-expanded", "false");
}

function setDeckStatus(mode, coordsText, rpmText) {
  deckStatusDot.classList.remove("active", "playing");
  if (mode === "active") deckStatusDot.classList.add("active");
  if (mode === "playing") deckStatusDot.classList.add("playing");
  deckCoordsReadout.textContent = coordsText;
  if (rpmText) rpmReadout.textContent = rpmText;
}

// URL parameters
function buildFilterUrlParams() {
  const params = new URLSearchParams();
  if (regionSelect.value !== "ALL") params.set("region", regionSelect.value);
  if (countryLetterSelect.value !== "ALL") params.set("cletter", countryLetterSelect.value);
  if (countrySelect.value !== "ALL") params.set("country", countrySelect.value);
  if (artistLetterSelect.value !== "ALL") params.set("aletter", artistLetterSelect.value);
  if (decadeSelect.value !== "ALL") params.set("decade", decadeSelect.value);
  if (genreSelect.value !== "ALL") params.set("genre", genreSelect.value);
  return params;
}

function syncUrlParams(albumRecord = null) {
  const params = buildFilterUrlParams();
  if (albumRecord && albumRecord.id) {
    if (albumRecord.source === "itunes" && albumRecord.itunesCollectionId) {
      params.set("itunes", String(albumRecord.itunesCollectionId));
    } else if (albumRecord.source === "deezer" && albumRecord.deezerAlbumId) {
      params.set("deezer", String(albumRecord.deezerAlbumId));
    } else if (albumRecord.source === "archive") {
      // Archive picks have no direct-link ID; the link keeps the current filters only.
    } else {
      params.set("album", albumRecord.id);
    }
    if (albumRecord.countryCode) {
      params.set("cc", albumRecord.countryCode);
    }
  }
  const queryString = params.toString();
  const newUrl = queryString ? `${window.location.pathname}?${queryString}` : window.location.pathname;
  window.history.replaceState({}, "", newUrl);
}

function setSelectIfValid(selectEl, val) {
  if (!val) return false;
  const exists = [...selectEl.options].some(opt => opt.value === val);
  if (exists) {
    selectEl.value = val;
    return true;
  }
  return false;
}

async function loadSharedAlbumById(rgId, countryCodeHint) {
  isSpinning = true;
  driftBtn.disabled = true;
  driftBtnLabel.textContent = "Cueing…";
  emptyPromptState.classList.add("hidden");
  noMatchAlert.classList.add("hidden");
  albumCard.classList.add("hidden");
  loadingState.classList.remove("hidden");
  loadingTitle.textContent = "Pulling Shared Pressing...";
  loadingSub.textContent = "Fetching release metadata from MusicBrainz...";
  vinylDisc.classList.add("spinning");
  tonearm.classList.add("engaged");
  globeSpeed = 0.085;
  setDeckStatus("active", "LOADING SHARED PRESSING...", "45 RPM · CUE");

  try {
    const url = `https://musicbrainz.org/ws/2/release-group/${encodeURIComponent(rgId)}?inc=artist-credits+tags&fmt=json`;
    const rg = await politeMusicBrainzFetch(url);

    const artistCredit = (rg["artist-credit"] && rg["artist-credit"][0]) || null;
    const artistName = artistCredit?.name || artistCredit?.artist?.name || "Unknown Artist";
    const countryObj = COUNTRIES.find(c => c.code === (countryCodeHint || "").toUpperCase()) ||
      COUNTRIES.find(c => c.code === (artistCredit?.artist?.country || "").toUpperCase()) ||
      { code: "UN", name: "Global", region: "Worldwide", coords: "LAT 0.00°N • LNG 0.00°E" };

    const releaseDate = rg["first-release-date"] || "Unknown Year";
    const releaseYear = releaseDate.slice(0, 4) || "—";
    const rgTags = (rg.tags || [])
      .sort((a, b) => (b.count || 0) - (a.count || 0))
      .slice(0, 3)
      .map(t => t.name);

    const palette = SLEEVE_PALETTES[Math.floor(Math.random() * SLEEVE_PALETTES.length)];
    const flag = countryCodeToFlag(countryObj.code);

    const recordObj = {
      id: rg.id,
      title: rg.title,
      artist: artistName,
      country: countryObj.name,
      countryCode: countryObj.code,
      flag,
      region: countryObj.region,
      year: releaseYear,
      genre: rgTags.length > 0 ? rgTags.join(" / ") : "Studio Album",
      coords: countryObj.coords,
      palette,
      archiveTotal: "Direct Link",
      notes: `Shared Record Drift pressing — "${rg.title}" by ${artistName} (${countryObj.name}).`
    };

    stopSpinner();
    currentRecord = recordObj;
    displayRecord(recordObj, true);
  } catch (err) {
    stopSpinner();
    showStrictError(
      "Could Not Load Shared Pressing",
      "MusicBrainz didn't return that release right now. Hit Drop Needle to spin a fresh discovery."
    );
  }
}

async function loadSharedItunesAlbum(collectionId, countryCodeHint) {
  isSpinning = true;
  driftBtn.disabled = true;
  driftBtnLabel.textContent = "Cueing…";
  emptyPromptState.classList.add("hidden");
  noMatchAlert.classList.add("hidden");
  albumCard.classList.add("hidden");
  loadingState.classList.remove("hidden");
  loadingTitle.textContent = "Pulling Shared Pressing...";
  loadingSub.textContent = "Fetching release metadata from iTunes catalog...";
  vinylDisc.classList.add("spinning");
  tonearm.classList.add("engaged");
  globeSpeed = 0.085;
  setDeckStatus("active", "LOADING SHARED PRESSING...", "45 RPM · CUE");

  try {
    const respData = await fetchItunesJson(
      `https://itunes.apple.com/lookup?id=${encodeURIComponent(collectionId)}&entity=album`,
      9000
    );
    const data = respData;
    const album = (data.results || []).find(r => r.wrapperType === "collection") || data.results?.[0];
    if (!album) throw new Error("Album not found");

    const countryObj = COUNTRIES.find(c => c.code === (countryCodeHint || "").toUpperCase()) ||
      { code: "UN", name: "Global", region: "Worldwide", coords: "LAT 0.00°N • LNG 0.00°E" };

    const recordObj = buildItunesRecordObj(album, countryObj, "Direct Link");
    stopSpinner();
    currentRecord = recordObj;
    displayRecord(recordObj, true);
  } catch (err) {
    stopSpinner();
    showStrictError(
      "Could Not Load Shared Pressing",
      "That shared album link couldn't be loaded right now. Hit Drop Needle to spin a fresh discovery."
    );
  }
}

async function loadSharedDeezerAlbum(albumId, countryCodeHint) {
  isSpinning = true;
  driftBtn.disabled = true;
  driftBtnLabel.textContent = "Cueing…";
  emptyPromptState.classList.add("hidden");
  noMatchAlert.classList.add("hidden");
  albumCard.classList.add("hidden");
  loadingState.classList.remove("hidden");
  loadingTitle.textContent = "Pulling Shared Pressing...";
  loadingSub.textContent = "Fetching release metadata from Deezer catalog...";
  vinylDisc.classList.add("spinning");
  tonearm.classList.add("engaged");
  globeSpeed = 0.085;
  setDeckStatus("active", "LOADING SHARED PRESSING...", "45 RPM · CUE");

  try {
    const album = await jsonpRequest(
      `https://api.deezer.com/album/${encodeURIComponent(albumId)}?output=jsonp`,
      "callback",
      8500
    );
    if (!album || !album.id) throw new Error("Deezer album not found");

    const countryObj = COUNTRIES.find(c => c.code === (countryCodeHint || "").toUpperCase()) ||
      { code: "UN", name: "Global", region: "Worldwide", coords: "LAT 0.00°N • LNG 0.00°E" };

    const recordObj = buildDeezerRecordObj(album, countryObj);
    recordObj.year = (album.release_date || "").slice(0, 4) || "—";
    recordObj.archiveTotal = "Direct Link";
    stopSpinner();
    currentRecord = recordObj;
    displayRecord(recordObj, true);
  } catch (err) {
    stopSpinner();
    showStrictError(
      "Could Not Load Shared Pressing",
      "That shared album link couldn't be loaded right now. Hit Drop Needle to spin a fresh discovery."
    );
  }
}

function applyUrlParamsOnLoad() {
  const params = new URLSearchParams(window.location.search);
  const sharedAlbumId = params.get("album");
  const sharedItunesId = params.get("itunes");
  const sharedDeezerId = params.get("deezer");
  const ccHint = params.get("cc");
  let hasFilters = false;

  if (setSelectIfValid(regionSelect, params.get("region"))) hasFilters = true;
  if (setSelectIfValid(countryLetterSelect, params.get("cletter")?.toUpperCase())) hasFilters = true;

  populateCountryDropdown(true);

  if (setSelectIfValid(countrySelect, params.get("country")?.toUpperCase())) hasFilters = true;
  if (setSelectIfValid(artistLetterSelect, params.get("aletter")?.toUpperCase())) hasFilters = true;
  if (setSelectIfValid(decadeSelect, params.get("decade"))) hasFilters = true;
  if (setSelectIfValid(genreSelect, params.get("genre"))) hasFilters = true;

  const isDirectAlbumLink = Boolean(sharedAlbumId || sharedItunesId || sharedDeezerId);
  updateEligibilityStatus(isDirectAlbumLink);

  if (sharedAlbumId) {
    setTimeout(() => loadSharedAlbumById(sharedAlbumId, ccHint), 120);
  } else if (sharedItunesId) {
    setTimeout(() => loadSharedItunesAlbum(sharedItunesId, ccHint), 120);
  } else if (sharedDeezerId) {
    setTimeout(() => loadSharedDeezerAlbum(sharedDeezerId, ccHint), 120);
  } else if (hasFilters) {
    setTimeout(() => triggerDrift(), 250);
  }
}

// Filters
function initFilters() {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  letters.forEach(letter => {
    const opt1 = document.createElement("option");
    opt1.value = letter;
    opt1.textContent = letter;
    countryLetterSelect.appendChild(opt1);

    const opt2 = document.createElement("option");
    opt2.value = letter;
    opt2.textContent = letter;
    artistLetterSelect.appendChild(opt2);
  });

  const regions = [...new Set(COUNTRIES.map(c => c.region))].sort();
  regions.forEach(r => {
    const opt = document.createElement("option");
    opt.value = r;
    opt.textContent = r;
    regionSelect.appendChild(opt);
  });

  populateCountryDropdown(true);
}

function getEligibleCountries() {
  const cLetter = countryLetterSelect.value;
  const region = regionSelect.value;

  return COUNTRIES.filter(c => {
    const firstChar = c.name.trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "").charAt(0).toUpperCase();
    if (cLetter !== "ALL" && firstChar !== cLetter) return false;
    if (region !== "ALL" && c.region !== region) return false;
    return true;
  });
}

function populateCountryDropdown(skipUrlSync = false) {
  const previousValue = countrySelect.value;
  const eligible = getEligibleCountries();

  countrySelect.innerHTML = `<option value="ALL">Any Country (${eligible.length})</option>`;
  eligible.forEach(c => {
    const opt = document.createElement("option");
    opt.value = c.code;
    opt.textContent = `${countryCodeToFlag(c.code)} ${c.name}`;
    countrySelect.appendChild(opt);
  });

  if (eligible.some(c => c.code === previousValue)) {
    countrySelect.value = previousValue;
  } else {
    countrySelect.value = "ALL";
  }

  updateEligibilityStatus(skipUrlSync);
}

function updateEligibilityStatus(skipUrlSync = false) {
  const eligible = getEligibleCountries();
  if (eligible.length === 0) {
    matchCounter.textContent = "0 Eligible Countries";
    matchCounter.classList.add("zero-matches");
  } else if (countrySelect.value !== "ALL") {
    const chosen = eligible.find(c => c.code === countrySelect.value);
    matchCounter.textContent = `Locked: ${chosen.name}`;
    matchCounter.classList.remove("zero-matches");
  } else {
    matchCounter.textContent = `${eligible.length} Countries`;
    matchCounter.classList.remove("zero-matches");
  }
  if (skipUrlSync !== true) {
    syncUrlParams();
  }
  updateActiveFilterBadge();
}

// Reused warm analog Web Audio synthesizer
function getAudioContext() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === "suspended") {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

function playNeedleSound(type = "drop") {
  if (!audioEnabled) return;
  try {
    const audioCtx = getAudioContext();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    if (type === "error") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(155, now);
      osc.frequency.exponentialRampToValueAtTime(88, now + 0.24);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
    } else if (type === "lock") {
      // Warm Rhodes-like chime
      osc.type = "sine";
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.16);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    } else {
      // Subtle low analog needle set-down thump
      osc.type = "sine";
      osc.frequency.setValueAtTime(185, now);
      osc.frequency.exponentialRampToValueAtTime(72, now + 0.12);
      gain.gain.setValueAtTime(0.11, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    }

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.28);
  } catch (e) {}
}

// Architectural Ink-on-Paper Coordinate Globe Spindle
function renderGlobeLoop() {
  const size = 144;
  const cx = size / 2;
  const cy = size / 2;
  const radius = 64;

  ctx.clearRect(0, 0, size, size);

  // Warm archival paper sphere
  const grad = ctx.createRadialGradient(cx - 20, cy - 20, 8, cx, cy, radius);
  grad.addColorStop(0, "#ffffff");
  grad.addColorStop(0.65, "#f2efe9");
  grad.addColorStop(1, "#e2dfd7");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.clip();

  // Latitude graticules
  ctx.lineWidth = 0.9;
  [-0.6, -0.3, 0, 0.3, 0.6].forEach(lat => {
    const y = cy + lat * radius;
    const halfWidth = Math.sqrt(Math.max(0, radius * radius - (lat * radius) ** 2));
    ctx.strokeStyle = lat === 0 ? "rgba(17, 17, 16, 0.34)" : "rgba(17, 17, 16, 0.14)";
    ctx.beginPath();
    ctx.moveTo(cx - halfWidth, y);
    ctx.lineTo(cx + halfWidth, y);
    ctx.stroke();
  });

  // Longitude meridians
  for (let i = 0; i < 6; i++) {
    const angle = globeAngle + (i * Math.PI) / 6;
    const rx = Math.cos(angle) * radius;
    ctx.strokeStyle = i === 0 ? "rgba(17, 17, 16, 0.34)" : "rgba(17, 17, 16, 0.14)";
    ctx.beginPath();
    ctx.ellipse(cx, cy, Math.abs(rx), radius, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Vivid signal-orange pin at target country lat/lng
  if (lockedPin) {
    const latRad = (lockedPin.lat * Math.PI) / 180;
    const lngRad = (lockedPin.lng * Math.PI) / 180;
    const relLng = lngRad + globeAngle;
    const cosLat = Math.cos(latRad);
    const z = cosLat * Math.cos(relLng);

    if (z > -0.15) {
      const px = cx + radius * cosLat * Math.sin(relLng);
      const py = cy - radius * Math.sin(latRad);
      const vis = Math.min(1, (z + 0.15) * 1.4);

      const pulseR = 4.5 + ((pulsePhase % 1) * 15);
      const pulseAlpha = (1 - (pulsePhase % 1)) * 0.75 * vis;
      ctx.strokeStyle = `rgba(232, 65, 24, ${pulseAlpha.toFixed(3)})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(px, py, pulseR, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = `rgba(232, 65, 24, ${vis.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(px, py, 4.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = `rgba(255, 255, 255, ${vis.toFixed(3)})`;
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
  }

  ctx.restore();

  // Crisp ink border
  ctx.strokeStyle = "rgba(17, 17, 16, 0.25)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.stroke();

  if (lockedPin && !isSpinning) {
    const targetAngle = -((lockedPin.lng * Math.PI) / 180);
    const diff = Math.atan2(Math.sin(targetAngle - globeAngle), Math.cos(targetAngle - globeAngle));
    globeAngle += diff * 0.045;
  } else {
    globeAngle += globeSpeed;
  }

  pulsePhase += 0.015;
  requestAnimationFrame(renderGlobeLoop);
}

// Resilient API layer
async function fetchWithTimeout(url, options = {}, timeoutMs = 8500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

// CORS-proof JSONP loader for iOS Safari / Android mobile browsers (iTunes & Deezer officially support JSONP)
function jsonpRequest(url, callbackParam = "callback", timeoutMs = 8500) {
  return new Promise((resolve, reject) => {
    const cbName = `__rdJsonp_${++jsonpCounter}_${Date.now()}`;
    const sep = url.includes("?") ? "&" : "?";
    const script = document.createElement("script");
    let settled = false;

    const cleanup = () => {
      if (script.parentNode) script.parentNode.removeChild(script);
      try {
        delete window[cbName];
      } catch (e) {
        window[cbName] = undefined;
      }
    };

    const timer = setTimeout(() => {
      if (settled) return;
      settled = true;
      cleanup();
      reject(new Error("JSONP request timed out"));
    }, timeoutMs);

    window[cbName] = data => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      cleanup();
      resolve(data);
    };

    script.onerror = () => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      cleanup();
      reject(new Error("JSONP script load failed"));
    };

    script.async = true;
    script.src = `${url}${sep}${callbackParam}=${cbName}`;
    document.head.appendChild(script);
  });
}

// Fetch iTunes JSON with automatic JSONP fallback (fixes iOS Safari CORS failures on mobile)
async function fetchItunesJson(url, timeoutMs = 8500) {
  try {
    const resp = await fetchWithTimeout(url, {}, timeoutMs);
    if (resp.ok) {
      return await resp.json();
    }
  } catch (e) {
    // Fall through to JSONP (mobile Safari CORS block or redirect error)
  }
  return jsonpRequest(url, "callback", timeoutMs);
}

// Serialized CORS-safe MusicBrainz queue (simple Accept header only, strict 1.2s spacing)
function politeMusicBrainzFetch(url, attempt = 0) {
  const run = async () => {
    const minGap = 1200;
    const now = Date.now();
    const elapsed = now - lastApiCallTimestamp;
    if (elapsed < minGap) {
      await new Promise(resolve => setTimeout(resolve, minGap - elapsed));
    }
    lastApiCallTimestamp = Date.now();

    const response = await fetchWithTimeout(url, {
      headers: { "Accept": "application/json" }
    }, 9500);

    if (response.status === 503 || response.status === 429) {
      if (attempt < 1) {
        const backoffMs = 1800 + Math.floor(Math.random() * 400);
        if (!loadingState.classList.contains("hidden")) {
          loadingSub.textContent = `MusicBrainz busy — retrying smoothly in ${(backoffMs / 1000).toFixed(1)}s...`;
        }
        await new Promise(resolve => setTimeout(resolve, backoffMs));
        lastApiCallTimestamp = Date.now();
        const retryResp = await fetchWithTimeout(url, {
          headers: { "Accept": "application/json" }
        }, 9500);
        if (!retryResp.ok) {
          throw new Error(`MusicBrainz HTTP ${retryResp.status}`);
        }
        return retryResp.json();
      }
      throw new Error(`MusicBrainz HTTP ${response.status}`);
    }

    if (!response.ok) {
      throw new Error(`MusicBrainz HTTP ${response.status}`);
    }
    return response.json();
  };

  const queued = mbRequestQueue.then(run, run);
  mbRequestQueue = queued.catch(() => {});
  return queued;
}

// Automatic iTunes Storefront Backup Catalog
function buildItunesRecordObj(album, countryObj, poolLabel = "iTunes Backup") {
  const releaseYear = (album.releaseDate || "").slice(0, 4) || "—";
  const coverUrl = album.artworkUrl100
    ? album.artworkUrl100.replace("100x100bb", "600x600bb")
    : "";
  const palette = SLEEVE_PALETTES[Math.floor(Math.random() * SLEEVE_PALETTES.length)];
  const flag = countryCodeToFlag(countryObj.code);
  const collectionId = album.collectionId;

  return {
    id: `itunes-${collectionId}`,
    source: "itunes",
    itunesCollectionId: collectionId,
    externalUrl: album.collectionViewUrl || null,
    coverUrl,
    title: album.collectionName || "Untitled Album",
    artist: album.artistName || "Unknown Artist",
    country: countryObj.name,
    countryCode: countryObj.code,
    flag,
    region: countryObj.region,
    year: releaseYear,
    genre: album.primaryGenreName || (genreSelect.value !== "ALL" ? genreSelect.value : "Studio Album"),
    coords: countryObj.coords,
    palette,
    archiveTotal: poolLabel,
    unverifiedOrigin: true,
    notes: `From the ${countryObj.name} store on Apple Music. The artist may not be from ${countryObj.name}.`
  };
}

const ITUNES_GENRE_ALIASES = {
  jazz: ["jazz", "ジャズ"],
  rock: ["rock", "ロック"],
  soul: ["soul", "funk", "r&b", "ソウル", "ファンク"],
  electronic: ["electronic", "dance", "house", "techno", "エレクトロニック", "ダンス"],
  folk: ["folk", "singer/songwriter", "フォーク"],
  reggae: ["reggae", "dub", "ska", "レゲエ"],
  "hip hop": ["hip-hop", "hip hop", "rap", "ヒップホップ"],
  blues: ["blues", "ブルース"],
  ambient: ["ambient", "new age", "electronic", "アンビエント"],
  indie: ["indie", "alternative", "オルタナティブ"],
  pop: ["pop", "j-pop", "k-pop", "ポップ"],
  punk: ["punk", "パンク"],
  metal: ["metal", "hard rock", "メタル"],
  classical: ["classical", "クラシック"],
  world: ["world", "worldwide", "traditional", "ワールド"]
};

async function fetchAlbumsFromItunesFallback(countryObj) {
  const aLetter = artistLetterSelect.value;
  const decade = decadeSelect.value;
  const genre = genreSelect.value;

  // Build truly randomized, decade-aware & genre-aware search terms
  const randomSeeds = shuffleArray(BACKUP_MUSIC_SEEDS);
  const seedTerms = [];

  if (decade !== "ALL") {
    const startYear = parseInt(decade.slice(0, 4), 10);
    const decadeYears = shuffleArray(Array.from({ length: 10 }, (_, idx) => String(startYear + idx)));
    if (genre !== "ALL") {
      seedTerms.push(`${genre} ${decadeYears[0]}`, `${genre} ${decade}`, genre);
    } else if (aLetter !== "ALL") {
      seedTerms.push(`${aLetter} ${decadeYears[0]}`, `${aLetter} ${decade}`, aLetter);
    } else {
      seedTerms.push(`${randomSeeds[0]} ${decadeYears[0]}`, `${decadeYears[1]}`, `${randomSeeds[1]} ${decade}`);
    }
  } else if (genre !== "ALL") {
    seedTerms.push(`${genre} ${randomSeeds[0]}`, genre, `${countryObj.name} ${genre}`);
  } else if (aLetter !== "ALL") {
    const vowels = shuffleArray(["a", "e", "i", "o", "u", "r", "n", "s"]);
    seedTerms.push(`${aLetter.toLowerCase()}${vowels[0]}`, `${aLetter.toLowerCase()}${vowels[1]}`, aLetter);
  } else {
    // Use randomized musical seeds in the country's storefront instead of repeating the country name
    seedTerms.push(randomSeeds[0], randomSeeds[1], randomSeeds[2]);
  }

  let bestFallbackPool = [];

  for (const term of seedTerms) {
    const url = `https://itunes.apple.com/search?term=${encodeURIComponent(term)}&country=${encodeURIComponent(countryObj.code.toLowerCase())}&lang=en_us&media=music&entity=album&limit=50`;
    let data = null;
    try {
      data = await fetchItunesJson(url, 8000);
    } catch (e) {
      try {
        const globalTerm = genre !== "ALL" ? `${countryObj.name} ${genre}` : `${countryObj.name} ${term}`;
        const globalUrl = `https://itunes.apple.com/search?term=${encodeURIComponent(globalTerm)}&lang=en_us&media=music&entity=album&limit=50`;
        data = await fetchItunesJson(globalUrl, 8000);
      } catch (e2) {
        continue;
      }
    }

    if (!data || !Array.isArray(data.results)) continue;
    let albums = data.results.filter(item => item.collectionName && item.artistName && item.collectionId);

    if (genre !== "ALL") {
      const aliases = ITUNES_GENRE_ALIASES[genre] || [genre];
      const genreMatched = albums.filter(a => {
        const g = (a.primaryGenreName || "").toLowerCase();
        return aliases.some(alias => g.includes(alias));
      });
      if (genreMatched.length > 0) {
        albums = genreMatched;
      }
    }

    if (aLetter !== "ALL") {
      albums = albums.filter(a => a.artistName.trim().charAt(0).toUpperCase() === aLetter);
    }
    if (decade !== "ALL") {
      const startYear = parseInt(decade.slice(0, 4), 10);
      albums = albums.filter(a => {
        const y = parseInt((a.releaseDate || "").slice(0, 4), 10);
        return !Number.isNaN(y) && y >= startYear && y <= startYear + 9;
      });
    }

    if (albums.length === 0) continue;

    // Filter out already-seen session albums and prefer genuine full-length studio albums over singles/anthems
    const unseen = albums.filter(a => !sessionSeenIds.has(`itunes-${a.collectionId}`));
    const working = unseen.length > 0 ? unseen : albums;

    const realStudioAlbums = working.filter(
      a => (a.trackCount == null || a.trackCount >= 5) && !NOVELTY_FILTER_RE.test(a.collectionName)
    );

    if (realStudioAlbums.length > 0) {
      return realStudioAlbums;
    }

    if (bestFallbackPool.length === 0) {
      bestFallbackPool = working;
    }
  }

  return bestFallbackPool;
}

// 3rd Live Public API: Deezer JSONP Album Search (mobile-friendly, zero CORS issues, high rate limits)
function buildDeezerRecordObj(album, countryObj) {
  const palette = SLEEVE_PALETTES[Math.floor(Math.random() * SLEEVE_PALETTES.length)];
  const flag = countryCodeToFlag(countryObj.code);
  const decadeVal = decadeSelect.value !== "ALL" ? decadeSelect.value : "—";

  return {
    id: `deezer-${album.id}`,
    source: "deezer",
    deezerAlbumId: album.id,
    externalUrl: album.link || null,
    coverUrl: album.cover_big || album.cover_xl || album.cover_medium || "",
    title: album.title || "Untitled Album",
    artist: album.artist?.name || "Unknown Artist",
    country: countryObj.name,
    countryCode: countryObj.code,
    flag,
    region: countryObj.region,
    year: decadeVal,
    genre: genreSelect.value !== "ALL" ? genreSelect.value : "Studio Album",
    coords: countryObj.coords,
    palette,
    archiveTotal: "Deezer Catalog",
    unverifiedOrigin: true,
    notes: `Found on Deezer while searching for ${countryObj.name}. The artist may not be from ${countryObj.name}.`
  };
}

async function fetchAlbumsFromDeezerFallback(countryObj) {
  const aLetter = artistLetterSelect.value;
  const decade = decadeSelect.value;
  const genre = genreSelect.value;
  const randomSeeds = shuffleArray(BACKUP_MUSIC_SEEDS);

  const queries = [];
  if (genre !== "ALL") {
    queries.push(`${countryObj.name} ${genre}`, `${genre} ${randomSeeds[0]}`);
  } else if (decade !== "ALL") {
    queries.push(`${countryObj.name} ${decade}`, `${randomSeeds[0]} ${decade}`);
  } else if (aLetter !== "ALL") {
    queries.push(`${aLetter} ${randomSeeds[0]}`, `${countryObj.name} ${aLetter}`);
  } else {
    queries.push(`${countryObj.name} ${randomSeeds[0]}`, randomSeeds[1]);
  }

  for (const q of queries) {
    try {
      const url = `https://api.deezer.com/search/album?q=${encodeURIComponent(q)}&limit=35&output=jsonp`;
      const data = await jsonpRequest(url, "callback", 8000);
      let albums = (data?.data || []).filter(item => item.id && item.title && item.artist?.name);

      if (aLetter !== "ALL") {
        albums = albums.filter(a => a.artist.name.trim().charAt(0).toUpperCase() === aLetter);
      }

      const unseen = albums.filter(a => !sessionSeenIds.has(`deezer-${a.id}`));
      const working = unseen.length > 0 ? unseen : albums;
      const studioAlbums = working.filter(
        a => (a.nb_tracks == null || a.nb_tracks >= 5) && a.record_type !== "single" && !NOVELTY_FILTER_RE.test(a.title)
      );

      if (studioAlbums.length > 0) return studioAlbums;
      if (working.length > 0) return working;
    } catch (e) {
      continue;
    }
  }
  return [];
}

function pickFromSafetyVault(countryObj, allowAnyEligibleCountry = false) {
  const aLetter = artistLetterSelect.value;
  const decade = decadeSelect.value;
  const genre = genreSelect.value;
  const eligibleCodes = new Set(getEligibleCountries().map(c => c.code));

  const filterVault = strictCountry => KISSA_SAFETY_VAULT.filter(entry => {
    if (strictCountry) {
      if (entry.countryCode !== countryObj.code) return false;
    } else if (!eligibleCodes.has(entry.countryCode)) {
      return false;
    }
    if (aLetter !== "ALL" && entry.artist.trim().charAt(0).toUpperCase() !== aLetter) return false;
    if (decade !== "ALL") {
      const startYear = parseInt(decade.slice(0, 4), 10);
      const y = parseInt(entry.year, 10);
      if (Number.isNaN(y) || y < startYear || y > startYear + 9) return false;
    }
    if (genre !== "ALL" && !entry.genre.toLowerCase().includes(genre.toLowerCase())) return false;
    return true;
  });

  let matches = filterVault(true);
  if (matches.length === 0 && allowAnyEligibleCountry) {
    matches = filterVault(false);
  }
  if (matches.length === 0) return null;

  const unseen = matches.filter(m => !sessionSeenIds.has(m.id));
  const pool = unseen.length > 0 ? unseen : matches;
  const picked = pool[Math.floor(Math.random() * pool.length)];
  const matchedCountry = COUNTRIES.find(c => c.code === picked.countryCode) || countryObj;
  const palette = SLEEVE_PALETTES[Math.floor(Math.random() * SLEEVE_PALETTES.length)];

  return {
    id: picked.id,
    title: picked.title,
    artist: picked.artist,
    country: matchedCountry.name,
    countryCode: matchedCountry.code,
    flag: countryCodeToFlag(matchedCountry.code),
    region: matchedCountry.region,
    year: picked.year,
    genre: picked.genre,
    coords: matchedCountry.coords,
    palette,
    source: "archive",
    archiveTotal: "From the archive",
    notes: `A classic from ${matchedCountry.name}, picked from the Record Drift archive.`
  };
}

// 30s Listening Deck Preview
function resetPreviewPlayer() {
  if (previewAbortController) {
    previewAbortController.abort();
    previewAbortController = null;
  }
  previewAudioEl.pause();
  previewAudioEl.removeAttribute("src");
  previewAudioEl.load();
  previewAudioBox.classList.add("hidden");
  previewPlayBtn.textContent = "▶ Play preview";
  previewTimeLabel.textContent = "0:00 / 0:30";
  previewProgressFill.style.width = "0%";
  previewProgressTrack.setAttribute("aria-valuenow", "0");
  vinylDisc.classList.remove("playing-rpm");
  eqBars.classList.remove("active");
}

async function loadAudioPreview(artist, albumTitle) {
  const reqId = ++previewRequestId;
  resetPreviewPlayer();

  // If the current record came from Deezer, grab its direct 30s MP3 preview via JSONP first
  if (currentRecord && currentRecord.source === "deezer" && currentRecord.deezerAlbumId) {
    try {
      const dzData = await jsonpRequest(
        `https://api.deezer.com/album/${encodeURIComponent(currentRecord.deezerAlbumId)}/tracks?output=jsonp`,
        "callback",
        7500
      );
      if (reqId !== previewRequestId) return;
      const trackWithPreview = (dzData?.data || []).find(t => t.preview);
      if (trackWithPreview) {
        previewAudioEl.src = trackWithPreview.preview;
        previewTrackName.textContent = trackWithPreview.title;
        previewTimeLabel.textContent = "0:00 / 0:30";
        previewAudioBox.classList.remove("hidden");
        return;
      }
    } catch (e) {}
  }

  try {
    const term = encodeURIComponent(`${artist} ${albumTitle}`);
    const data = await fetchItunesJson(
      `https://itunes.apple.com/search?term=${term}&media=music&entity=song&limit=6`,
      7500
    );
    if (reqId !== previewRequestId || !data) return;

    const artistPrefix = artist.toLowerCase().slice(0, 6);
    const match = (data.results || []).find(
      track => track.previewUrl && track.artistName && track.artistName.toLowerCase().includes(artistPrefix)
    ) || (data.results || []).find(track => track.previewUrl);

    if (match && match.previewUrl && reqId === previewRequestId) {
      previewAudioEl.src = match.previewUrl;
      previewTrackName.textContent = match.trackName;
      previewTimeLabel.textContent = "0:00 / 0:30";
      previewAudioBox.classList.remove("hidden");
    }
  } catch (e) {}
}

// On-Demand Tracklist (supports both MusicBrainz & iTunes Backup)
async function toggleTracklist() {
  if (!currentRecord) return;

  if (!tracklistSection.classList.contains("hidden")) {
    tracklistSection.classList.add("hidden");
    tracklistBtnLabel.textContent = "Tracklist";
    return;
  }

  const rgId = currentRecord.id;
  if (tracklistCache.has(rgId)) {
    renderTracklist(tracklistCache.get(rgId));
    return;
  }

  tracklistToggleBtn.disabled = true;
  tracklistBtnLabel.textContent = "Loading...";

  try {
    let tracks = [];

    if (currentRecord.source === "archive") {
      tracks = [];
    } else if (currentRecord.source === "deezer" && currentRecord.deezerAlbumId) {
      const data = await jsonpRequest(
        `https://api.deezer.com/album/${encodeURIComponent(currentRecord.deezerAlbumId)}/tracks?output=jsonp`,
        "callback",
        8000
      );
      tracks = (data?.data || []).map((t, idx) => ({
        number: String(t.track_position || idx + 1),
        title: t.title || "Untitled",
        length: t.duration ? t.duration * 1000 : null
      }));
    } else if (currentRecord.source === "itunes" && currentRecord.itunesCollectionId) {
      const data = await fetchItunesJson(
        `https://itunes.apple.com/lookup?id=${encodeURIComponent(currentRecord.itunesCollectionId)}&entity=song`,
        8500
      );
      tracks = (data?.results || [])
        .filter(item => item.wrapperType === "track" && item.trackName)
        .map((t, idx) => ({
          number: String(t.trackNumber || idx + 1),
          title: t.trackName,
          length: t.trackTimeMillis || null
        }));
    } else {
      const rgData = await politeMusicBrainzFetch(
        `https://musicbrainz.org/ws/2/release-group/${encodeURIComponent(rgId)}?inc=releases&fmt=json`
      );
      const releases = rgData.releases || [];
      const chosenRelease = releases.find(r => r.status === "Official") || releases[0];

      if (chosenRelease) {
        const relData = await politeMusicBrainzFetch(
          `https://musicbrainz.org/ws/2/release/${encodeURIComponent(chosenRelease.id)}?inc=recordings&fmt=json`
        );

        (relData.media || []).forEach(medium => {
          (medium.tracks || []).forEach(t => {
            tracks.push({
              number: t.number || String(tracks.length + 1),
              title: t.title || t.recording?.title || "Untitled",
              length: t.length || t.recording?.length || null
            });
          });
        });
      }
    }

    tracklistCache.set(rgId, tracks);
    if (currentRecord && currentRecord.id === rgId) {
      renderTracklist(tracks);
    }
  } catch (err) {
    showToast("Couldn't fetch tracklist right now — try again in a moment.");
  } finally {
    tracklistToggleBtn.disabled = false;
    if (tracklistSection.classList.contains("hidden")) {
      tracklistBtnLabel.textContent = "Tracklist";
    }
  }
}

function renderTracklist(tracks) {
  tracklistItems.innerHTML = "";
  if (!tracks || tracks.length === 0) {
    tracklistMeta.textContent = "Not indexed";
    const li = document.createElement("li");
    li.className = "tracklist-row";
    li.textContent = "No track listing is indexed for this pressing.";
    tracklistItems.appendChild(li);
  } else {
    tracklistMeta.textContent = `${tracks.length} track${tracks.length === 1 ? "" : "s"}`;
    tracks.forEach((t, idx) => {
      const li = document.createElement("li");
      li.className = "tracklist-row";

      const num = document.createElement("span");
      num.className = "track-num";
      num.textContent = String(idx + 1).padStart(2, "0");

      const name = document.createElement("span");
      name.className = "track-name";
      name.textContent = t.title;

      const dur = document.createElement("span");
      dur.className = "track-dur";
      dur.textContent = formatDuration(t.length);

      li.appendChild(num);
      li.appendChild(name);
      li.appendChild(dur);
      tracklistItems.appendChild(li);
    });
  }

  tracklistSection.classList.remove("hidden");
  tracklistBtnLabel.textContent = "Hide Tracks";
}

// Primary MusicBrainz artist-origin album discovery with TRUE DEEP RANDOM OFFSETS
async function fetchAlbumsByArtistOrigin(countryObj) {
  const aLetter = artistLetterSelect.value;
  const decade = decadeSelect.value;
  const genre = genreSelect.value;

  const baseKey = `${countryObj.code}|${aLetter}|${genre}`;
  const knownCountEntry = artistCountCache.get(baseKey);
  const pageSize = 50;

  // Choose a truly random catalog offset across up to 10,000 artists whenever total count is known!
  let offset = 0;
  if (knownCountEntry && knownCountEntry.totalArtists > pageSize) {
    const maxOffset = Math.min(knownCountEntry.totalArtists - pageSize, 9500);
    const totalPages = Math.max(1, Math.floor(maxOffset / pageSize) + 1);
    offset = Math.floor(Math.random() * totalPages) * pageSize;
  }

  const artistCacheKey = `${baseKey}|off:${offset}`;
  let artistEntry = artistListCache.get(artistCacheKey);

  if (!artistEntry) {
    const artistQueryParts = [`country:${countryObj.code}`];
    if (aLetter !== "ALL") {
      artistQueryParts.push(`artist:${aLetter.toLowerCase()}*`);
    }
    if (genre !== "ALL") {
      artistQueryParts.push(`tag:"${genre}"`);
    }

    const artistQuery = artistQueryParts.join(" AND ");
    const artistUrl = `https://musicbrainz.org/ws/2/artist/?query=${encodeURIComponent(artistQuery)}&limit=${pageSize}&offset=${offset}&fmt=json`;
    const artistData = await politeMusicBrainzFetch(artistUrl);

    let artists = artistData.artists || [];
    if (aLetter !== "ALL") {
      artists = artists.filter(a => a.name && a.name.trim().charAt(0).toUpperCase() === aLetter);
    }

    const totalArtists = artistData.count || artists.length;
    artistCountCache.set(baseKey, { ts: Date.now(), totalArtists });
    savePersistentCache(MB_COUNT_CACHE_KEY, artistCountCache, 60);

    artistEntry = {
      ts: Date.now(),
      totalArtists,
      artists: artists.map(a => ({
        id: a.id,
        name: a.name,
        areaName: a.area?.name || countryObj.name,
        tags: (a.tags || []).slice(0, 4).map(t => t.name)
      }))
    };

    if (artists.length > 0) {
      artistListCache.set(artistCacheKey, artistEntry);
      savePersistentCache(MB_ARTIST_CACHE_KEY, artistListCache, 32);
    }
  }

  if (!artistEntry.artists || artistEntry.artists.length === 0) {
    return { totalArtists: 0, albums: [] };
  }

  // Shuffle artists on this random page and prioritize fresh/unseen artists for true variety
  const shuffled = shuffleArray(artistEntry.artists);
  const freshAll = shuffled.filter(a => !artistAlbumsCache.has(a.id));
  const cachedAll = shuffled.filter(a => artistAlbumsCache.has(a.id));
  const maxFresh = decade !== "ALL" ? 3 : 2;
  const candidates = [...freshAll.slice(0, maxFresh), ...cachedAll.slice(0, 2)];

  let collectedAlbums = [];

  for (const artist of candidates) {
    let cachedRgs = artistAlbumsCache.get(artist.id);
    let rgs = cachedRgs ? cachedRgs.rgs : null;
    if (!rgs) {
      const rgUrl = `https://musicbrainz.org/ws/2/release-group?artist=${artist.id}&type=album&inc=tags&limit=50&fmt=json`;
      const rgData = await politeMusicBrainzFetch(rgUrl);
      rgs = (rgData["release-groups"] || []).map(rg => ({
        id: rg.id,
        title: rg.title,
        "first-release-date": rg["first-release-date"] || "",
        "secondary-types": rg["secondary-types"] || [],
        tags: (rg.tags || []).slice(0, 4)
      }));
      artistAlbumsCache.set(artist.id, { ts: Date.now(), rgs });
      savePersistentCache(MB_ALBUM_CACHE_KEY, artistAlbumsCache, 80);
    }

    const matchingRgs = rgs.filter(rg => {
      const secondary = rg["secondary-types"] || [];
      if (
        secondary.includes("Compilation") ||
        secondary.includes("Interview") ||
        secondary.includes("Audiobook") ||
        secondary.includes("Spokenword")
      ) {
        return false;
      }

      if (decade !== "ALL") {
        const relDate = rg["first-release-date"] || "";
        const year = parseInt(relDate.slice(0, 4), 10);
        const startYear = parseInt(decade.slice(0, 4), 10);
        if (Number.isNaN(year) || year < startYear || year > startYear + 9) {
          return false;
        }
      }

      return true;
    });

    matchingRgs.forEach(rg => {
      collectedAlbums.push({
        rg,
        artistName: artist.name,
        artistArea: artist.areaName || artist.area?.name || countryObj.name,
        artistTags: Array.isArray(artist.tags)
          ? artist.tags.map(t => (typeof t === "string" ? t : t.name))
          : []
      });
    });

    if (collectedAlbums.length >= 3) break;
  }

  return {
    totalArtists: artistEntry.totalArtists,
    albums: collectedAlbums
  };
}

// Played Tonight shelf
function recordSessionSpin(rec) {
  recentSpins = recentSpins.filter(item => item.id !== rec.id);
  recentSpins.unshift(rec);
  if (recentSpins.length > 12) {
    recentSpins.pop();
  }
  renderRecentSpins();
}

function renderRecentSpins() {
  if (!recentSpinsWrap || !recentSpinsStrip) return;
  if (recentSpins.length <= 1) {
    recentSpinsWrap.classList.add("hidden");
    return;
  }

  recentSpinsWrap.classList.remove("hidden");
  recentSpinsStrip.innerHTML = "";

  recentSpins.forEach(item => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "spin-thumb-btn" + (currentRecord && currentRecord.id === item.id ? " active" : "");
    btn.title = `${item.title} — ${item.artist} (${item.country})`;

    const art = document.createElement("div");
    art.className = "spin-thumb-art";
    art.style.background = `linear-gradient(135deg, ${item.palette[0]} 0%, ${item.palette[1]} 100%)`;

    const img = document.createElement("img");
    img.src = getCoverUrl(item, 250);
    img.alt = "";
    img.loading = "lazy";
    img.onerror = () => img.remove();

    const flagSpan = document.createElement("span");
    flagSpan.className = "spin-thumb-flag";
    flagSpan.textContent = item.flag;

    const yearSpan = document.createElement("span");
    yearSpan.className = "spin-thumb-year";
    yearSpan.textContent = item.year;

    art.appendChild(img);
    art.appendChild(flagSpan);
    art.appendChild(yearSpan);

    const titleDiv = document.createElement("div");
    titleDiv.className = "spin-thumb-title";
    titleDiv.textContent = item.title;

    const artistDiv = document.createElement("div");
    artistDiv.className = "spin-thumb-artist";
    artistDiv.textContent = `${item.artist} · ${item.country}`;

    btn.appendChild(art);
    btn.appendChild(titleDiv);
    btn.appendChild(artistDiv);

    btn.addEventListener("click", () => {
      if (isSpinning) return;
      noMatchAlert.classList.add("hidden");
      emptyPromptState.classList.add("hidden");
      currentRecord = item;
      playNeedleSound("drop");
      displayRecord(item, false);
      renderRecentSpins();
    });

    recentSpinsStrip.appendChild(btn);
  });
}

// Main drift action
async function triggerDrift() {
  if (isSpinning) return;

  resetPreviewPlayer();

  const eligibleCountries = getEligibleCountries();
  if (eligibleCountries.length === 0) {
    showStrictError(
      "No Eligible Countries",
      "Zero countries match your Country A–Z and Zone combination. Adjust the tuner and drop the needle again."
    );
    return;
  }

  isSpinning = true;
  driftBtn.disabled = true;
  driftBtnLabel.textContent = "Drifting…";

  emptyPromptState.classList.add("hidden");
  noMatchAlert.classList.add("hidden");
  albumCard.classList.add("hidden");
  loadingState.classList.remove("hidden");

  vinylDisc.classList.add("spinning");
  tonearm.classList.add("engaged");
  globeSpeed = 0.095;
  playNeedleSound("drop");

  const isLockedCountry = countrySelect.value !== "ALL";
  const candidateCountries = isLockedCountry
    ? [eligibleCountries.find(c => c.code === countrySelect.value)].filter(Boolean)
    : shuffleArray(eligibleCountries).slice(0, Math.min(3, eligibleCountries.length));

  try {
    let targetCountry = null;
    let result = null;
    let mbError = null;

    for (let i = 0; i < candidateCountries.length; i++) {
      targetCountry = candidateCountries[i];
      lockedPin = parseCoords(targetCountry.coords);
      setDeckStatus("active", `${targetCountry.name.toUpperCase()} · ${targetCountry.coords}`, "45 RPM · SCAN");
      loadingTitle.textContent = `Digging in ${countryCodeToFlag(targetCountry.code)} ${targetCountry.name}`;
      loadingSub.textContent = i === 0
        ? `Pulling local artists from ${targetCountry.name} and browsing studio albums...`
        : `No pressings matched previous spot — drifting onward to ${targetCountry.name}...`;

      // If MusicBrainz recently rate-limited this IP, skip straight to mobile-friendly backups for 90s
      if (Date.now() < mbCooldownUntil) {
        mbError = new Error("MusicBrainz cooldown active");
        break;
      }

      try {
        result = await fetchAlbumsByArtistOrigin(targetCountry);
        if (result.albums && result.albums.length > 0) {
          break;
        }
      } catch (err) {
        mbError = err;
        mbCooldownUntil = Date.now() + 90_000;
        break;
      }
    }

    // Multi-tier mobile-proof failover: iTunes (fetch + JSONP) -> Deezer (JSONP) -> Global Archive Vault
    if (mbError && targetCountry) {
      loadingSub.textContent = `Switching smoothly to backup catalog for ${targetCountry.name}...`;
      let backupFailed = false;
      let backupAlbums = [];

      try {
        backupAlbums = await fetchAlbumsFromItunesFallback(targetCountry);
      } catch (itunesErr) {
        backupFailed = true;
      }

      if (backupAlbums.length > 0) {
        let pool = backupAlbums.filter(a => !sessionSeenIds.has(`itunes-${a.collectionId}`));
        if (pool.length === 0) pool = backupAlbums;
        const pickedBackup = pool[Math.floor(Math.random() * pool.length)];
        const recordObj = buildItunesRecordObj(pickedBackup, targetCountry, "iTunes Backup");
        stopSpinner();
        currentRecord = recordObj;
        sessionSeenIds.add(recordObj.id);
        matchCounter.textContent = `${targetCountry.name} · Backup`;
        matchCounter.classList.remove("zero-matches");
        playNeedleSound("lock");
        displayRecord(recordObj, true);
        return;
      }

      // Layer 2 live backup: Deezer JSONP (works on iOS Safari & Android with zero CORS blocks)
      loadingSub.textContent = `Trying secondary catalog for ${targetCountry.name}...`;
      let deezerAlbums = [];
      try {
        deezerAlbums = await fetchAlbumsFromDeezerFallback(targetCountry);
      } catch (dzErr) {}

      if (deezerAlbums.length > 0) {
        let pool = deezerAlbums.filter(a => !sessionSeenIds.has(`deezer-${a.id}`));
        if (pool.length === 0) pool = deezerAlbums;
        const pickedDz = pool[Math.floor(Math.random() * pool.length)];
        const recordObj = buildDeezerRecordObj(pickedDz, targetCountry);
        stopSpinner();
        currentRecord = recordObj;
        sessionSeenIds.add(recordObj.id);
        matchCounter.textContent = `${targetCountry.name} · Deezer`;
        matchCounter.classList.remove("zero-matches");
        playNeedleSound("lock");
        displayRecord(recordObj, true);
        return;
      }

      // Layer 3 safety net: curated iconic global LPs (matches locked country or any eligible country when unfiltered)
      const vaultPick = pickFromSafetyVault(targetCountry, !isLockedCountry);
      if (vaultPick) {
        stopSpinner();
        currentRecord = vaultPick;
        sessionSeenIds.add(vaultPick.id);
        matchCounter.textContent = `${vaultPick.country} · Archive`;
        matchCounter.classList.remove("zero-matches");
        playNeedleSound("lock");
        displayRecord(vaultPick, true);
        return;
      }

      if (backupFailed) {
        throw mbError;
      }
      result = { totalArtists: 0, albums: [] };
    }

    if (!result || !result.albums || result.albums.length === 0) {
      stopSpinner();
      showStrictError(
        isLockedCountry
          ? `No Matching Pressings in ${targetCountry.name}`
          : "No Matching Pressings on This Spin",
        isLockedCountry
          ? `No studio albums by artists from ${targetCountry.name} matched your exact artist letter, era, and genre filters. Try spinning again or widening the tuner.`
          : "None of the sampled countries returned an album matching that exact filter combination. Spin again or loosen a dial."
      );
      return;
    }

    let pool = result.albums.filter(entry => !sessionSeenIds.has(entry.rg.id));
    if (pool.length === 0) pool = result.albums;
    if (pool.length > 1 && currentRecord) {
      pool = pool.filter(entry => entry.rg.id !== currentRecord.id);
    }

    const chosenEntry = pool[Math.floor(Math.random() * pool.length)];
    const picked = chosenEntry.rg;
    const releaseDate = picked["first-release-date"] || "Unknown Year";
    const releaseYear = releaseDate.slice(0, 4) || "—";

    const rgTags = (picked.tags || [])
      .sort((a, b) => (b.count || 0) - (a.count || 0))
      .slice(0, 3)
      .map(t => t.name);

    const combinedTags = rgTags.length > 0 ? rgTags : chosenEntry.artistTags.slice(0, 3);
    const palette = SLEEVE_PALETTES[Math.floor(Math.random() * SLEEVE_PALETTES.length)];
    const flag = countryCodeToFlag(targetCountry.code);

    const sameArea = chosenEntry.artistArea.trim().toLowerCase() === targetCountry.name.trim().toLowerCase();
    const locationPhrase = sameArea
      ? targetCountry.name
      : `${chosenEntry.artistArea}, ${targetCountry.name}`;

    const recordObj = {
      id: picked.id,
      title: picked.title,
      artist: chosenEntry.artistName,
      country: targetCountry.name,
      countryCode: targetCountry.code,
      flag,
      region: targetCountry.region,
      year: releaseYear,
      genre: combinedTags.length > 0 ? combinedTags.join(" / ") : (genreSelect.value !== "ALL" ? genreSelect.value : "Studio Album"),
      coords: targetCountry.coords,
      palette,
      archiveTotal: `${result.totalArtists.toLocaleString()} artists`,
      notes: `Verified pressing by an artist from ${locationPhrase} (${result.totalArtists.toLocaleString()} artists indexed in ${targetCountry.name} on MusicBrainz).`
    };

    stopSpinner();
    currentRecord = recordObj;
    sessionSeenIds.add(recordObj.id);
    matchCounter.textContent = `${result.totalArtists.toLocaleString()} Artists · ${targetCountry.name}`;
    matchCounter.classList.remove("zero-matches");
    playNeedleSound("lock");
    displayRecord(recordObj, true);
  } catch (err) {
    stopSpinner();
    showStrictError(
      "Catalog Temporarily Busy",
      "Both music catalogs briefly paused. Wait a couple of seconds and hit Drop Needle again."
    );
  }
}

function stopSpinner() {
  isSpinning = false;
  driftBtn.disabled = false;
  driftBtnLabel.textContent = "Drop needle";
  vinylDisc.classList.remove("spinning");
  loadingState.classList.add("hidden");
  globeSpeed = 0.008;
}

function showStrictError(heading, message) {
  playNeedleSound("error");
  tonearm.classList.remove("engaged");
  lockedPin = null;
  setDeckStatus("idle", "STANDBY · ADJUST TUNER OR SPIN AGAIN", "33⅓ RPM");
  emptyPromptState.classList.add("hidden");
  loadingState.classList.add("hidden");
  albumCard.classList.add("hidden");
  alertHeading.textContent = heading;
  alertMessage.textContent = message;
  noMatchAlert.classList.remove("hidden");
  matchCounter.textContent = "0 Matches";
  matchCounter.classList.add("zero-matches");
}

function displayRecord(rec, addToHistory = true) {
  albumCard.classList.remove("hidden");
  tracklistSection.classList.add("hidden");
  tracklistBtnLabel.textContent = "Tracklist";

  lockedPin = parseCoords(rec.coords);
  tonearm.classList.add("engaged");
  setDeckStatus("active", `${rec.country.toUpperCase()} · ${rec.coords}`, "33⅓ RPM · LOCKED");

  const sleeve = document.getElementById("albumSleeve");
  sleeve.style.background = `linear-gradient(135deg, ${rec.palette[0]} 0%, ${rec.palette[1]} 100%)`;

  // Populate Japanese Obi Strip (帯)
  document.getElementById("obiCatalog").textContent = `RD-${(rec.countryCode || "LP").toUpperCase()}`;
  document.getElementById("obiCountry").textContent = (rec.countryCode || "LP").toUpperCase();
  document.getElementById("obiYear").textContent = rec.year;

  const coverImg = document.getElementById("coverArtImg");
  const reqId = ++coverRequestId;
  coverImg.classList.add("hidden");
  coverImg.onload = () => {
    if (reqId === coverRequestId) {
      coverImg.classList.remove("hidden");
    }
  };
  coverImg.onerror = () => {
    if (reqId === coverRequestId) {
      coverImg.classList.add("hidden");
    }
  };
  const coverSrc = getCoverUrl(rec, 500);
  if (coverSrc) {
    coverImg.src = coverSrc;
  } else {
    coverImg.removeAttribute("src");
  }

  document.getElementById("sleeveYear").textContent = rec.year;
  document.getElementById("sleeveFlag").textContent = rec.flag;
  document.getElementById("sleeveArtist").textContent = rec.artist;
  document.getElementById("sleeveTitle").textContent = rec.title;

  document.getElementById("countryBadge").textContent = rec.unverifiedOrigin
    ? `${rec.flag} ${rec.country} store`
    : `${rec.flag} ${rec.country}`;
  document.getElementById("yearTag").textContent = rec.year;
  document.getElementById("regionTag").textContent = rec.region;
  document.getElementById("archiveTotalBadge").textContent = rec.archiveTotal;
  document.getElementById("albumTitle").textContent = rec.title;
  document.getElementById("artistName").textContent = rec.artist;
  document.getElementById("genreTag").textContent = rec.genre;
  document.getElementById("fieldNotes").textContent = rec.notes;

  const query = encodeURIComponent(`${rec.artist} ${rec.title}`);
  document.getElementById("spotifyLink").href = `https://open.spotify.com/search/${query}`;
  document.getElementById("youtubeLink").href = `https://www.youtube.com/results?search_query=${query}`;
  document.getElementById("discogsLink").href = `https://www.discogs.com/search/?q=${query}&type=release`;

  const mbLinkEl = document.getElementById("mbLink");
  if (rec.source === "itunes" && rec.externalUrl) {
    mbLinkEl.href = rec.externalUrl;
    mbLinkEl.textContent = "Apple Music ↗";
  } else if (rec.source === "deezer" && rec.externalUrl) {
    mbLinkEl.href = rec.externalUrl;
    mbLinkEl.textContent = "Deezer ↗";
  } else if (rec.source === "archive") {
    mbLinkEl.href = `https://musicbrainz.org/search?type=release_group&query=${encodeURIComponent(`${rec.artist} ${rec.title}`)}`;
    mbLinkEl.textContent = "MusicBrainz ↗";
  } else {
    mbLinkEl.href = `https://musicbrainz.org/release-group/${rec.id}`;
    mbLinkEl.textContent = "MusicBrainz ↗";
  }

  updateSaveButtonUI();

  if (addToHistory) {
    recordSessionSpin(rec);
  }

  // On stacked phone/tablet screens, scroll the discovered LP stand cleanly into view
  if (window.innerWidth <= 1020) {
    requestAnimationFrame(() => {
      setTimeout(() => {
        resultsSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    });
  }

  loadAudioPreview(rec.artist, rec.title);
}

function resetAllFilters() {
  countryLetterSelect.value = "ALL";
  regionSelect.value = "ALL";
  artistLetterSelect.value = "ALL";
  decadeSelect.value = "ALL";
  genreSelect.value = "ALL";
  noMatchAlert.classList.add("hidden");
  populateCountryDropdown(false);
}

function applyPreset(presetKey) {
  const preset = PRESETS[presetKey];
  if (!preset || isSpinning) return;

  regionSelect.value = preset.region;
  countryLetterSelect.value = preset.cletter;
  populateCountryDropdown(true);
  if (preset.country !== "ALL") {
    setSelectIfValid(countrySelect, preset.country);
  } else {
    countrySelect.value = "ALL";
  }
  artistLetterSelect.value = preset.aletter;
  decadeSelect.value = preset.decade;
  genreSelect.value = preset.genre;
  updateEligibilityStatus(false);
  triggerDrift();
}

// Event bindings
countryLetterSelect.addEventListener("change", () => populateCountryDropdown(false));
regionSelect.addEventListener("change", () => populateCountryDropdown(false));
countrySelect.addEventListener("change", () => updateEligibilityStatus(false));
artistLetterSelect.addEventListener("change", () => { syncUrlParams(); updateActiveFilterBadge(); });
decadeSelect.addEventListener("change", () => { syncUrlParams(); updateActiveFilterBadge(); });
genreSelect.addEventListener("change", () => { syncUrlParams(); updateActiveFilterBadge(); });

if (filtersToggleBtn && filtersTray) {
  filtersToggleBtn.addEventListener("click", () => {
    const willOpen = filtersTray.classList.contains("hidden");
    filtersTray.classList.toggle("hidden", !willOpen);
    filtersToggleBtn.setAttribute("aria-expanded", String(willOpen));
  });
}

resetFiltersBtn.addEventListener("click", resetAllFilters);
alertResetBtn.addEventListener("click", resetAllFilters);
alertRetryBtn.addEventListener("click", triggerDrift);
driftBtn.addEventListener("click", triggerDrift);
vinylDisc.addEventListener("click", triggerDrift);

document.querySelectorAll(".chip, .preset-pill").forEach(btn => {
  btn.addEventListener("click", () => applyPreset(btn.dataset.preset));
});

saveCrateBtn.addEventListener("click", toggleCurrentInCrate);
tracklistToggleBtn.addEventListener("click", toggleTracklist);

shareFilterBtn.addEventListener("click", async () => {
  syncUrlParams();
  const url = window.location.href;
  try {
    await navigator.clipboard.writeText(url);
    showToast("Tuner link copied to clipboard");
  } catch (e) {
    prompt("Copy this tuner link:", url);
  }
});

shareRecordBtn.addEventListener("click", async () => {
  if (!currentRecord) return;
  syncUrlParams(currentRecord);
  const shareUrl = window.location.href;
  try {
    await navigator.clipboard.writeText(shareUrl);
    shareRecordLabel.textContent = "Copied!";
    showToast(`Direct link to "${currentRecord.title}" copied`);
    setTimeout(() => {
      shareRecordLabel.textContent = "Share";
    }, 2000);
  } catch (e) {
    prompt("Copy this direct LP link:", shareUrl);
  }
});

// Preview audio & 33⅓ RPM platter sync
previewPlayBtn.addEventListener("click", async () => {
  if (previewAudioEl.paused) {
    try {
      await previewAudioEl.play();
      previewPlayBtn.textContent = "⏸ Pause";
      vinylDisc.classList.add("playing-rpm");
      tonearm.classList.add("engaged");
      eqBars.classList.add("active");
      if (currentRecord) {
        setDeckStatus("playing", `PLAYING · ${currentRecord.artist.toUpperCase()}`, "33⅓ RPM · SPIN");
      }
    } catch (e) {
      showToast("Preview audio couldn't start — try clicking again.");
    }
  } else {
    previewAudioEl.pause();
    previewPlayBtn.textContent = "▶ Play preview";
    vinylDisc.classList.remove("playing-rpm");
    eqBars.classList.remove("active");
    if (currentRecord) {
      setDeckStatus("active", `${currentRecord.country.toUpperCase()} · ${currentRecord.coords}`, "33⅓ RPM · LOCKED");
    }
  }
});

previewAudioEl.addEventListener("timeupdate", () => {
  const dur = previewAudioEl.duration || 30;
  const cur = previewAudioEl.currentTime || 0;
  const pct = Math.min(100, (cur / dur) * 100);
  previewProgressFill.style.width = `${pct}%`;
  previewProgressTrack.setAttribute("aria-valuenow", String(Math.round(pct)));
  previewTimeLabel.textContent = `${formatSeconds(cur)} / ${formatSeconds(dur)}`;
});

previewProgressTrack.addEventListener("click", e => {
  if (!previewAudioEl.duration) return;
  const rect = previewProgressTrack.getBoundingClientRect();
  const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
  previewAudioEl.currentTime = ratio * previewAudioEl.duration;
});

previewAudioEl.addEventListener("ended", () => {
  previewPlayBtn.textContent = "▶ Play preview";
  vinylDisc.classList.remove("playing-rpm");
  eqBars.classList.remove("active");
  previewProgressFill.style.width = "0%";
  if (currentRecord) {
    setDeckStatus("active", `${currentRecord.country.toUpperCase()} · ${currentRecord.coords}`, "33⅓ RPM · LOCKED");
  }
});

// Crate drawer controls
crateToggleBtn.addEventListener("click", openCrateDrawer);
crateCloseBtn.addEventListener("click", closeCrateDrawer);
crateBackdrop.addEventListener("click", closeCrateDrawer);

exportCrateBtn.addEventListener("click", async () => {
  if (savedCrate.length === 0) return;
  const lines = savedCrate.map((item, idx) => {
    const refUrl = item.source === "itunes" && item.externalUrl
      ? item.externalUrl
      : `https://musicbrainz.org/release-group/${item.id}`;
    return `${idx + 1}. ${item.artist} — ${item.title} (${item.year}, ${item.country}) ${refUrl}`;
  });
  const text = `My Record Drift Crate (${savedCrate.length} LPs)\n\n${lines.join("\n")}`;
  try {
    await navigator.clipboard.writeText(text);
    showToast("Crate list copied to clipboard");
  } catch (e) {
    prompt("Copy your Record Drift crate:", text);
  }
});

clearCrateBtn.addEventListener("click", () => {
  if (!clearCrateArmed) {
    clearCrateArmed = true;
    clearCrateBtn.textContent = "Confirm Clear?";
    setTimeout(() => {
      clearCrateArmed = false;
      clearCrateBtn.textContent = "Clear All";
    }, 3500);
    return;
  }
  savedCrate = [];
  clearCrateArmed = false;
  clearCrateBtn.textContent = "Clear All";
  persistCrate();
  updateSaveButtonUI();
  renderCrateDrawer();
  showToast("Crate cleared");
});

// Keyboard shortcuts
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && crateDrawer.classList.contains("open")) {
    closeCrateDrawer();
    return;
  }

  const tag = document.activeElement?.tagName;
  if (["INPUT", "TEXTAREA", "SELECT", "BUTTON", "A"].includes(tag)) return;

  if (e.code === "Space") {
    e.preventDefault();
    triggerDrift();
  } else if ((e.key === "s" || e.key === "S") && !e.ctrlKey && !e.metaKey && currentRecord) {
    e.preventDefault();
    toggleCurrentInCrate();
  }
});

// SFX toggle
const SVG_VOL_ON = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" /><path d="M15.54 8.46a5 5 0 0 1 0 7.07" /><path d="M19.07 4.93a10 10 0 0 1 0 14.14" /></svg>`;
const SVG_VOL_OFF = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" /><line x1="23" y1="9" x2="17" y2="15" /><line x1="17" y1="9" x2="23" y2="15" /></svg>`;

audioToggleBtn.addEventListener("click", () => {
  audioEnabled = !audioEnabled;
  audioToggleBtn.setAttribute("aria-pressed", String(audioEnabled));
  audioIcon.innerHTML = audioEnabled ? SVG_VOL_ON : SVG_VOL_OFF;
  audioToggleBtn.querySelector(".btn-label").textContent = audioEnabled ? "Sound on" : "Sound off";
});

// Boot
setupHiDPIGlobe();
initFilters();
renderCrateDrawer();
renderGlobeLoop();
applyUrlParamsOnLoad();
