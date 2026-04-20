/* ================================================================
   SKYSCRAPERS — buildings.js
   Curated draft dataset + shared detailed SVG renderer
   ================================================================ */

const BUILDING_IMAGES = {
  "one-canada-square": "743dd371c92a7dc5179b17da39a7f390.jpg",
  "101-collins-street": "fa0b60f8990db77379d7b3044f34a306.jpg",
  "taipei-101": "6575ffcb034cf027512f73dbe40bc010.jpg",
  "eureka-tower": "2a2f34a9148b27c7c06f61b88e35b278.jpg",
  "zifeng-tower": "b56b1a275d1a92e56cd0214875ea002e.jpg",
  "burj-khalifa": "68953f3c660d8b1b402e633c52951e74.jpg",
  "al-hamra-tower": "8e6f0856f8f30eacf5410611b1477add.jpg",
  "heron-tower": "5beb701c30312c60da044dd464c9de88.jpg",
  "lotte-world-tower": "4b5d042cd1635937ada95c7c45dc6139.jpg",
  "shanghai-tower": "dff7164208e3c28ec52f127764116cb8.jpg"
};

const BUILDINGS = [
  {
    "id": "one-canada-square",
    "name": "One Canada Square",
    "city": "London",
    "country": "United Kingdom",
    "address": "1 Canada Square, Canary Wharf",
    "region": "west-europe",
    "height": 235,
    "heightFt": 771,
    "floors": 50,
    "year": 1991,
    "period": "1988–1991",
    "cost": "£624 million",
    "materials": "Stainless Steel, Glass, Concrete",
    "architect": "César Pelli",
    "firm": "Adamson Associates / Frederick Gibberd Coombes",
    "use": "Office",
    "overview": "One Canada Square was the cornerstone of the Canary Wharf redevelopment and a definitive turning point in British skyscraper history. Architect César Pelli designed the tower to function as a \"lighthouse\" for London's new financial district. Its most recognizable feature is the pyramidal roof, designed to be a visual waypoint even in London’s notorious fog. The facade, clad in patterned stainless steel, reflects the sky and provides a high-tech contrast to the traditional masonry of the historic City of London.",
    "cultural": "The tower is a physical manifestation of Thatcher-era economic deregulation. It transformed a derelict docklands area into a global financial powerhouse, symbolizing the modernization of the British economy and the shift toward a US-style skyline that prioritized corporate transparency and international prestige.",
    "construction": "The building utilizes a high-strength steel frame, which was an innovation in the UK at the time. To ensure the pyramidal cap was functional as well as aesthetic, it was equipped with a large aircraft warning light that became an iconic part of the skyline. The stainless steel cladding was \"linen-finished\" to prevent glare from blinded pilots or nearby residents while maintaining a brilliant metallic sheen.",
    "effects": "One Canada Square held the title of the UK's tallest building for 21 years until the completion of The Shard. It successfully anchored the Canary Wharf development, proving that a secondary financial hub could compete with the City of London and permanently altering the city's economic geography.",
    "lat": 51.5054,
    "lng": -0.0195,
    "images": [
      "743dd371c92a7dc5179b17da39a7f390.jpg",
      "3552d2407c177f12434da3c6d67019e5.jpg",
      "a5a86e356a40af183895a21e8d70a204.jpg",
      "f5c24a4100a5da4523a0b6484dce7a9b.jpg"
    ]
  },
  {
    "id": "101-collins-street",
    "name": "101 Collins Street",
    "city": "Melbourne",
    "country": "Australia",
    "address": "101 Collins Street, Melbourne",
    "region": "oceania",
    "height": 260,
    "heightFt": 853,
    "floors": 57,
    "year": 1991,
    "period": "1988–1991",
    "cost": "$400 million AUD",
    "materials": "Granite, Glass, 23-carat Gold Leaf",
    "architect": "Denton Corker Marshall",
    "firm": "Denton Corker Marshall / Johnson Burgee",
    "use": "Office",
    "overview": "101 Collins Street is an exercise in Postmodern elegance located at the prestigious end of Melbourne’s most famous street. Designed to mimic the luxury of a grand hotel rather than a standard office block, the building features an opulent lobby and a meticulously sculpted top. Its silhouette, defined by a massive spire and buttressed forms, provides a sense of verticality that made it the most coveted business address in Australia for decades.",
    "cultural": "This tower represents the marriage of Melbourne’s \"European\" heritage with late 20th-century commercial ambition. The use of gold leaf and high-end marble in the lobby was a statement of corporate wealth and architectural sophistication during Australia's economic boom in the early 90s.",
    "construction": "The structure uses a hybrid reinforced concrete core and steel frame. The lobby was a major collaboration with New York legend Philip Johnson’s firm, ensuring the interior met international luxury standards. The exterior granite was sourced specifically to provide a sense of permanence and civic weight.",
    "effects": "It remains a benchmark for Australian commercial architecture, proving that the ground-level experience (the lobby and plaza) is just as important as the height. It successfully densified the CBD while maintaining the \"Paris end\" of Collins Street's reputation for refinement.",
    "lat": -37.8142,
    "lng": 144.9718,
    "images": [
      "fa0b60f8990db77379d7b3044f34a306.jpg",
      "8bf7b7e4e6b42dd1cdf3482b8a221b5e.jpg",
      "f1297596cd674ce9f17af23979f70354.jpg",
      "de153521f00834f96eb7d3f2dea686e4.jpg"
    ]
  },
  {
    "id": "taipei-101",
    "name": "Taipei 101",
    "city": "Taipei",
    "country": "Taiwan",
    "address": "No. 7, Section 5, Xinyi Rd",
    "region": "east-asia",
    "height": 508,
    "heightFt": 1667,
    "floors": 101,
    "year": 2004,
    "period": "1999–2004",
    "cost": "$1.8 billion",
    "materials": "Steel, High-performance Glass, Concrete",
    "architect": "C.Y. Lee",
    "firm": "C.Y. Lee & Partners",
    "use": "Office, Retail, Observation",
    "overview": "Taipei 101 is a masterpiece of biomimicry and cultural symbolism. Its form, composed of eight stacked modules, is inspired by a stalk of bamboo, symbolizing growth and resilience. The design also incorporates elements of traditional Chinese pagodas and \"Ruyi\" symbols for luck. At its completion, it was the first building in the world to break the half-kilometer height barrier, serving as a monument to Taiwan’s technological maturity.",
    "cultural": "The building was a declaration of Taiwan’s presence on the global stage. By integrating ancient motifs into a hyper-modern skyscraper, C.Y. Lee successfully created a design that felt distinctly Eastern in a genre of architecture long dominated by Western aesthetic standards.",
    "construction": "To survive Taiwan's frequent typhoons and earthquakes, engineers installed a 660-ton Tuned Mass Damper (TMD) between the 87th and 92nd floors. This giant golden sphere sways to counteract the building's movement. It is the only TMD in the world open to public viewing, turning a critical engineering component into a major tourist attraction.",
    "effects": "Taipei 101 held the world's tallest title until 2010 and remains a global case study in seismic engineering. Its annual New Year's Eve fireworks display is one of the most televised events in the world, cementing the building's status as a global cultural icon.",
    "lat": 25.0339,
    "lng": 121.5645,
    "images": [
      "6575ffcb034cf027512f73dbe40bc010.jpg",
      "509cd172d9c57140f3bd9827ff5b48dc.jpg",
      "c7adb436ba9ba1868fc289e74bb88614.jpg",
      "a8b6f61c87b6d982a6ead92a684666c0.jpg"
    ]
  },
  {
    "id": "eureka-tower",
    "name": "Eureka Tower",
    "city": "Melbourne",
    "country": "Australia",
    "address": "7 Riverside Quay, Southbank",
    "region": "oceania",
    "height": 297,
    "heightFt": 975,
    "floors": 91,
    "year": 2006,
    "period": "2002–2006",
    "cost": "$500 million AUD",
    "materials": "Concrete, 24-carat Gold Plated Glass, Aluminum",
    "architect": "Fender Katsalidis",
    "firm": "Fender Katsalidis Architects",
    "use": "Residential",
    "overview": "The Eureka Tower is one of the tallest residential buildings in the world and a literal piece of history written into the skyline. Its design is a tribute to the 1854 Eureka Stockade rebellion. The building’s gold crown represents the gold rush, the red stripe represents the blood spilled during the revolt, and the blue glass with white lines represents the flag flown by the rebels.",
    "cultural": "Few skyscrapers attempt to tell a nationalistic story so directly. Eureka Tower is a tribute to Australian democratic roots, using the luxury medium of a supertall skyscraper to commemorate a working-class struggle. It represents Melbourne’s identity as a city of both history and high-density modern living.",
    "construction": "The building utilizes a massive high-strength concrete core to maintain rigidity for its residents at nearly 300 meters. The top ten floors are clad in glass plated with 24-carat gold, which requires specialized cleaning to maintain its brilliance. It also features a complex water-tank damping system at the summit to reduce wind sway.",
    "effects": "It completely transformed the Southbank district from an industrial area into a high-end residential hub. Its \"Skydeck 88\" is a critical part of Melbourne's tourism infrastructure, offering the highest observation point in the Southern Hemisphere.",
    "lat": -37.8216,
    "lng": 144.9647,
    "images": [
      "2a2f34a9148b27c7c06f61b88e35b278.jpg",
      "6466de9574a27e29a133e8bd68dca985.jpg",
      "0f757cb5db186f0b9de29483c19083ad.jpg",
      "40ba1cdd4ee96938445624fac69eec4e.webp"
    ]
  },
  {
    "id": "zifeng-tower",
    "name": "Zifeng Tower",
    "city": "Nanjing",
    "country": "China",
    "address": "No. 1 Zhongshan North Rd",
    "region": "east-asia",
    "height": 450,
    "heightFt": 1476,
    "floors": 89,
    "year": 2010,
    "period": "2005–2010",
    "cost": "$750 million",
    "materials": "Steel, Glass, Concrete",
    "architect": "Adrian Smith",
    "firm": "Skidmore, Owings & Merrill (SOM)",
    "use": "Mixed-use (Office, Hotel, Retail)",
    "overview": "Zifeng Tower is a vertical landmark that bridges Nanjing’s historic past with its industrial future. Architect Adrian Smith drew inspiration from the local Yangtze River and the scales of the Chinese dragon. The tower features two interlocking triangular masses that rotate as they rise, creating a dynamic sense of movement and providing varied views of the surrounding city and mountains.",
    "cultural": "Nanjing is a city of immense historical importance, and Zifeng Tower was designed to be a modern counterpart to its ancient walls. The rhythmic \"dragon scale\" facade is a subtle nod to Chinese mythology, ensuring the building feels rooted in its specific geographical and cultural location.",
    "construction": "The tower employs an advanced outrigger and belt-truss system to manage seismic and wind loads. The facade is particularly innovative; the glass panels are angled to catch the light at different times of the day, mimicking the shimmering texture of a dragon's skin or the rippling water of the Yangtze.",
    "effects": "At its completion, it was the 7th tallest building in the world. It signaled Nanjing’s emergence as a major player in China’s economic expansion and proved that supertall buildings could maintain a sense of organic, sculptural beauty.",
    "lat": 32.0617,
    "lng": 118.7773,
    "images": [
      "b56b1a275d1a92e56cd0214875ea002e.jpg",
      "caa9d730c58466d9e0d34c21da1bd81e.jpg",
      "090c520538d06789ef94e3f822a88159.jpg",
      "fec40dfe74763fe4425b14a48fff8b76.jpg"
    ]
  },
  {
    "id": "burj-khalifa",
    "name": "Burj Khalifa",
    "city": "Dubai",
    "country": "United Arab Emirates",
    "address": "1 Mohammed bin Rashid Boulevard",
    "region": "middle-east",
    "height": 828,
    "heightFt": 2717,
    "floors": 163,
    "year": 2010,
    "period": "2004–2010",
    "cost": "$1.5 billion",
    "materials": "High-performance Concrete, Steel, Glass, Aluminum",
    "architect": "Adrian Smith",
    "firm": "Skidmore, Owings & Merrill (SOM)",
    "use": "Mixed-use (Residential, Hotel, Office, Observation)",
    "overview": "The Burj Khalifa is the tallest structure ever built by human hands. It is the definitive icon of Neo-Futurism and the \"Vertical City.\" Its Y-shaped floor plan, inspired by the Hymenocallis desert flower, provides structural stability while maximizing views of the Arabian Gulf. It is a self-contained ecosystem housing luxury residences, corporate suites, and the world’s first Armani Hotel.",
    "cultural": "This tower represents Dubai’s strategic pivot from an oil-based economy to a global hub for tourism and finance. It is a monument to human ambition, proving that environmental and engineering limits are merely starting points for 21st-century architecture.",
    "construction": "The primary innovation is the Buttressed Core, a hexagonal central hub supported by three wings that provide immense torsional rigidity. High-performance concrete was pumped to a world-record height of 606 meters. The exterior features a specialized glass system designed to withstand the extreme desert heat and high-altitude winds.",
    "effects": "The Burj Khalifa remains the ultimate benchmark for the CTBUH. It catalyzed the development of Downtown Dubai and became a global symbol of the 21st-century \"Megatall\" era, proving that humanity could build nearly a kilometer into the sky.",
    "lat": 25.1972,
    "lng": 55.2744,
    "images": [
      "68953f3c660d8b1b402e633c52951e74.jpg",
      "9ac579759e09a5e4d6701ea690b53654.jpg",
      "a81946df9750d79ec0f3eeffd31e6c29.jpg",
      "8464753cd2e7f35f4bdf576a3a90e02f.webp"
    ]
  },
  {
    "id": "al-hamra-tower",
    "name": "Al Hamra Tower",
    "city": "Kuwait City",
    "country": "Kuwait",
    "address": "Al Shuhada Street, Sharq",
    "region": "middle-east",
    "height": 413,
    "heightFt": 1354,
    "floors": 80,
    "year": 2011,
    "period": "2005–2011",
    "cost": "$500 million",
    "materials": "Concrete, Jura Limestone, Glass",
    "architect": "Gary Haney",
    "firm": "Skidmore, Owings & Merrill (SOM)",
    "use": "Office, Retail",
    "overview": "Al Hamra Tower is a unique example of a skyscraper where the form is dictated by environmental defense. The building appears to be wrapped in a protective stone veil. The south-facing side is a massive, solid limestone wall designed to block the intense Kuwaiti sun, while the north-facing side is open glass to allow for views of the sea. It is one of the tallest asymmetric buildings in the world.",
    "cultural": "The tower's elegant, twisting form is inspired by the traditional robes of the region. It represents Kuwait’s modern identity—sophisticated and globally connected, yet deeply aware of its environmental and cultural heritage.",
    "construction": "It features the world's tallest stone-clad facade, using thousands of Jura limestone panels. Because of its asymmetric design, the building required complex cantilevered structural engineering. The grand lobby features a \"lamella\" structure that is as much an engineering feat as it is a piece of art.",
    "effects": "Al Hamra proved that a \"solid\" skyscraper could be just as iconic as a glass one. It set a new standard for climate-responsive design in the Middle East and became the definitive landmark of the Kuwait City skyline.",
    "lat": 29.3697,
    "lng": 47.9907,
    "images": [
      "905b000095176cb3d8e751e06ae16c02.jpg",
      "3d74201e3ec70eaf8fd08e7d5f101eba.jpg",
      "8e6f0856f8f30eacf5410611b1477add.jpg",
      "a5a7b8ba3c5dfd5503b7b31a75348d66.webp"
    ]
  },
  {
    "id": "heron-tower",
    "name": "Heron Tower",
    "city": "London",
    "country": "United Kingdom",
    "address": "110 Bishopsgate",
    "region": "west-europe",
    "height": 230,
    "heightFt": 755,
    "floors": 46,
    "year": 2011,
    "period": "2007–2011",
    "cost": "£290 million",
    "materials": "Steel, Clear Glass, Stainless Steel",
    "architect": "Lee Polisano",
    "firm": "Kohn Pedersen Fox (KPF)",
    "use": "Office, Restaurant",
    "overview": "Heron Tower (now Salesforce Tower London) was designed with a focus on transparency and social connectivity. The concept of the \"Vertical Village\" is central to its design; the office spaces are organized around three-story atriums that encourage interaction between employees. It was one of the first buildings to challenge the traditional, closed-off nature of London’s financial district architecture.",
    "cultural": "Heron Tower represents a shift in corporate culture toward openness and sustainability. Its high-transparency facade and public-facing amenities (like the massive aquarium in the lobby) signal a desire for buildings to be part of the city’s social fabric rather than just private monoliths.",
    "construction": "The building utilizes an offset core, placing the elevators and service areas on the edge of the floor plate to create large, unobstructed office spaces. The south facade is integrated with a massive solar panel array, one of the largest in the UK, showcasing a commitment to sustainable urban density.",
    "effects": "It successfully integrated high-end dining (such as Duck & Waffle) into the top of a commercial tower, making the building a destination for the general public as well as office workers. It paved the way for the next generation of London's social skyscrapers.",
    "lat": 51.5148,
    "lng": -0.0802,
    "images": [
      "5beb701c30312c60da044dd464c9de88.jpg",
      "35d025b34c897aaa941a1ae9b069d5b3.jpg",
      "5fc1abf324db68b527a360f2e0b80826.jpg",
      "b5dc81d78975445c9a251ca2c94d879a.jpg"
    ]
  },
  {
    "id": "lotte-world-tower",
    "name": "Lotte World Tower",
    "city": "Seoul",
    "country": "South Korea",
    "address": "300 Olympic-ro, Songpa-gu",
    "region": "east-asia",
    "height": 555,
    "heightFt": 1821,
    "floors": 123,
    "year": 2017,
    "period": "2010–2016",
    "cost": "$3.3 billion",
    "materials": "High-strength Concrete, Steel Diagrid, Glass",
    "architect": "James von Klemperer",
    "firm": "Kohn Pedersen Fox (KPF)",
    "use": "Mixed-use (Office, Hotel, Residential, Observation)",
    "overview": "Lotte World Tower is a modern interpretation of traditional Korean art. Its tapered, slender form is inspired by the gentle curves of Goryeo celadon ceramics and the elegant stroke of a calligraphy brush. As the tallest building in Korea, it serves as a vertical axis for the city of Seoul, blending ancient aesthetic principles with 21st-century hyper-modernity.",
    "cultural": "The tower is a monument to South Korea’s economic maturity and global cultural influence. By grounding its design in traditional \"lines,\" it provides a sense of cultural continuity in a city that has undergone rapid, often chaotic, modernization.",
    "construction": "The upper portion of the tower features a Diagrid structure, a diamond-shaped steel lattice that supports the building’s weight without the need for internal columns. This allows for completely unobstructed views from the observation deck. It is designed to survive a magnitude 9.0 earthquake and wind speeds up to 80 meters per second.",
    "effects": "Lotte World Tower redefined Seoul’s skyline and became a global symbol of Korea’s engineering prowess. It received LEED Gold certification for its sustainable energy systems, proving that a building of this scale can operate as a self-sustaining ecosystem.",
    "lat": 37.5131,
    "lng": 127.1025,
    "images": [
      "4b5d042cd1635937ada95c7c45dc6139.jpg",
      "fc239f2687c362e03bccbba1750e959b.jpg",
      "1443087966834.jpg",
      "9cf40cf8823f0173c2300fbd6b9c260c.jpg"
    ]
  },
  {
    "id": "shanghai-tower",
    "name": "Shanghai Tower",
    "city": "Shanghai",
    "country": "China",
    "address": "501 Yincheng Middle Rd",
    "region": "east-asia",
    "height": 632,
    "heightFt": 2073,
    "floors": 128,
    "year": 2015,
    "period": "2008–2015",
    "cost": "$2.4 billion",
    "materials": "Double-skin Glass, Steel, Reinforced Concrete",
    "architect": "Jun Xia",
    "firm": "Gensler",
    "use": "Mixed-use (Office, Hotel, Retail, Observation)",
    "overview": "The Shanghai Tower is the world's tallest \"green\" building. Its defining feature is its 120-degree twist, which was not just an aesthetic choice but a functional one. The building consists of nine cylindrical buildings stacked on top of each other, all enclosed by an inner and outer glass layer that creates \"sky lobbies\" acting as social hubs and thermal buffers.",
    "cultural": "As the tallest building in China, it represents the country’s emergence as a global leader in sustainable technology. It completes the Lujiazui skyline, standing as a symbol of a transparent, globalized, and future-focused China.",
    "construction": "The 120-degree twist reduces wind loads by 24%, which saved $58 million in structural steel costs. The \"double-skin\" facade acts like a thermos, significantly reducing the energy needed for heating and cooling. It also features 270 wind turbines at the summit that provide power for the building’s external lighting.",
    "effects": "It set a new global standard for LEED Platinum skyscrapers. Its sky lobbies proved that social spaces could exist at extreme heights, redefining the \"vertical city\" as a place of community rather than just corporate isolation.",
    "lat": 31.2336,
    "lng": 121.5055,
    "images": [
      "dff7164208e3c28ec52f127764116cb8.jpg",
      "02e7b294645cb2fc951d4c126ffeecbf.jpg",
      "52993195bab32a5556c57baf6b6ccba8.jpg",
      "1921888844fe2f5b345c164f5d1425fd.jpg"
    ]
  }
];


function getBuildingById(id) {
  return BUILDINGS.find(b => b.id === id);
}

function getBuildingsByRegion(region) {
  return BUILDINGS.filter(b => b.region === region).sort((a, b) => b.height - a.height);
}

function getAllByHeight() {
  return [...BUILDINGS].sort((a, b) => b.height - a.height);
}

function getAllByYear() {
  return [...BUILDINGS].sort((a, b) => a.year - b.year || b.height - a.height);
}

function renderBuildingSvg(id, w, h, mode) {
  const b = getBuildingById(id) || { id };
  const accent = '#0078BF';
  const ink = '#ffffff';
  const deep = '#02101d';
  const steel = '#0e2f4a';
  const glow = '#78c6ff';
  const baseStroke = Math.max(1, w * 0.018);
  const safeId = String(id).replace(/[^a-z0-9_-]/gi, '-');
  const detailScale = mode === 'timeline' ? 0.88 : 1;

  function rect(x, y, width, height, options = {}) {
    const rx = options.rx || 0;
    const fill = options.fill || `url(#grad-${safeId})`;
    const stroke = options.stroke === false ? 'none' : (options.stroke || ink);
    const strokeWidth = options.strokeWidth == null ? baseStroke : options.strokeWidth;
    const opacity = options.opacity == null ? 1 : options.opacity;
    return `<rect x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${width.toFixed(2)}" height="${height.toFixed(2)}" rx="${rx.toFixed(2)}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}" opacity="${opacity}"/>`;
  }

  function polygon(points, options = {}) {
    const fill = options.fill || `url(#grad-${safeId})`;
    const stroke = options.stroke === false ? 'none' : (options.stroke || ink);
    const strokeWidth = options.strokeWidth == null ? baseStroke : options.strokeWidth;
    const opacity = options.opacity == null ? 1 : options.opacity;
    return `<polygon points="${points.map(p => `${p[0].toFixed(2)},${p[1].toFixed(2)}`).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}" opacity="${opacity}"/>`;
  }

  function path(d, options = {}) {
    const fill = options.fill || `url(#grad-${safeId})`;
    const stroke = options.stroke === false ? 'none' : (options.stroke || ink);
    const strokeWidth = options.strokeWidth == null ? baseStroke : options.strokeWidth;
    const opacity = options.opacity == null ? 1 : options.opacity;
    return `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}" opacity="${opacity}"/>`;
  }

  function line(x1, y1, x2, y2, options = {}) {
    const stroke = options.stroke || ink;
    const strokeWidth = options.strokeWidth == null ? baseStroke * 0.65 : options.strokeWidth;
    const opacity = options.opacity == null ? 0.35 : options.opacity;
    return `<line x1="${x1.toFixed(2)}" y1="${y1.toFixed(2)}" x2="${x2.toFixed(2)}" y2="${y2.toFixed(2)}" stroke="${stroke}" stroke-width="${strokeWidth}" opacity="${opacity}"/>`;
  }

  function facadeGrid(x, y, width, height, cols, rows, options = {}) {
    let markup = '';
    const insetX = width * (options.insetX == null ? 0.12 : options.insetX);
    const insetY = height * (options.insetY == null ? 0.05 : options.insetY);
    const left = x + insetX;
    const right = x + width - insetX;
    const top = y + insetY;
    const bottom = y + height - insetY;

    for (let i = 1; i < cols; i += 1) {
      const px = left + ((right - left) * i / cols);
      markup += line(px, top, px, bottom, { stroke: glow, opacity: 0.22, strokeWidth: baseStroke * 0.55 });
    }
    for (let i = 1; i < rows; i += 1) {
      const py = top + ((bottom - top) * i / rows);
      markup += line(left, py, right, py, { stroke: glow, opacity: 0.18, strokeWidth: baseStroke * 0.5 });
    }
    return markup;
  }

  function stackedSegments(xCenter, topY, totalHeight, segmentCount, topWidth, bottomWidth, gapRatio, options = {}) {
    const gap = totalHeight * gapRatio;
    const segmentHeight = (totalHeight - gap * (segmentCount - 1)) / segmentCount;
    let markup = '';
    for (let i = 0; i < segmentCount; i += 1) {
      const t = segmentCount === 1 ? 0 : i / (segmentCount - 1);
      const segWidth = topWidth + (bottomWidth - topWidth) * t;
      const y = topY + i * (segmentHeight + gap);
      const x = xCenter - segWidth / 2;
      markup += rect(x, y, segWidth, segmentHeight, options);
      markup += facadeGrid(x, y, segWidth, segmentHeight, Math.max(3, Math.round(segWidth / 7)), Math.max(3, Math.round(segmentHeight / 14)));
      markup += rect(x + segWidth * 0.14, y + segmentHeight * 0.1, segWidth * 0.72, segmentHeight * 0.12, { fill: steel, stroke: false, opacity: 0.55 });
    }
    return markup;
  }

  const defs = `
    <defs>
      <linearGradient id="grad-${safeId}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#1f8fda"/>
        <stop offset="45%" stop-color="#0a4f80"/>
        <stop offset="100%" stop-color="#03111f"/>
      </linearGradient>
      <linearGradient id="metal-${safeId}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#d9f0ff"/>
        <stop offset="100%" stop-color="#4da6df"/>
      </linearGradient>
      <linearGradient id="gold-${safeId}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#f5d56a"/>
        <stop offset="100%" stop-color="#8b6413"/>
      </linearGradient>
    </defs>`;

  let art = '';
  const mx = w / 2;
  const ground = h;

  switch (id) {
    case 'shanghai-tower': {
      art += path(`M ${mx - w * 0.20} ${ground} Q ${mx - w * 0.23} ${h * 0.64} ${mx - w * 0.16} ${h * 0.34} Q ${mx - w * 0.09} ${h * 0.10} ${mx} ${h * 0.02} Q ${mx + w * 0.10} ${h * 0.12} ${mx + w * 0.16} ${h * 0.36} Q ${mx + w * 0.21} ${h * 0.62} ${mx + w * 0.15} ${ground} Z`);
      art += facadeGrid(mx - w * 0.13, h * 0.08, w * 0.26, h * 0.88, 5, 17, { insetX: 0.16, insetY: 0.03 });
      [0.18, 0.33, 0.49, 0.66, 0.82].forEach((y) => {
        art += path(`M ${mx - w * 0.14} ${h * y} Q ${mx} ${h * (y - 0.03)} ${mx + w * 0.12} ${h * y}`, { fill: 'none', stroke: glow, strokeWidth: baseStroke * 0.8, opacity: 0.42 });
      });
      art += line(mx, h * 0.03, mx, ground, { stroke: glow, opacity: 0.24 });
      art += rect(mx - w * 0.04, h * 0.01, w * 0.08, h * 0.04, { fill: 'url(#metal-' + safeId + ')' });
      break;
    }
    case 'one-canada-square': {
      const shaftW = w * 0.42;
      const x = mx - shaftW / 2;
      const roofY = h * 0.16;
      art += polygon([[mx - shaftW * 0.42, roofY], [mx, h * 0.03], [mx + shaftW * 0.42, roofY]], { fill: 'url(#metal-' + safeId + ')' });
      art += rect(x, roofY, shaftW, h * 0.84);
      art += facadeGrid(x, roofY, shaftW, h * 0.84, 5, 14);
      art += line(mx, h * 0.03, mx, roofY + h * 0.08, { stroke: glow, opacity: 0.55 });
      break;
    }
    case '101-collins-street': {
      const baseW = w * 0.44;
      const baseX = mx - baseW / 2;
      art += rect(baseX, h * 0.26, baseW, h * 0.74);
      art += facadeGrid(baseX, h * 0.26, baseW, h * 0.74, 5, 14);
      art += rect(mx - w * 0.13, h * 0.18, w * 0.26, h * 0.08);
      art += polygon([[mx - w * 0.08, h * 0.18], [mx, h * 0.08], [mx + w * 0.08, h * 0.18]], { fill: 'url(#metal-' + safeId + ')' });
      art += line(mx, h * 0.08, mx, 0, { stroke: ink, strokeWidth: baseStroke * 0.8, opacity: 0.9 });
      art += rect(baseX - w * 0.04, h * 0.86, baseW + w * 0.08, h * 0.05, { fill: steel, stroke: false, opacity: 0.45 });
      break;
    }
    case 'taipei-101': {
      art += line(mx, h * 0.04, mx, 0, { stroke: ink, strokeWidth: baseStroke * 0.8, opacity: 0.95 });
      art += rect(mx - w * 0.03, h * 0.04, w * 0.06, h * 0.05, { fill: 'url(#metal-' + safeId + ')' });
      art += stackedSegments(mx, h * 0.09, h * 0.87, 8, w * 0.16, w * 0.48, 0.02, {});
      [0.18, 0.30, 0.42, 0.54, 0.66, 0.78, 0.90].forEach((y) => {
        art += rect(mx - w * 0.22, h * y, w * 0.44, h * 0.02, { fill: steel, stroke: false, opacity: 0.75 });
      });
      break;
    }
    case 'eureka-tower': {
      const shaftW = w * 0.46;
      const x = mx - shaftW / 2;
      art += rect(x, h * 0.12, shaftW, h * 0.88, { rx: w * 0.01 });
      art += facadeGrid(x, h * 0.12, shaftW, h * 0.88, 6, 14);
      art += rect(x, h * 0.12, shaftW, h * 0.19, { fill: 'url(#grad-' + safeId + ')' });
      art += polygon([[x + shaftW * 0.72, h * 0.12], [x + shaftW, h * 0.12], [x + shaftW, h * 0.20], [x + shaftW * 0.56, h * 0.28]], { fill: 'url(#grad-' + safeId + ')' });
      art += line(mx, h * 0.12, mx, ground, { stroke: glow, opacity: 0.25 });
      break;
    }
    case 'zifeng-tower': {
      art += path(`M ${mx - w * 0.22} ${ground} L ${mx - w * 0.16} ${h * 0.28} Q ${mx - w * 0.11} ${h * 0.08} ${mx} ${h * 0.04} Q ${mx + w * 0.11} ${h * 0.08} ${mx + w * 0.16} ${h * 0.28} L ${mx + w * 0.22} ${ground} Z`);
      art += facadeGrid(mx - w * 0.19, h * 0.10, w * 0.38, h * 0.90, 5, 15, { insetX: 0.18 });
      art += rect(mx - w * 0.07, h * 0.02, w * 0.14, h * 0.04, { fill: 'url(#metal-' + safeId + ')' });
      art += rect(mx - w * 0.12, h * 0.90, w * 0.24, h * 0.04, { fill: steel, stroke: false, opacity: 0.65 });
      break;
    }
    case 'burj-khalifa': {
      art += polygon([[mx - w * 0.23, ground], [mx - w * 0.15, h * 0.78], [mx - w * 0.08, h * 0.78], [mx - w * 0.04, h * 0.54], [mx + w * 0.04, h * 0.54], [mx + w * 0.08, h * 0.34], [mx + w * 0.02, h * 0.34], [mx + w * 0.01, h * 0.18], [mx, 0], [mx - w * 0.02, h * 0.18], [mx - w * 0.08, h * 0.34], [mx - w * 0.14, h * 0.34], [mx - w * 0.18, h * 0.54], [mx - w * 0.22, h * 0.54], [mx - w * 0.28, h * 0.78], [mx - w * 0.32, ground]], { fill: `url(#grad-${safeId})` });
      art += polygon([[mx + w * 0.23, ground], [mx + w * 0.15, h * 0.78], [mx + w * 0.08, h * 0.78], [mx + w * 0.04, h * 0.54], [mx - w * 0.04, h * 0.54], [mx - w * 0.08, h * 0.34], [mx - w * 0.02, h * 0.34], [mx - w * 0.01, h * 0.18], [mx, 0], [mx + w * 0.02, h * 0.18], [mx + w * 0.08, h * 0.34], [mx + w * 0.14, h * 0.34], [mx + w * 0.18, h * 0.54], [mx + w * 0.22, h * 0.54], [mx + w * 0.28, h * 0.78], [mx + w * 0.32, ground]], { fill: `url(#grad-${safeId})`, opacity: 0.7 });
      art += line(mx, 0, mx, ground, { stroke: glow, opacity: 0.34 });
      [0.34, 0.54, 0.78].forEach((y) => {
        art += rect(mx - w * 0.15, h * y, w * 0.30, h * 0.015, { fill: steel, stroke: false, opacity: 0.6 });
      });
      break;
    }
    case 'al-hamra-tower': {
      art += path(`M ${mx - w * 0.20} ${ground} L ${mx - w * 0.18} ${h * 0.16} Q ${mx - w * 0.02} ${h * 0.02} ${mx + w * 0.18} ${h * 0.10} L ${mx + w * 0.10} ${ground} Z`);
      art += facadeGrid(mx - w * 0.17, h * 0.12, w * 0.26, h * 0.88, 4, 14);
      art += path(`M ${mx + w * 0.05} ${ground} Q ${mx + w * 0.14} ${h * 0.58} ${mx + w * 0.18} ${h * 0.10}`, { fill: 'none', stroke: ink, strokeWidth: baseStroke * 1.1, opacity: 0.9 });
      art += rect(mx - w * 0.10, h * 0.88, w * 0.14, h * 0.05, { fill: steel, stroke: false, opacity: 0.55 });
      break;
    }
    case 'heron-tower': {
      const shaftW = w * 0.40;
      const x = mx - shaftW / 2;
      art += rect(x, h * 0.10, shaftW, h * 0.90);
      art += facadeGrid(x, h * 0.10, shaftW, h * 0.90, 5, 16);
      art += line(mx, h * 0.10, mx, 0, { stroke: ink, strokeWidth: baseStroke * 0.8, opacity: 0.9 });
      for (let i = 0; i < 5; i += 1) {
        const y1 = h * (0.22 + i * 0.12);
        const y2 = y1 + h * 0.10;
        art += line(x + shaftW * 0.18, y1, x + shaftW * 0.82, y2, { stroke: glow, opacity: 0.35 });
        art += line(x + shaftW * 0.82, y1, x + shaftW * 0.18, y2, { stroke: glow, opacity: 0.35 });
      }
      break;
    }
    case 'lotte-world-tower': {
      art += path(`M ${mx - w * 0.18} ${ground} Q ${mx - w * 0.15} ${h * 0.66} ${mx - w * 0.08} ${h * 0.28} Q ${mx - w * 0.03} ${h * 0.08} ${mx} ${h * 0.02} Q ${mx + w * 0.03} ${h * 0.08} ${mx + w * 0.08} ${h * 0.28} Q ${mx + w * 0.15} ${h * 0.66} ${mx + w * 0.18} ${ground} Z`);
      art += facadeGrid(mx - w * 0.14, h * 0.08, w * 0.28, h * 0.92, 4, 16, { insetX: 0.14, insetY: 0.04 });
      art += line(mx, h * 0.04, mx, ground, { stroke: glow, opacity: 0.28 });
      art += rect(mx - w * 0.05, h * 0.02, w * 0.10, h * 0.03, { fill: 'url(#metal-' + safeId + ')' });
      break;
    }
    default: {
      const shaftW = w * 0.42;
      const x = mx - shaftW / 2;
      art += rect(x, h * 0.18, shaftW, h * 0.82);
      art += facadeGrid(x, h * 0.18, shaftW, h * 0.82, 5, 14);
      art += polygon([[mx - shaftW * 0.2, h * 0.18], [mx, h * 0.04], [mx + shaftW * 0.2, h * 0.18]], { fill: 'url(#metal-' + safeId + ')' });
    }
  }

  if (mode !== 'timeline') {
    art += rect(w * 0.10, ground - h * 0.015, w * 0.80, h * 0.015, { fill: deep, stroke: false, opacity: 0.85 });
  }

  return `${defs}<g class="tower tower-${safeId}" transform="scale(${detailScale} 1) translate(${((1 - detailScale) * w) / (2 * detailScale)} 0)">${art}</g>`;
}
