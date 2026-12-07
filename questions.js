/* Element question data: the daily bank (SEED) and the themed packs (THEME_PACKS). */
/* ================= SEED DATA =================
   Answer lines: "Answer|tier|tag|alias;alias|field note"   (tag: R = Rare Earth, C = Too Clever) */
const SEED = [
 {slot:0, questions:[
  {cat:'Chemistry',prompt:'Name an element whose chemical symbol is a single letter.',a:`Oxygen|1||O|Makes up about 21% of the air and nearly half the mass of Earth’s crust.
Hydrogen|1||H|The most abundant element in the universe — about three-quarters of normal matter by mass.
Carbon|2||C|Forms more compounds than almost any other element and is the backbone of all known life.
Nitrogen|3||N|About 78% of every breath you take is nitrogen gas.
Sulfur|4||S;Sulphur|Volcanic sulfur was once called brimstone.
Potassium|4||K|Its symbol K comes from kalium; drop it in water and it bursts into lilac flame.
Iodine|5||I|Your thyroid needs it to make hormones — that’s why table salt is often iodised.
Fluorine|5||F|The most electronegative element; fluoride in toothpaste helps harden tooth enamel.
Phosphorus|5||P|First isolated in 1669 by Hennig Brand — from boiled-down urine.
Uranium|6||U|Named after the planet Uranus, discovered only eight years earlier.
Boron|6||B|Borosilicate lab glass shrugs off sudden temperature changes thanks to boron.
Tungsten|8|C|W;Wolfram|Highest melting point of any metal, about 3,422 °C; its symbol W comes from wolfram.
Vanadium|9||V|Named after Vanadís, a name of the Norse goddess Freyja.
Yttrium|10|R|Y|Named for Ytterby, a Swedish village that also lent its name to ytterbium, terbium and erbium.`},
  {cat:'Human Biology',prompt:'Name a bone in the human body.',a:`Femur|1||Thigh bone|The longest and strongest bone in the body.
Skull|1||Cranium|An adult skull is 22 bones, most locked together by wavy joints called sutures.
Rib|1||Ribs|Most people have 12 pairs; the lowest two pairs are called floating ribs.
Humerus|2|||The “funny bone” tingle is the ulnar nerve pressed against the humerus at the elbow.
Tibia|2||Shin bone;Shinbone|The shinbone carries most of your body weight, far more than the fibula beside it.
Vertebra|2||Vertebrae;Spine|The spine usually has 33 vertebrae, several fused into the sacrum and coccyx.
Pelvis|3||Hip bone;Hipbone|Its shape helps forensic scientists estimate the sex of a skeleton.
Clavicle|3||Collarbone;Collar bone|One of the most often broken bones, usually from falling on an outstretched arm.
Radius|3|||The thumb-side forearm bone; it rolls around the ulna when you turn your palm over.
Patella|3||Kneecap;Knee cap|The body’s largest sesamoid bone — it grows inside a tendon.
Ulna|4|||The pinky-side forearm bone; its tip forms the point of your elbow.
Fibula|4|||Carries little weight, so surgeons sometimes borrow pieces of it for grafts.
Scapula|4||Shoulder blade|The shoulder blade is held on mostly by muscles, not big joints.
Sternum|5||Breastbone|Doctors can sample bone marrow from the breastbone.
Mandible|5||Jawbone;Jaw bone|The only skull bone that moves freely — every bite and word uses it.
Coccyx|6||Tailbone;Tail bone|The tailbone is 3–5 tiny vertebrae fused together.
Hyoid|9|C|Hyoid bone|The only bone that doesn’t form a joint with another bone; it anchors your tongue.
Stapes|10|R|Stirrup|The smallest bone in the body, about 3 mm long, it passes sound vibrations to the inner ear.
Sacrum|5|||Five vertebrae fused into one triangle at the base of the spine.
Ilium|6|||The broad, wing-shaped upper part of each hip bone.
Ischium|7||Sit bone|The part of the hip bone you sit on.
Pubis|6||Pubic bone|The front part of the hip bone, joined to its twin in the middle.
Maxilla|6||Upper jaw;Upper jawbone|Your upper jaw, which holds your top teeth.
Zygomatic bone|7||Cheekbone;Zygoma|Your cheekbone.
Nasal bone|6|||Two small bones that form the bridge of your nose.
Frontal bone|5|||Forms your forehead.
Occipital bone|6|||The back of the skull, with the hole your spinal cord passes through.
Parietal bone|6|||A pair of bones forming the top and sides of your skull.
Temporal bone|6|||Holds your middle and inner ear.
Sphenoid|8||Sphenoid bone|A butterfly-shaped bone at the base of the skull.
Ethmoid|8||Ethmoid bone|A light, spongy bone between your eye sockets.
Vomer|9|||A thin blade of bone in the nasal septum, named after a ploughshare.
Lacrimal bone|8|||The smallest bone of the face, beside the tear duct.
Malleus|8||Hammer|The “hammer,” the first of the three tiny ear bones.
Incus|8||Anvil|The “anvil,” the middle one of the three ear bones.
Scaphoid|7|||The most commonly broken wrist bone.
Lunate|8|||A moon-shaped bone in the wrist.
Pisiform|9|||A pea-sized wrist bone — the smallest carpal.
Hamate|8|||A wrist bone with a little hook on it.
Metacarpal|5||Metacarpals|The five long bones of the palm.
Phalanges|4||Phalanx;Finger bones;Toe bones|Finger and toe bones — 56 of them in all.
Metatarsal|5||Metatarsals|The five long bones of the foot.
Calcaneus|6||Heel bone|The heel bone, the largest bone in the foot.
Talus|7||Ankle bone|The ankle bone that links your leg to your foot.
Cuboid|8|||A cube-shaped bone on the outer side of the foot.
Navicular|8|||A boat-shaped bone in the arch of the foot.
Atlas|6||C1|The top vertebra, named after the Titan who held up the sky.
Axis|7||C2|The second vertebra, which lets your head turn side to side.`},
  {cat:'Ecology',prompt:'Name a keystone species.',a:`Gray wolf|1||Wolf;Grey wolf|Wolves returned to Yellowstone in 1995 and reshaped how elk graze along rivers.
Beaver|1|||Beaver dams create wetlands that shelter fish, birds and amphibians.
Sea otter|2|||By eating sea urchins, otters stop kelp forests from being grazed bare.
African elephant|2||Elephant|Elephants push over trees and keep savannas open.
Shark|3||Sharks|Top predators that help keep ocean food webs in balance.
Honeybee|3||Bee;Honey bee|Bees pollinate a large share of the world’s food crops.
Prairie dog|4|||Their burrows aerate soil and shelter owls, snakes and ferrets.
Jaguar|4|||The top predator of Central and South American forests.
Grizzly bear|5||Brown bear|Bears drag salmon into forests, feeding trees with nitrogen from the ocean.
American bison|5||Bison;Buffalo|Grazing and wallowing bison carve the prairie into a patchwork of habitats.
Ochre sea star|6||Pisaster;Starfish;Sea star|The animal Robert Paine studied when he coined the term “keystone species” in 1969.
Hummingbird|6|||Many flowers depend on hummingbirds as their main pollinators.
Parrotfish|7|||Parrotfish graze algae off reefs and grind coral into the sand of many white beaches.
Gopher tortoise|7|||Its burrows shelter more than 350 other species.
Fig tree|8||Fig;Figs|Figs fruit year-round, feeding monkeys, birds and bats when little else is ripe.
Antarctic krill|9|C|Krill|Tiny crustaceans that feed whales, penguins and seals across the Southern Ocean.
Cassowary|10|R||Rainforest gardener of Queensland and New Guinea: it swallows big fruits whole and spreads seeds few other animals can move.
Salmon|3||Pacific salmon|Salmon carry ocean nutrients far up rivers and into forests.
American alligator|5||Alligator|Its “gator holes” hold water through droughts for many other animals.
Hippopotamus|6||Hippo|Hippo dung feeds the food webs of African rivers.
Tiger|4|||A top predator that keeps deer and wild pig numbers in check.
Lion|4|||Shapes how grazing animals use the African savanna.
Dingo|8|||Keeps foxes and feral cats in check in Australia.
Tasmanian devil|8|||As devils declined, feral cats spread across Tasmania.
Snowshoe hare|8|||A key food for lynx — their numbers rise and fall together.
Hornbill|7||Hornbills|Spreads the seeds of big forest fruits in Africa and Asia.
Flying fox|7||Fruit bat;Fruit bats|These big fruit bats pollinate and spread seeds across island forests.
Walrus|8|||Stirs up the seafloor while digging for clams.
Coyote|6|||Where wolves are gone, coyotes keep smaller predators in check.
Woodpecker|6||Woodpeckers|Its old nest holes become homes for owls, bats and many others.`},
  {cat:'Astronomy',prompt:'Name a moon in our solar system.',a:`The Moon|1||Moon;Luna|Drifting away from Earth by about 3.8 cm every year.
Titan|2|||The only moon with a thick atmosphere — and lakes of liquid methane.
Europa|2|||Hides a global saltwater ocean beneath its icy shell.
Ganymede|3|||The largest moon in the solar system, bigger than the planet Mercury.
Io|3|||The most volcanically active world in the solar system.
Callisto|4|||One of the most heavily cratered surfaces known.
Phobos|4|||Spiralling slowly toward Mars; it may break apart in tens of millions of years.
Deimos|5|||The smaller outer moon of Mars, only about 12 km across.
Enceladus|5|||Sprays geysers of water ice from its south pole.
Triton|5|C||Orbits Neptune backwards — probably a captured dwarf planet.
Charon|6|||So big next to Pluto that the pair orbit a point between them.
Mimas|6|||A crater called Herschel stretches about a third of the way across it.
Miranda|7|||Home to Verona Rupes, possibly the tallest cliff in the solar system.
Oberon|7|||The outermost big moon of Uranus, spotted by William Herschel in 1787.
Titania|7|||The largest moon of Uranus.
Iapetus|8|||One side is dark as coal, the other bright as snow.
Nix|9|||A small moon of Pluto, photographed by New Horizons in 2015.
Dactyl|10|R||The first confirmed moon of an asteroid, orbiting 243 Ida and imaged by the Galileo spacecraft in 1993.
Rhea|6|||Saturn’s second-largest moon.
Dione|6|||Scarred by bright ice cliffs.
Tethys|6|||Has a giant crater, Odysseus, and a huge canyon, Ithaca Chasma.
Ariel|7|||The brightest of Uranus’s large moons.
Umbriel|7|||The darkest of Uranus’s large moons.
Puck|9|||A small moon of Uranus found by Voyager 2 in 1985.
Proteus|8|||Neptune’s second-largest moon, dark and lumpy.
Nereid|8|||Has one of the most stretched-out orbits of any moon.
Hydra|9|||Pluto’s outermost known moon.
Kerberos|9|||A tiny moon of Pluto discovered in 2011.
Styx|9|||Pluto’s smallest known moon, found in 2012.
Amalthea|8|||A reddish, potato-shaped moon of Jupiter.
Himalia|9|||The largest of Jupiter’s irregular outer moons.
Phoebe|8|||Orbits Saturn backwards and may be a captured object.
Hyperion|7|||A sponge-like moon that tumbles chaotically.
Janus|8|||Swaps orbits with Epimetheus every four years.
Epimetheus|9|||Shares an orbit with Janus — they trade places every four years.
Pan|9|||A ravioli-shaped moon that sweeps a gap in Saturn’s rings.
Metis|9|||Jupiter’s innermost moon.
Pandora|9|||A small shepherd moon that helps keep Saturn’s F ring narrow.
Prometheus|9|||Shepherds Saturn’s F ring, pulling streamers out of it.
Atlas|9|||A tiny flying-saucer-shaped moon at the edge of Saturn’s A ring.
Calypso|9|||Shares an orbit with Tethys, trailing behind it.
Telesto|9|||Shares Tethys’s orbit, leading the way ahead of it.
Helene|9|||Shares an orbit with Dione.
Daphnis|9|||Makes waves in the edges of a gap in Saturn’s rings.
Thebe|9|||A small inner moon of Jupiter.
Adrastea|9|||One of Jupiter’s innermost moons, feeding its faint rings.
Elara|9|||One of Jupiter’s outer irregular moons.
Larissa|9|||A small, irregular inner moon of Neptune.
Galatea|9|||A small inner moon of Neptune near its rings.
Despina|9|||A small inner moon of Neptune.
Naiad|9|||Neptune’s innermost moon.
Sycorax|9|||The largest irregular moon of Uranus.
Caliban|9|||An irregular moon of Uranus on a backwards orbit.
Cordelia|9|||Uranus’s innermost moon, a shepherd of its rings.
Ophelia|9|||A shepherd moon of Uranus’s brightest ring.
Portia|9|||The second-largest inner moon of Uranus.
Dysnomia|9|||The moon of the dwarf planet Eris.
Hiʻiaka|9||Hiiaka|The larger moon of the dwarf planet Haumea.
Namaka|9|||The smaller moon of the dwarf planet Haumea.
Vanth|9|||The moon of Orcus, a large object beyond Neptune.
Weywot|9|||The moon of Quaoar, a large object beyond Neptune.`},
  {cat:'Cell Biology',prompt:'Name an organelle found in eukaryotic cells.',a:`Nucleus|1|||Holds most of the cell’s DNA.
Mitochondrion|1||Mitochondria|Makes most of the cell’s ATP and carries its own small genome.
Chloroplast|2||Chloroplasts|Captures sunlight for photosynthesis; descended from ancient cyanobacteria.
Ribosome|2||Ribosomes|Builds proteins by reading messenger RNA.
Golgi apparatus|3||Golgi;Golgi body|Packages and ships proteins — the cell’s post office.
Endoplasmic reticulum|3||ER;Rough ER;Smooth ER|Rough ER is studded with ribosomes; smooth ER makes lipids.
Lysosome|4||Lysosomes|A bag of enzymes that digests worn-out parts and invaders.
Vacuole|4||Central vacuole|In plant cells it can fill most of the cell and keeps it firm.
Vesicle|5||Vesicles|Tiny membrane bubbles that carry cargo around and out of the cell.
Centriole|5||Centrioles|Barrels of microtubules that help organise cell division in animal cells.
Flagellum|6||Flagella|A whip-like tail — sperm cells swim with one.
Peroxisome|6||Peroxisomes|Breaks down fatty acids and neutralises hydrogen peroxide.
Nucleolus|6|||The spot in the nucleus where ribosome parts are made.
Cilium|7||Cilia|Cilia line your airways and sweep mucus up and out of the lungs.
Contractile vacuole|8|||Pumps extra water out of freshwater protists so they don’t burst.
Amyloplast|9|C||Starch-filled plastids that help plant roots sense which way is down.
Glyoxysome|9|||Lets sprouting seeds turn stored fat into sugar.
Hydrogenosome|10|R||A mitochondrion relative in some oxygen-free protists that makes ATP and gives off hydrogen gas.
Plastid|6||Plastids|A family of plant organelles that includes chloroplasts.
Cell membrane|2||Plasma membrane;Membrane|Controls what enters and leaves every cell.
Cell wall|3|||A rigid layer of cellulose around plant cells.
Cytoskeleton|5|||A scaffold of protein fibres that shapes and moves the cell.
Microtubule|6||Microtubules|Hollow protein tubes that form the spindle during division.
Centrosome|6|||The cell’s main microtubule-organising centre.
Nuclear envelope|6||Nuclear membrane|A double membrane around the nucleus, studded with pores.
Endosome|7||Endosomes|Sorts material the cell has brought in.
Chromoplast|8||Chromoplasts|Gives ripe tomatoes and carrots their colour.
Leucoplast|8||Leucoplasts|Colourless plastids that store starch, oil or protein.
Microvilli|7||Microvillus|Tiny fingers that boost the gut’s absorbing surface.
Phagosome|8|||A bubble holding something the cell has swallowed.
Lipid droplet|8|||The cell’s fat store.
Eyespot|9||Stigma|A light-sensing spot that lets Euglena swim toward light.
Proteasome|8|||Shreds unwanted proteins.
Melanosome|9|||Makes and stores the pigment melanin.
Acrosome|9|||An enzyme-filled cap on sperm for getting into the egg.
Glycosome|9|||A peroxisome-like organelle in trypanosome parasites.
Plasmodesmata|8||Plasmodesma|Channels through plant cell walls that connect neighbouring cells.
Tonoplast|9|||The membrane around a plant cell’s central vacuole.`},
  {cat:'Physics',prompt:'Name an SI unit named after a scientist.',a:`Newton|1||N|One newton is roughly the weight of a small apple.
Watt|1||W|Named for James Watt, who made steam engines far more efficient.
Volt|2||V|Named after Alessandro Volta, who built the first battery in 1800.
Ampere|2||Amp;A|Named after André-Marie Ampère, a founder of electromagnetism.
Joule|2||J|James Joule showed that heat and mechanical work are the same kind of thing.
Ohm|3|||Georg Ohm worked out how voltage, current and resistance relate.
Pascal|3||Pa|Air pressure at sea level is about 101,325 pascals.
Hertz|3||Hz|Heinrich Hertz was the first to prove radio waves exist.
Coulomb|4||C|Coulomb measured the force between charges with a twisting torsion balance.
Tesla|4||T|Hospital MRI scanners usually run at 1.5 to 3 tesla.
Farad|5||F|Named after Michael Faraday; one farad is a huge amount of capacitance.
Henry|6||H|Joseph Henry discovered self-induction around the same time as Faraday.
Weber|7||Wb|Measures magnetic flux; named for Wilhelm Weber.
Siemens|7||S|Measures electrical conductance — the inverse of the ohm.
Becquerel|7||Bq|One radioactive decay per second; Becquerel discovered radioactivity in 1896.
Degree Celsius|8|C|Celsius|An SI derived unit — and Celsius’s original scale ran backwards, with 0 for boiling.
Gray|9||Gy|Measures absorbed radiation dose; named for Louis Harold Gray.
Sievert|10|R|Sv|Measures the biological effect of ionising radiation; named for Swedish medical physicist Rolf Sievert.
Kelvin|2||K|The SI unit of temperature, named after Lord Kelvin.`},
  {cat:'Earth Science',prompt:'Name a type of rock.',a:`Granite|1|||Coarse crystals of quartz and feldspar; much of the continents is made of it.
Limestone|2|||Often built from the shells and skeletons of sea creatures.
Sandstone|2|||Cemented sand grains — Uluru is a giant block of sandstone.
Marble|2|||Limestone transformed by heat and pressure.
Basalt|3|||The most common volcanic rock; it forms the ocean floors.
Obsidian|3|||Volcanic glass that can break to an edge sharper than a steel scalpel.
Slate|3|||Splits into thin sheets, perfect for roof tiles.
Shale|4|||The most common sedimentary rock, made from compacted mud.
Pumice|4|||So full of gas bubbles that it floats on water.
Coal|5|C||A sedimentary rock made from ancient plants.
Quartzite|5|||Sandstone recrystallised into one of the toughest common rocks.
Gneiss|5|||Banded rock that includes some of Earth’s oldest crust, about 4 billion years old.
Schist|6|||Flat flakes of mica make it sparkle.
Conglomerate|6|||Rounded pebbles cemented together, often by ancient rivers.
Andesite|7|||Named after the Andes, where it is common.
Rhyolite|7|||Granite’s volcanic twin: same chemistry, tiny crystals.
Peridotite|8|||Makes up most of Earth’s upper mantle.
Komatiite|10|R||An ultramafic lava, mostly from the Archean, that erupted near 1,600 °C; named for the Komati River in South Africa.
Breccia|6|||Sharp, angular broken rock cemented together.
Tuff|6|||Rock made from compacted volcanic ash.
Diorite|6|||A speckled black-and-white igneous rock.
Gabbro|6|||The coarse-grained twin of basalt, common in ocean crust.
Dolomite|6||Dolostone|A limestone-like rock rich in magnesium.
Chert|6||Flint|Hard, glassy silica rock; flint is the variety early humans made tools from.
Mudstone|5|||Hardened mud that doesn’t split into sheets like shale.
Siltstone|6|||Made of grains between sand and clay in size.
Rock salt|5||Halite|Left behind when ancient seas evaporated.
Travertine|6|||Banded limestone deposited by hot springs.
Pegmatite|7|||Igneous rock with giant crystals, sometimes metres long.
Scoria|7|||Dark, bubbly volcanic rock that sinks, unlike pumice.
Phyllite|8|||A shiny metamorphic rock between slate and schist.
Hornfels|8|||A tough rock baked by nearby magma.
Amphibolite|8|||A dark metamorphic rock rich in amphibole.
Serpentinite|8|||A greenish, slippery rock formed when mantle rock meets water.
Kimberlite|8|||The volcanic rock that carries diamonds up from the mantle.
Eclogite|9|||A dense red-and-green rock formed deep in subduction zones.
Migmatite|9|||A partly melted rock with swirling light and dark bands.
Greywacke|9||Graywacke|A dark, gritty sandstone laid down by underwater avalanches.
Chalk|3|||A soft white limestone made of tiny plankton shells, like the White Cliffs of Dover.
Soapstone|7||Steatite|A soft, soapy-feeling rock used for carvings.
Dolerite|7||Diabase|A dark igneous rock often found in dykes; Stonehenge’s bluestones are mostly dolerite.
Ignimbrite|8|||Rock left by a scorching flow of volcanic ash and gas.
Lava|4|C|Lava rock|Cooled lava becomes volcanic rock such as basalt.`}]},
 {slot:1, questions:[
  {cat:'Chemistry',prompt:'Name a noble gas or a halogen.',a:`Helium|1||He|Spotted in the Sun’s light in 1868, decades before it was found on Earth.
Chlorine|1||Cl|Used to disinfect drinking water and swimming pools.
Neon|2||Ne|Glows red-orange in a discharge tube — the classic neon sign.
Fluorine|2||F|So reactive it can force even xenon, a noble gas, into compounds.
Argon|3||Ar|About 0.9% of the air — far more than carbon dioxide.
Iodine|3||I|Gently heated, it turns straight from solid into violet vapour.
Bromine|4||Br|One of only two elements that are liquid at room temperature.
Krypton|4||Kr|From 1960 to 1983 the metre was defined by light from krypton-86.
Xenon|5||Xe|Spacecraft ion thrusters fire xenon to push themselves along.
Radon|5||Rn|A radioactive gas that can seep into basements from the ground.
Astatine|8||At|So rare that only a tiny amount exists in Earth’s crust at any moment.
Tennessine|9|C|Ts|Element 117, named for Tennessee, home of Oak Ridge National Laboratory.
Oganesson|10|R|Og|Element 118, named after physicist Yuri Oganessian — one of only two elements named for a living person.`},
  {cat:'Human Biology',prompt:'Name a hormone made in the human body.',a:`Insulin|1|||Lets cells take in glucose; first used to treat diabetes in 1922.
Adrenaline|1||Epinephrine|Triggers the fight-or-flight response within seconds.
Testosterone|1|||Made mostly in the testes, with smaller amounts from the ovaries and adrenal glands.
Estrogen|2||Oestrogen;Estradiol|Besides reproduction, it helps keep bones strong.
Cortisol|2|||The main stress hormone; levels peak soon after you wake up.
Melatonin|3|||Released in darkness by the pineal gland to signal night-time.
Oxytocin|3|||Drives contractions in childbirth and the release of breast milk.
Thyroxine|4||T4;Thyroid hormone|Carries four iodine atoms — hence the name T4.
Glucagon|4|||Insulin’s opposite: it raises blood sugar.
Progesterone|4|||Prepares the lining of the uterus for pregnancy.
Growth hormone|4||HGH;Somatotropin|Made by the pituitary, with the biggest pulses during deep sleep.
Leptin|6|||Made by fat cells; it tells the brain how much energy is stored.
Vasopressin|6||ADH;Antidiuretic hormone|Helps the kidneys hold on to water — alcohol blocks it.
Ghrelin|7|||The “hunger hormone,” released mainly by the stomach.
Aldosterone|7|||Tells the kidneys to keep sodium, helping control blood pressure.
Calcitonin|8|||Made by the thyroid; it helps lower calcium in the blood.
Erythropoietin|9|C|EPO|Made mainly by the kidneys; it tells bone marrow to make red blood cells.
Secretin|10|R||The first hormone ever discovered, by Bayliss and Starling in 1902; it tells the pancreas to release bicarbonate.
Prolactin|6|||Triggers milk production after birth.
Follicle-stimulating hormone|6||FSH|Helps eggs mature and supports sperm production.
Luteinising hormone|6||LH;Luteinizing hormone|A surge of it triggers ovulation.
Thyroid-stimulating hormone|6||TSH|The pituitary’s signal telling the thyroid to get to work.
ACTH|7||Adrenocorticotropic hormone;Corticotropin|Tells the adrenal glands to release cortisol.
Noradrenaline|4||Norepinephrine|Works with adrenaline to raise heart rate and alertness.
Triiodothyronine|7||T3|The more active form of thyroid hormone.
Parathyroid hormone|6||PTH|Raises blood calcium by drawing it from bone.
hCG|6||Human chorionic gonadotropin|The hormone that pregnancy tests detect.
Gastrin|8|||Tells the stomach to release acid.
Cholecystokinin|8||CCK|Makes the gallbladder squeeze out bile and helps you feel full.
Somatostatin|8|||Puts the brakes on growth hormone and insulin.
Orexin|8||Hypocretin|Helps keep you awake; losing it causes narcolepsy.
Atrial natriuretic peptide|9||ANP|Released by the heart to lower blood pressure.
Thymosin|9|||Made by the thymus to help T cells mature.
Relaxin|9|||Loosens ligaments during pregnancy.
Adiponectin|9|||A fat-cell hormone that helps the body respond to insulin.
Inhibin|9|||Damps down the release of FSH.
Serotonin|3|||Best known as a brain chemical, but most of the body’s serotonin is made in the gut.
Dopamine|3|||Works as a hormone too: it stops the pituitary releasing prolactin.
Endorphins|4||Endorphin|The body’s natural painkillers, released during hard exercise.
GLP-1|6||Glucagon-like peptide-1|A gut hormone that boosts insulin; modern weight-loss drugs copy it.
Angiotensin|7||Angiotensin II|Narrows blood vessels to raise blood pressure.
Calcitriol|7||Active vitamin D|The active form of vitamin D, made in the kidneys.
DHEA|7||Dehydroepiandrosterone|Made by the adrenal glands; levels fall with age.
GnRH|7||Gonadotropin-releasing hormone|Released by the brain to start puberty.
TRH|8||Thyrotropin-releasing hormone|The brain’s first signal in the chain that controls the thyroid.
CRH|8||Corticotropin-releasing hormone|Starts the body’s stress-hormone chain in the brain.
Renin|8|||Released by the kidneys when blood pressure drops.
Motilin|9|||A gut hormone that drives the “housekeeping” waves between meals.`},
  {cat:'Ecology',prompt:'Name a biome or major ecosystem type.',a:`Desert|1|||Defined by low rainfall, not heat — Antarctica counts as a desert.
Tropical rainforest|1||Rainforest;Rain forest|A small slice of Earth’s land, but home to over half of known species.
Tundra|2|||Its ground holds permafrost that stays frozen all year.
Grassland|2||Prairie|Some of the world’s richest farm soils formed under grasslands.
Savanna|3||Savannah|Grassland dotted with trees, home to East Africa’s great migrations.
Taiga|3||Boreal forest|The boreal forest is the largest land biome on Earth.
Temperate deciduous forest|3||Temperate forest;Deciduous forest|Its trees drop their leaves each autumn to get through winter.
Coral reef|4||Reef|Under 1% of the ocean floor, yet home to about a quarter of marine species.
Wetland|4||Marsh;Swamp|Peat wetlands store more carbon than all the world’s forests combined.
Alpine|5|||Above the tree line, plants grow low and cushion-shaped to dodge the wind.
Steppe|5|||Dry, treeless grassland stretching across central Asia.
Chaparral|6|||Fire-adapted shrubland; some seeds only sprout after a blaze.
Mangrove|6||Mangroves|Trees that grow in salt water and shield coasts from storms.
Estuary|6|||Where rivers meet the sea — a nursery for many fish.
Kelp forest|7|||Giant kelp can grow about 60 cm in a single day.
Cloud forest|8|||Trees here catch water straight from passing clouds.
Hydrothermal vent|9|C|Deep-sea vent;Black smoker|Whole ecosystems run on chemical energy instead of sunlight.
Fynbos|10|R||Fine-leaved shrubland of the Cape Floristic Region, the smallest of Earth’s six floral kingdoms.
Temperate rainforest|6|||Mossy, misty forests like those of the Pacific Northwest and New Zealand.
Coniferous forest|5||Temperate coniferous forest;Pine forest|Needle-leaved evergreen forests of cool climates.
Lake|3||Lakes;Freshwater lake|Deep lakes split into warm and cold layers in summer.
River|3||Rivers;Stream|Flowing freshwater ecosystems that change from source to mouth.
Open ocean|4||Ocean;Pelagic zone|The largest habitat on Earth by volume.
Deep sea|5||Abyssal zone;Deep ocean|Dark, cold and crushing — most of the ocean is deep sea.
Polar ice|5||Ice cap;Sea ice;Ice sheet|Algae living in sea ice feed krill from below.
Salt marsh|6||Saltmarsh|Tidal coastal grasslands that lock away lots of carbon.
Peat bog|6||Bog;Peatland|Waterlogged, acidic wetlands that can preserve bodies for thousands of years.
Rocky shore|6||Intertidal zone;Rock pool|Life here is arranged by how long it’s exposed at low tide.
Seagrass meadow|7||Seagrass|Underwater flowering plants that feed dugongs and turtles.
Pampas|6|||Fertile grasslands of Argentina and Uruguay.
Polar desert|7|||Antarctica’s Dry Valleys get almost no snow or rain.
Sand dune|7||Dunes;Sand dunes|Shifting sand with specially adapted plants and beetles.
Cave|8||Caves|Dark ecosystems home to blind fish and salamanders.
Montane grassland|8||Páramo;Paramo|High-altitude grasslands like the páramo of the Andes.`},
  {cat:'Astronomy',prompt:'Name one of the 88 official constellations.',a:`Orion|1|||Its shoulder star Betelgeuse is a red supergiant.
Ursa Major|1||Great Bear|Holds the Big Dipper, whose pointer stars lead to Polaris.
Cassiopeia|2|||A bright W (or M) shape near the North Star.
Scorpius|2||Scorpio|Its red heart is Antares, a supergiant star.
Leo|3|||The Leonid meteor shower seems to pour out of Leo each November.
Taurus|3|||Home to the Pleiades cluster and the Crab Nebula.
Gemini|3|||The twins Castor and Pollux are its two brightest stars.
Cygnus|4|||The swan flies along the Milky Way and contains the Northern Cross.
Andromeda|4|||Holds the Andromeda Galaxy, visible by eye 2.5 million light-years away.
Ursa Minor|4||Little Bear|Polaris, the North Star, sits at the tip of its handle.
Lyra|5|||Its star Vega will be the pole star in about 12,000 years.
Pegasus|5|||Its Great Square is a big autumn sky landmark.
Hercules|5|||Holds M13, a ball of hundreds of thousands of stars.
Draco|6|||Its star Thuban was the pole star about 4,700 years ago.
Crux|6||Southern Cross|The smallest of all 88 constellations.
Monoceros|8|||The unicorn sits inside the Winter Triangle.
Camelopardalis|9|C||The giraffe — big but faint, near the north celestial pole.
Microscopium|10|R||A faint southern constellation shaped by Lacaille in the 1750s and named for the microscope.
Aquarius|4|||The water-bearer.
Aries|4|||The ram; the Sun used to be here at the spring equinox.
Cancer|4|||The crab; home of the Beehive Cluster.
Capricornus|4||Capricorn|The sea-goat.
Libra|4|||The scales — the only zodiac sign that isn’t a living thing.
Pisces|4|||The fishes; the Sun is here at the spring equinox today.
Sagittarius|4|||The archer, pointing toward the centre of the Milky Way.
Virgo|4|||The maiden, the largest zodiac constellation.
Canis Major|4|||The great dog, home of Sirius.
Canis Minor|6|||The little dog, home of Procyon.
Ophiuchus|6|||The serpent-bearer — the “13th sign” the Sun passes through.
Boötes|6|||The herdsman, home of Arcturus.
Auriga|6|||The charioteer, home of Capella.
Perseus|5|||The hero; the Perseids seem to come from here.
Cepheus|6|||The king, Cassiopeia’s husband.
Corona Borealis|7|||The northern crown, a neat semicircle of stars.
Delphinus|7|||The dolphin, small but easy to spot.
Aquila|6|||The eagle, home of Altair.
Vulpecula|8|||The little fox.
Sagitta|8|||The arrow, the third-smallest constellation.
Lupus|7|||The wolf, lying in the Milky Way next to Centaurus.
Carina|7|||The keel of the ship Argo, home of Canopus.
Vela|7|||The sails of the ship Argo.
Puppis|8|||The stern of the ship Argo.
Eridanus|7|||A long winding river of stars.
Lepus|7|||The hare, at Orion’s feet.
Columba|8|||The dove, said to be Noah’s dove, near Canis Major.
Hydra|6|||The water snake — the largest constellation of all.
Corvus|7|||The crow, a neat quadrilateral of four stars in spring.
Crater|8|||The cup, perched on the back of Hydra the water snake.
Phoenix|7|||The mythical firebird.
Tucana|8|||The toucan; home of the Small Magellanic Cloud.
Pavo|8|||The peacock.
Musca|8|||The fly, just south of the Southern Cross.
Chamaeleon|9|||The chameleon.
Volans|9|||The flying fish.
Mensa|9|||Table Mountain — the faintest constellation.
Fornax|9|||The furnace; home of the Hubble Ultra Deep Field.
Sculptor|8|||The sculptor’s studio.
Antlia|9|||The air pump.
Pyxis|9|||The ship’s compass.
Norma|9|||The carpenter’s square.
Circinus|9|||The drawing compass.
Telescopium|9|||The telescope.
Horologium|9|||The pendulum clock.
Caelum|9|||The chisel, one of the faintest constellations.
Reticulum|9|||The small net — a crosshair in a telescope.
Octans|9|||The octant; it contains the south celestial pole.
Lynx|8|||Named because you need a lynx’s eyes to see it.
Leo Minor|8|||The little lion.
Lacerta|8|||The lizard, a faint zigzag between Cygnus and Andromeda.
Triangulum|7|||The triangle, home of the Triangulum Galaxy.
Equuleus|9|||The little horse, the second-smallest constellation.
Indus|9|||A faint southern constellation added in the 1590s.
Grus|8|||The crane, a long-necked bird in the southern sky.
Ara|8|||The altar, a small constellation in the southern Milky Way.
Serpens|7|||The serpent — the only constellation split in two.
Scutum|8|||The shield, home of the Wild Duck Cluster.
Coma Berenices|8|||Berenice’s hair.
Canes Venatici|8|||The hunting dogs; home of the Whirlpool Galaxy.
Apus|9|||The bird of paradise.
Hydrus|9|||The little water snake.
Dorado|8|||The dolphinfish; home of the Large Magellanic Cloud.
Pictor|9|||The painter’s easel.
Triangulum Australe|9|||The southern triangle.
Corona Australis|8|||The southern crown.
Piscis Austrinus|8|||The southern fish, home of Fomalhaut.
Cetus|6|||The sea monster, home of Mira.
Centaurus|6|||The centaur, home of Alpha Centauri.
Sextans|9|||The sextant.`},
  {cat:'Cell Biology',prompt:'Name a phase or stage of the cell cycle or cell division.',a:`Prophase|1|||Chromosomes condense and become visible under a microscope.
Metaphase|1|||Chromosomes line up across the middle of the cell.
Mitosis|1|||Turns one nucleus into two identical ones.
Anaphase|2|||Sister chromatids are pulled to opposite ends of the cell.
Telophase|2|||New nuclear envelopes form around each set of chromosomes.
Interphase|2|||Where cells spend most of their lives, growing and copying DNA.
Meiosis|3|||Makes sperm and egg cells with half the usual chromosomes.
Cytokinesis|3|||The cytoplasm splits; plant cells build a cell plate down the middle.
G1 phase|4||G1;Gap 1|The cell grows and checks conditions before committing to copy its DNA.
S phase|4||Synthesis phase|Every chromosome is copied — about 3 billion base pairs in a human cell.
G2 phase|5||G2;Gap 2|A final check for DNA damage before division.
Prometaphase|6|||The nuclear envelope breaks down and spindle fibres grab chromosomes.
G0 phase|7|C|G0;Quiescence|A resting state — many neurons stay in it for life.
Leptotene|8|||Chromosomes start condensing into thin threads in meiosis I.
Pachytene|8|||Paired chromosomes swap DNA by crossing over.
Zygotene|9|||Matching chromosomes start pairing up, zipped by the synaptonemal complex.
Diplotene|9|||Paired chromosomes pull apart but stay joined at crossover points.
Diakinesis|10|R||The last stage of prophase I in meiosis: chromosomes are fully condensed and crossover points are visible.
M phase|3||Mitotic phase|The part of the cycle when the cell actually divides.
DNA replication|4||Replication|Copying all the DNA, which happens in S phase.
Meiosis I|4|||Separates matching chromosome pairs.
Meiosis II|5|||Separates sister chromatids, much like mitosis.
Prophase I|5|||The long first stage of meiosis, where crossing over happens.
Crossing over|6||Recombination|Paired chromosomes swap pieces, mixing up genes.
Metaphase I|6|||Chromosome pairs line up together at the middle.
Anaphase I|6|||Whole chromosomes of each pair move apart.
Telophase I|6|||Two new nuclei form, each with half the chromosomes.
Prophase II|7|||Chromosomes condense again for the second division.
Metaphase II|7|||Single chromosomes line up at the middle.
Anaphase II|7|||Sister chromatids finally separate.
Telophase II|7|||Four nuclei form, each ready to become a sex cell.
Cell cycle checkpoint|6||Checkpoint;G1 checkpoint;G2 checkpoint|Molecular quality checks that stop damaged cells dividing.
Spindle checkpoint|8||Metaphase checkpoint|Waits until every chromosome is attached to the spindle.
Synapsis|8|||Matching chromosomes zip together in meiosis.
Karyokinesis|8|||Division of the nucleus, as opposed to the cytoplasm.
Restriction point|9|||The point in G1 after which a cell commits to dividing.
Interkinesis|9|||A short pause between meiosis I and II, with no DNA copying.`},
  {cat:'Physics',prompt:'Name an elementary particle in the Standard Model.',a:`Electron|1|||Discovered by J. J. Thomson in 1897.
Photon|1|||A particle of light with no mass.
Neutrino|2||Electron neutrino|Trillions pass through your body every second, most from the Sun.
Higgs boson|2||Higgs|Found at CERN’s Large Hadron Collider in 2012.
Up quark|3|||Two up quarks and one down quark make a proton.
Down quark|3|||Two down quarks and one up quark make a neutron.
Gluon|4|||Carries the strong force that glues quarks together.
Muon|4|||A heavy cousin of the electron, made when cosmic rays hit the atmosphere.
Top quark|5||Truth quark|The heaviest known elementary particle — nearly as massive as a gold atom.
Strange quark|5|||Gave the word “strangeness” to particle physics.
W boson|6||W|Carries the weak force behind radioactive beta decay.
Z boson|6||Z|The neutral carrier of the weak force, discovered at CERN in 1983.
Charm quark|6|||Its discovery in 1974 was called the November Revolution.
Bottom quark|7||Beauty quark|Discovered at Fermilab in 1977.
Tau|7||Tauon;Tau lepton|The heaviest lepton, about 3,500 times the mass of an electron.
Muon neutrino|8|||Discovered in 1962, earning a Nobel Prize in 1988.
Tau neutrino|10|R||The last Standard Model fermion to be directly observed, by the DONUT experiment at Fermilab in 2000.
Quark|2||Quarks|Quarks come in six flavours and are never found alone.
Lepton|4||Leptons|The family that includes electrons, muons, taus and neutrinos.
Boson|3||Bosons;Gauge boson|Force-carrying particles like photons and gluons.
Positron|5||Antielectron|The electron’s antimatter twin, used in PET scans.
Antineutrino|7|||Released in beta decay; nuclear reactors pour them out.`},
  {cat:'Earth Science',prompt:'Name a layer of Earth’s interior or atmosphere.',a:`Crust|1|||The thin outer shell, about 5–70 km thick.
Mantle|1|||About 84% of Earth’s volume.
Inner core|2|||A solid ball of iron and nickel, nearly as hot as the Sun’s surface.
Outer core|2|||Swirling liquid iron here generates Earth’s magnetic field.
Stratosphere|2|||Holds the ozone layer; airliners often cruise in its lowest part.
Troposphere|3|||Where nearly all weather happens.
Ozone layer|3|||Absorbs most of the Sun’s harmful UV-B rays.
Mesosphere|4|||Where most meteors burn up.
Thermosphere|4|||The International Space Station orbits inside it.
Lithosphere|4|||Broken into the tectonic plates.
Ionosphere|5|||Bounces some radio waves back down, carrying signals over the horizon.
Exosphere|5|||The outermost layer, fading into space.
Asthenosphere|5|||Soft, slowly flowing rock that the plates glide over.
Tropopause|7|||The lid on the troposphere, where air stops cooling with height.
Moho|8|C|Mohorovicic discontinuity;Mohorovičić discontinuity|The crust–mantle boundary, found in 1909 by Andrija Mohorovičić.
Gutenberg discontinuity|9|||The core–mantle boundary, about 2,900 km down.
D″ layer|10|R|D'';D double prime;D double-prime layer|A patchy zone a few hundred kilometres thick at the very base of the mantle, just above the core.
Upper mantle|4|||Extends down to about 660 km.
Lower mantle|4|||The largest layer of Earth by volume.
Continental crust|3|||Thicker and lighter than ocean crust, and much older.
Oceanic crust|3|||Thin basalt crust, constantly made at ridges and destroyed at trenches.
Transition zone|7||Mantle transition zone|A mantle layer 410–660 km down that may hold vast amounts of water.
Lehmann discontinuity|9|||The boundary between the inner and outer core, found by Inge Lehmann in 1936.
Stratopause|8|||The boundary between the stratosphere and mesosphere.
Mesopause|8|||The coldest place in Earth’s atmosphere, around −90 °C.
Magnetosphere|5|||Earth’s magnetic bubble that shields us from the solar wind.
Van Allen belts|7||Van Allen radiation belts|Doughnuts of trapped radiation around Earth.
Kármán line|7||Karman line|The conventional edge of space, 100 km up.
Homosphere|9|||The lower atmosphere, where gases are well mixed.
Heterosphere|9|||Above about 100 km, where gases separate into layers by weight.
Low-velocity zone|8|||A soft layer in the upper mantle where seismic waves slow down.
Core|1||Earth's core;Earth’s core|Mostly iron and nickel, about the size of Mars.`}]},
 {slot:2, questions:[
  {cat:'Chemistry',prompt:'Name an element named after a person.',a:`Einsteinium|1||Es|First found in the debris of the 1952 “Ivy Mike” hydrogen bomb test.
Curium|2||Cm|Honours Marie and Pierre Curie; curium-244 powers X-ray spectrometers on Mars rovers.
Mendelevium|3||Md|Honours Dmitri Mendeleev, creator of the periodic table.
Nobelium|3||No|Named after Alfred Nobel, inventor of dynamite and founder of the Nobel Prizes.
Fermium|4||Fm|Also found in the Ivy Mike debris; named after Enrico Fermi.
Rutherfordium|5||Rf|Honours Ernest Rutherford, who discovered the atomic nucleus.
Copernicium|5||Cn|Honours Copernicus, who put the Sun at the centre of the solar system.
Bohrium|6||Bh|Honours Niels Bohr, pioneer of atomic structure.
Lawrencium|6||Lr|Honours Ernest Lawrence, inventor of the cyclotron.
Seaborgium|7||Sg|Named after Glenn Seaborg while he was still alive.
Roentgenium|7||Rg;Röntgenium|Honours Wilhelm Röntgen, discoverer of X-rays.
Meitnerium|8|C|Mt|Honours Lise Meitner, who helped explain nuclear fission.
Oganesson|8||Og|Honours Yuri Oganessian, who led teams that made several superheavy elements.
Flerovium|9||Fl|Named after the Flerov Laboratory, itself named for physicist Georgy Flyorov.
Gadolinium|10|R|Gd|Named via the mineral gadolinite after Johan Gadolin — the chemist who discovered yttrium.
Samarium|9||Sm|Named via the mineral samarskite after mining official Vasili Samarsky-Bykhovets.`},
  {cat:'Human Biology',prompt:'Name an organ of the human body.',a:`Heart|1|||Beats about 100,000 times a day.
Brain|1|||About 2% of your body mass but uses about 20% of its energy.
Lung|1||Lungs|The left lung is smaller, leaving room for the heart.
Liver|2|||Can regrow after part of it is removed.
Kidney|2||Kidneys|Together they filter about 180 litres of fluid from your blood each day.
Stomach|2|||Its lining renews every few days so its own acid doesn’t digest it.
Skin|3|||The body’s largest organ.
Small intestine|3||Intestine;Intestines;Gut;Small bowel|About 6 metres long — where most nutrients are absorbed.
Large intestine|3||Colon;Large bowel|Home to trillions of gut bacteria.
Pancreas|4|||Makes digestive enzymes and the hormones insulin and glucagon.
Bladder|4||Urinary bladder|Comfortably holds about 400–500 ml.
Spleen|5|||Filters out old red blood cells — and you can live without it.
Gallbladder|5||Gall bladder|Stores bile made by the liver.
Thyroid|6||Thyroid gland|A butterfly-shaped gland that sets your metabolic rate.
Appendix|6|||May act as a safe house for helpful gut bacteria.
Thymus|8|C|Thymus gland|Trains T cells, then shrinks after puberty.
Mesentery|10|R||Reclassified in 2016 as a single continuous organ that holds the intestines in place.
Eye|2||Eyes|Your eyes can tell apart millions of colours.
Ear|3||Ears|Holds both your hearing and your balance sensors.
Tongue|3|||Covered in thousands of taste buds.
Nose|3|||Can detect a huge range of different smells.
Oesophagus|4||Esophagus;Food pipe;Gullet|Pushes food to the stomach with waves of muscle.
Diaphragm|5|||The muscle that powers each breath.
Spinal cord|5|||Carries messages between brain and body.
Trachea|5||Windpipe|Held open by C-shaped rings of cartilage.
Uterus|5||Womb|Can stretch to many times its size during pregnancy.
Ovary|5||Ovaries|Releases eggs and makes oestrogen and progesterone.
Adrenal gland|6||Adrenal glands;Adrenals|Sits on top of each kidney and makes adrenaline and cortisol.
Pituitary gland|6||Pituitary|A pea-sized “master gland” beneath the brain.
Testis|6||Testes;Testicle|Makes sperm and testosterone.
Prostate|6||Prostate gland|Makes part of the fluid in semen.
Larynx|6||Voice box|Holds your vocal cords.
Tonsils|6||Tonsil|Immune tissue guarding the back of your throat.
Bone marrow|6||Marrow|Makes billions of new blood cells every day.
Lymph node|6||Lymph nodes|Filter lymph and swell when you’re fighting an infection.
Pineal gland|7||Pineal|Releases melatonin at night.
Ureter|7||Ureters|Carries urine from each kidney to the bladder.
Urethra|7|||Carries urine out of the body.
Placenta|7|C||A temporary organ grown just for pregnancy.`},
  {cat:'Ecology',prompt:'Name an animal that hibernates.',a:`Bear|1||Black bear;Brown bear;Bears|Bears can go months in their dens without eating, drinking or peeing.
Hedgehog|1||Hedgehogs|Its heart rate drops from about 190 to around 20 beats a minute.
Bat|2||Bats|Many temperate bats hibernate in caves, living off stored fat.
Groundhog|2||Woodchuck|Its heart rate falls from about 80 to around 5 beats a minute.
Chipmunk|3||Chipmunks|Wakes every few days to snack on food stored in its burrow.
Dormouse|4||Dormice|The hazel dormouse can spend more than half the year asleep.
Marmot|4||Marmots|Alpine marmots hibernate in family huddles to share warmth.
Snail|5||Snails;Garden snail|Seals its shell with a dried mucus door called an epiphragm.
Arctic ground squirrel|6||Ground squirrel|Its body temperature can drop below 0 °C without freezing.
Bumblebee|6||Bumblebee queen;Bumble bee|Only new queens survive winter, hibernating alone underground.
Wood frog|7|C|Wood frogs|Freezes almost solid in winter, then thaws and hops away in spring.
Jumping mouse|7||Meadow jumping mouse|Spends more than half the year hibernating.
Echidna|8||Spiny anteater|An egg-laying mammal that hibernates in colder parts of Australia.
Common poorwill|9||Poorwill|The only bird known to truly hibernate.
Fat-tailed dwarf lemur|10|R|Dwarf lemur|The first tropical primate found to hibernate, living off fat stored in its tail.
Toad|6||Common toad;Toads|Buries itself in soil or leaf litter for the winter.
Box turtle|6||Turtle|Digs into soil and stays there until spring.
Painted turtle|7|||Can spend winter under ice, getting oxygen through its skin.
Garter snake|6||Garter snakes;Snake|Gathers in dens of thousands to spend winter together.
Ladybird|6||Ladybug;Ladybirds;Ladybugs|Huddles in groups in sheltered spots for winter.
Queen wasp|7||Wasp|Only new queens survive winter, hidden in sheltered spots.
Newt|7||Newts|Overwinters under logs, stones or pond mud.
Polar bear|6|||Only pregnant females den up for winter.
European hamster|7||Hamster|A wild hamster that hibernates in its burrow.
Mourning cloak|9||Mourning cloak butterfly|A butterfly that spends the winter as an adult, frozen in tree bark.
Tenrec|9||Common tenrec|A Madagascan mammal that can hibernate for months.
Mountain pygmy possum|9||Pygmy possum|Australia’s only alpine marsupial hibernates under snow.
Tortoise|5||Tortoises|Many pet tortoises hibernate for several months in a cool box or burrow.
Frog|4||Frogs|Many frogs spend winter buried in mud or under logs.`},
  {cat:'Astronomy',prompt:'Name a planet or dwarf planet in our solar system.',a:`Earth|1|||The only planet in English not named after a god.
Mars|1|||Home to Olympus Mons, the tallest volcano in the solar system.
Jupiter|1|||More than twice as massive as all the other planets combined.
Saturn|2|||Less dense than water on average.
Venus|2|||Spins backwards, and its day is longer than its year.
Pluto|2|||Reclassified as a dwarf planet in 2006.
Mercury|3|||Closest to the Sun — yet Venus is hotter.
Neptune|3|||Has the fastest winds measured in the solar system, over 2,000 km/h.
Uranus|3|||Rolls around the Sun tipped on its side.
Ceres|6|C||The only dwarf planet in the asteroid belt, visited by NASA’s Dawn.
Eris|7|||Its discovery in 2005 helped trigger Pluto’s reclassification.
Makemake|9|||Named after the creator god of Rapa Nui (Easter Island).
Haumea|10|R||Egg-shaped, spins once every four hours, and has a ring.
Sedna|8|||A distant world with an 11,000-year orbit, widely considered a dwarf planet.
Quaoar|9|||A ringed trans-Neptunian world, often counted as a dwarf planet.
Gonggong|9|||A distant reddish world widely considered a dwarf planet.
Orcus|9|||Sometimes called the “anti-Pluto” for its mirror-image orbit.`},
  {cat:'Cell Biology',prompt:'Name a type of blood cell.',a:`Red blood cell|1||RBC;Erythrocyte;Red blood cells;Red cell|Has no nucleus, leaving more room for haemoglobin.
White blood cell|1||WBC;Leukocyte;Leucocyte;White cell;White blood cells|White cells make up less than 1% of your blood.
Platelet|2||Platelets;Thrombocyte|Cell fragments that plug leaks in damaged blood vessels.
T cell|3||T cells;T lymphocyte;T-cell|Matures in the thymus — hence the T.
B cell|3||B cells;B lymphocyte;B-cell|Makes antibodies.
Lymphocyte|4||Lymphocytes|The family that includes T cells, B cells and natural killer cells.
Macrophage|4||Macrophages|The name means “big eater” — it swallows bacteria and debris.
Neutrophil|5||Neutrophils|The most common white blood cell and the first to arrive at an infection.
Monocyte|6||Monocytes|The largest white blood cell; it becomes a macrophage in tissues.
Natural killer cell|6||NK cell;NK cells|Destroys virus-infected and cancerous cells without prior training.
Eosinophil|7||Eosinophils|Fights parasites and plays a part in allergies.
Dendritic cell|7||Dendritic cells|Shows pieces of invaders to T cells, like a wanted poster.
Basophil|8||Basophils|The rarest white blood cell; it releases histamine.
Megakaryocyte|9|C|Megakaryocytes|A giant bone marrow cell that sheds thousands of platelets.
Reticulocyte|10|R|Reticulocytes|A young red blood cell still carrying leftover RNA; about 1% of red cells.
Helper T cell|6||Helper T cells;CD4 cell|Coordinates the immune response — the cell HIV attacks.
Killer T cell|6||Cytotoxic T cell;Killer T cells|Destroys infected and cancerous cells.
Regulatory T cell|8||Treg|Calms the immune system to prevent attacks on the body.
Memory cell|7||Memory B cell;Memory T cell|Remembers past infections — the basis of vaccines.
Plasma cell|7||Plasma cells|An antibody factory that develops from a B cell.
Granulocyte|6||Granulocytes|White cells packed with granules, such as neutrophils.
Agranulocyte|8||Agranulocytes|White cells without visible granules, like lymphocytes.
Haematopoietic stem cell|7||Hematopoietic stem cell;Blood stem cell|The marrow cell that gives rise to every blood cell type.
Band cell|9|||A young neutrophil with a horseshoe-shaped nucleus.`},
  {cat:'Physics',prompt:'Name a type of electromagnetic radiation.',a:`Visible light|1||Light;Visible|A tiny slice of the spectrum, roughly 380 to 750 nanometres.
Radio wave|1||Radio;Radio waves|The longest waves, from millimetres to kilometres or more.
Microwave|1||Microwaves|Microwave ovens use about 2.45 GHz to jiggle water molecules.
X-ray|1||X-rays;Xray;X rays;Röntgen rays|Discovered by Wilhelm Röntgen in 1895.
Infrared|2||IR;Infrared radiation|Discovered by William Herschel in 1800 with a prism and thermometers.
Ultraviolet|2||UV;Ultraviolet light;UVA;UVB;UVC|UV-B lets your skin make vitamin D — and causes sunburn.
Gamma ray|2||Gamma;Gamma rays;Gamma radiation|The highest-energy light, from nuclear decay and cosmic explosions.
Blackbody radiation|7||Black body radiation;Thermal radiation|The glow of every warm object; explaining it launched quantum physics.
Terahertz radiation|7||Terahertz;THz;T-rays|Sits between microwaves and infrared and can see through paper and clothing.
Cosmic microwave background|6||CMB;CMBR;Cosmic background radiation|Leftover light from about 380,000 years after the Big Bang.
Cherenkov radiation|8|C|Cherenkov;Cerenkov radiation;Čerenkov radiation|The blue glow when particles outrun light in water, seen in nuclear reactors.
Synchrotron radiation|8||Synchrotron|Given off by charged particles curving at nearly light speed.
Bremsstrahlung|10|R|Braking radiation|German for “braking radiation”: X-rays given off as electrons swerve past atomic nuclei.
Near-infrared|6||Near infrared|Used by night-vision cameras and fibre-optic cables.
Far-infrared|7||Far infrared|The kind of infrared warm bodies give off.
Extreme ultraviolet|8||EUV|Used to print the tiniest features on computer chips.
Millimetre wave|8||Millimeter wave;mmWave|Used by some 5G networks and airport body scanners.
Hydrogen line|9||21-centimetre line;21 cm line|Radio light from hydrogen atoms that maps our galaxy.
Very low frequency|9||VLF|Radio waves that can reach submerged submarines.
Hawking radiation|9|C||Predicted to leak from black holes — but never observed.`},
  {cat:'Earth Science',prompt:'Name a gemstone.',a:`Diamond|1||Diamonds|Pure carbon, the hardest natural material.
Ruby|1||Rubies|Red corundum — chromium gives it its colour.
Emerald|1||Emeralds|A green beryl coloured by chromium or vanadium.
Sapphire|2||Sapphires|Corundum in any colour but red; blue comes from iron and titanium.
Amethyst|2|||Purple quartz; its Greek name means “not drunk.”
Opal|3||Opals|Flashes colour from tiny stacked spheres of silica.
Topaz|3|||Number 8 on the Mohs hardness scale.
Jade|4|||Two different minerals share the name: jadeite and nephrite.
Garnet|4||Garnets|A whole group of minerals, most famously deep red.
Turquoise|4|||A copper mineral prized for thousands of years.
Aquamarine|5|||Blue-green beryl — the same mineral as emerald.
Peridot|5|||Gem-quality olivine, also found inside some meteorites.
Tourmaline|6|||Becomes electrically charged when heated or squeezed.
Lapis lazuli|6||Lapis|Ground up to make ultramarine, once one of the priciest paints.
Tanzanite|7|||Mined commercially in only one place: near Mount Kilimanjaro in Tanzania.
Alexandrite|8|||Shifts from green in daylight to red under lamplight.
Painite|9|C||Once listed as the rarest mineral on Earth, with only a few crystals known.
Benitoite|10|R||California’s state gem — it glows bright blue under ultraviolet light.
Pearl|3||Pearls|Made by oysters and mussels around an irritant.
Citrine|4|||Yellow quartz.
Onyx|4|||A banded variety of chalcedony.
Amber|4|||Fossilised tree resin, sometimes with insects trapped inside.
Moonstone|5|||Feldspar with a soft blue glow called adularescence.
Rose quartz|5|||Pink quartz.
Tiger’s eye|5||Tigers eye;Tiger's eye|Quartz with silky golden bands.
Agate|5|||Banded chalcedony formed in volcanic rock cavities.
Jasper|6|||An opaque, often red, form of chalcedony.
Malachite|6|||A green copper mineral with swirling bands.
Zircon|6|||The oldest known minerals on Earth are zircons, about 4.4 billion years old.
Coral|6||Red coral|Precious coral comes from the skeletons of sea animals.
Spinel|7|||Several famous “rubies” in crown jewels are actually spinel.
Morganite|7|||Pink beryl, named after banker J. P. Morgan.
Labradorite|7|||Flashes blue and green when it catches the light.
Jet|7|||Fossilised wood, polished into black jewellery.
Kunzite|8|||Pink spodumene that can fade in sunlight.
Sunstone|8|||Feldspar that sparkles with tiny copper or hematite flakes.
Iolite|8|||Changes colour with viewing angle; possibly used by Vikings to navigate.
Chrysoberyl|8|||Includes cat’s eye and alexandrite varieties.
Ammolite|9|||Iridescent fossil ammonite shell, mostly from Canada.
Taaffeite|9|||Discovered in 1945 in an already-cut stone.
Grandidierite|9|||A rare blue-green gem from Madagascar.
Red beryl|9||Bixbite|One of the rarest gems, mined mostly in Utah.
Musgravite|9|||One of the rarest gems, first found in Australia.`}]},
 {slot:3, questions:[
  {cat:'Chemistry',prompt:'Name an acid.',a:`Hydrochloric acid|1||HCl;Muriatic acid;Hydrochloric|Your stomach makes it to digest food and kill microbes.
Sulfuric acid|1||H2SO4;Sulphuric acid;Sulfuric|Made in larger amounts than almost any other industrial chemical.
Citric acid|1||Citric|Gives lemons and limes their sour taste.
Acetic acid|2||Ethanoic acid;Vinegar;Acetic|The acid in vinegar, usually about 4–8%.
Nitric acid|2||HNO3;Nitric|Used to make fertilisers and explosives.
Lactic acid|3||Lactic|Builds up in hard-working muscles, but doesn’t cause next-day soreness.
Ascorbic acid|3||Vitamin C;Ascorbic|Vitamin C — sailors got scurvy without it.
Carbonic acid|4||Carbonic|Forms when CO₂ dissolves in water, giving fizzy drinks their bite.
Phosphoric acid|4||H3PO4;Phosphoric|Gives colas their tang.
Formic acid|5||Methanoic acid;Formic|Ants and nettles use it; the name comes from the Latin for ant.
Hydrofluoric acid|5||HF;Hydrofluoric|Technically a weak acid, yet it can dissolve glass.
Malic acid|6||Malic|The sour taste in green apples.
Tartaric acid|6||Tartaric|Forms the little crystals sometimes found in wine.
Hyaluronic acid|6||Hyaluronic|A natural lubricant in joints and eyes, now common in skincare.
Oxalic acid|7||Oxalic|Found in rhubarb leaves, which are toxic to eat.
Uric acid|7||Uric|Crystals of it in joints cause gout.
Deoxyribonucleic acid|9|C|DNA|DNA really is an acid — its phosphate backbone gives up hydrogen ions.
Fluoroantimonic acid|10|R|Fluoroantimonic|The strongest known superacid, vastly stronger than pure sulfuric acid.
Boric acid|5||Boric|A mild acid used as an antiseptic and insecticide.
Amino acid|4||Amino acids|The 20 building blocks of proteins.
Fatty acid|4||Fatty acids|The building blocks of fats and oils.
Folic acid|5|||Vitamin B9, important early in pregnancy.
Acetylsalicylic acid|5||Aspirin|Aspirin, first sold in 1899.
Salicylic acid|6||Salicylic|Found in willow bark and used in spot creams.
Benzoic acid|6||Benzoic|A common food preservative.
Carboxylic acid|6||Carboxylic acids|The family of acids with a –COOH group, including vinegar’s.
Hydrobromic acid|6||HBr|One of the strongest common acids, even stronger than hydrochloric acid.
Hydroiodic acid|7||HI|Stronger still than hydrobromic acid.
Perchloric acid|7||HClO4|A powerful oxidising acid used in rocket fuel chemistry.
Nitrous acid|7||HNO2|A weak, unstable acid used to make dyes.
Sulfurous acid|7||Sulphurous acid;H2SO3|Forms when sulfur dioxide dissolves in water.
Butyric acid|7||Butanoic acid|Gives rancid butter and sweat their smell.
Stearic acid|7|||A fatty acid in candles and soap.
Oleic acid|7|||The main fatty acid in olive oil.
Glutamic acid|7||Glutamate|An amino acid that gives food its savoury umami taste.
Tannic acid|7|||Gives tea and red wine their dry, puckering taste.
Chromic acid|8|||Once used to clean lab glassware.
Hydrocyanic acid|8||Prussic acid;HCN|A deadly acid that smells faintly of bitter almonds.
Pyruvic acid|8||Pyruvate|The end product of glycolysis in your cells.
Hypochlorous acid|8||HOCl|Your white blood cells make it to kill bacteria.
Ribonucleic acid|8||RNA|RNA, DNA’s single-stranded cousin.
Retinoic acid|9|||A vitamin A molecule that guides how embryos develop.
Peracetic acid|9|||A strong disinfectant used in food processing.
Triflic acid|9||Triflic|One of the strongest known acids that you can buy in a bottle.
Magic acid|9|||A superacid strong enough to dissolve candle wax.`},
  {cat:'Human Biology',prompt:'Name a muscle in the human body.',a:`Biceps|1||Bicep;Biceps brachii|Its name means “two-headed muscle of the arm.”
Gluteus maximus|2||Glutes;Glute;Gluteus|The largest muscle in the body.
Triceps|2||Tricep;Triceps brachii|Makes up about two-thirds of your upper arm.
Quadriceps|2||Quads;Quadricep|Four muscles that straighten the knee.
Hamstrings|2||Hamstring|Three muscles at the back of the thigh.
Rectus abdominis|3||Abs;Six pack;Abdominals|The “six-pack,” crossed by bands of tendon.
Pectoralis major|3||Pecs;Pectorals;Pec;Pectoralis|The big chest muscle that pulls your arm across your body.
Deltoid|3||Delts;Deltoids|Named for its triangle shape, like the Greek letter delta.
Gastrocnemius|4||Calf;Calf muscle|The calf muscle, which joins the Achilles tendon.
Diaphragm|4|||Powers each breath — hiccups are its spasms.
Latissimus dorsi|4||Lats;Lat|The widest muscle of the back.
Trapezius|4||Traps|A diamond-shaped muscle that shrugs your shoulders.
Psoas|7||Iliopsoas;Hip flexor|A deep hip flexor connecting your spine to your thigh.
Masseter|7|C||The jaw muscle — for its size, it can bite remarkably hard.
Sartorius|7|||The longest muscle in the body.
Orbicularis oculi|8|||Closes your eyelids and makes you squint.
Platysma|8|||A thin sheet in the neck that tenses when you grimace.
Stapedius|10|R||The smallest skeletal muscle, about 1 mm long, damping loud sounds in the ear.
Heart|3|C|Cardiac muscle;Myocardium|The heart is a muscle — it beats about 100,000 times a day.
Tongue|4|||Eight muscles work together to shape your tongue.
Obliques|4||External oblique;Internal oblique;Oblique|Side abdominal muscles that twist your torso.
Rotator cuff|5|||Four muscles that hold your shoulder joint together.
Gluteus medius|6||Glute medius|Keeps your hips level when you walk.
Soleus|6|||A deep calf muscle that keeps you upright when standing.
Rectus femoris|6|||The one quadriceps muscle that also crosses the hip.
Adductors|6||Adductor;Adductor longus;Groin muscles|Inner thigh muscles that pull your legs together.
Rhomboids|6||Rhomboid|Pull your shoulder blades together.
Tibialis anterior|7|||Lifts your foot; it’s the muscle beside your shin.
Biceps femoris|7|||One of the hamstrings.
Vastus lateralis|7|||The largest quadriceps muscle.
Transversus abdominis|7||Transverse abdominis|A deep corset-like muscle around your belly.
Serratus anterior|7|||The “boxer’s muscle” that pushes your arm forward.
Erector spinae|7|||Muscles running up your spine that keep you upright.
Sternocleidomastoid|7|||The rope-like neck muscle that turns your head.
Infraspinatus|8|||A rotator cuff muscle that turns your arm outward.
Supraspinatus|8|||A rotator cuff muscle often injured by throwing.
Teres major|8|||Helps pull your arm down and back.
Temporalis|8|||A fan-shaped chewing muscle on the side of your head.
Zygomaticus|8||Zygomaticus major|Pulls the corners of your mouth into a smile.
Frontalis|8|||Raises your eyebrows and wrinkles your forehead.
Brachioradialis|8|||A forearm muscle that bends your elbow.
Buccinator|9|||The cheek muscle used for blowing and whistling.
Orbicularis oris|8|||The ring of muscle around your lips, used for kissing and whistling.
Gracilis|8|||A long, thin inner-thigh muscle surgeons sometimes borrow for repairs.
Pelvic floor|6||Pelvic floor muscles|A sling of muscles that supports the bladder and bowel.`},
  {cat:'Ecology',prompt:'Name a decomposer or detritivore.',a:`Earthworm|1||Worm;Earthworms;Worms|Darwin spent decades studying how worms turn over soil.
Fungus|1||Fungi;Mushroom;Mushrooms;Mould;Mold|Fungi are among the few organisms that can break down wood’s tough lignin.
Bacteria|1||Bacterium|A teaspoon of healthy soil can hold hundreds of millions of them.
Dung beetle|2||Dung beetles;Scarab|Some species steer by the Milky Way.
Millipede|3||Millipedes|Shreds dead leaves so fungi and bacteria can finish the job.
Woodlouse|3||Woodlice;Pill bug;Pillbug;Slater;Roly poly|A land crustacean — a cousin of crabs.
Slug|3||Slugs|Eats dead plants and fungi as well as your lettuces.
Snail|4||Snails|Its tongue-like radula carries thousands of tiny teeth.
Termite|4||Termites|Microbes in their guts let termites digest wood.
Maggot|5||Maggots;Blowfly;Fly larvae;Blowfly larvae|Blowfly larvae help forensic scientists estimate time of death.
Carrion beetle|6||Burying beetle;Sexton beetle|Burying beetles bury small carcasses to feed their young.
Springtail|7||Springtails|Tiny soil animals that flick into the air with a tail-like spring.
Sea cucumber|7||Sea cucumbers|Vacuums up seafloor sediment, digesting the organic bits.
Slime mould|8|C|Slime mold|A single-celled blob that can solve mazes to reach food.
Black soldier fly|8||BSF|Its larvae are farmed to turn food waste into animal feed.
Osedax|10|R|Bone-eating worm;Zombie worm|Mouthless, gutless worms that dissolve whale bones on the seafloor.
Cockroach|5||Cockroaches;Roach|Many cockroach species eat dead plant matter on forest floors.
Bracket fungus|6||Polypore|Shelf-like fungi that rot dead and dying trees.
Nematode|7||Roundworm;Nematodes|Tiny worms — a handful of soil can hold thousands.
Mite|7||Soil mite;Mites|Tiny soil mites help break leaves into crumbs.
Earwig|7||Earwigs|Eats decaying plants as well as small insects.
Silverfish|7|||Eats paper, glue and dead plant matter.
Fiddler crab|7||Fiddler crabs|Sifts mud on beaches for scraps of food.
Honey fungus|8||Armillaria|One honey fungus in Oregon spreads over about 9 km².
Lugworm|8||Lugworms|Eats sand on beaches and leaves coiled casts behind.
Fungus gnat|8||Fungus gnats|Its larvae feed on fungi and rotting plant matter.
Actinomycetes|9||Streptomyces|Soil bacteria that give rain on dry earth its smell.
Shipworm|9||Shipworms|A wood-eating clam that once sank wooden ships.`},
  {cat:'Astronomy',prompt:'Name a space telescope (one launched into space).',a:`Hubble|1||Hubble Space Telescope;HST|Launched in 1990 with a flawed mirror, fixed by astronauts in 1993.
James Webb|1||JWST;Webb;James Webb Space Telescope|Its 6.5 m gold-coated mirror sees in infrared from 1.5 million km away.
Kepler|3||Kepler space telescope|Found thousands of exoplanets by watching stars dim.
Spitzer|4||Spitzer Space Telescope|An infrared telescope that confirmed seven planets around TRAPPIST-1.
Chandra|4||Chandra X-ray Observatory|NASA’s flagship X-ray observatory, launched in 1999.
TESS|5||Transiting Exoplanet Survey Satellite|Scans almost the whole sky for planets around nearby stars.
Gaia|6|||Has mapped the positions and motions of over a billion stars.
Fermi|6||Fermi Gamma-ray Space Telescope|Watches the gamma-ray sky for distant cosmic explosions.
Herschel|7||Herschel Space Observatory|Its 3.5 m mirror was the largest in space before Webb.
Planck|7|||Mapped the cosmic microwave background in fine detail.
Euclid|7|||Launched in 2023 to map dark matter and dark energy.
WISE|8||NEOWISE;Wide-field Infrared Survey Explorer|Mapped the whole sky in infrared, then hunted asteroids as NEOWISE.
Compton|8||Compton Gamma Ray Observatory;CGRO|A 17-tonne gamma-ray observatory, one of the heaviest science satellites.
COBE|9|C|Cosmic Background Explorer|Its measurements of the Big Bang’s afterglow won a Nobel Prize in 2006.
Hipparcos|10|R||ESA’s 1989 satellite, the first built to measure star positions precisely from space.
SOHO|6||Solar and Heliospheric Observatory|Has watched the Sun since 1995 and found thousands of comets.
Solar Dynamics Observatory|7||SDO|Films the Sun in high detail around the clock.
IRAS|8||Infrared Astronomical Satellite|The first infrared space telescope, launched in 1983.
XMM-Newton|8||XMM|ESA’s X-ray observatory, launched in 1999.
Swift|8||Neil Gehrels Swift Observatory|Catches gamma-ray bursts within seconds.
NuSTAR|8|||The first space telescope to focus high-energy X-rays.
GALEX|8|||Mapped the sky in ultraviolet light.
SPHEREx|8|||Launched in 2025 to map the whole sky in 102 infrared colours.
Uhuru|9|||The first X-ray satellite, launched from Kenya in 1970.
Integral|9|||ESA’s gamma-ray observatory, launched in 2002.
CHEOPS|9|||Measures the sizes of known exoplanets.
Hinode|9|||A Japanese-led solar telescope.
Spektr-RG|9||eROSITA|Its eROSITA telescope mapped the X-ray sky.
IXPE|9|||Measures the polarisation of X-rays.
XRISM|9|||A Japanese-led X-ray mission launched in 2023.
Einstein Probe|9|||A wide-field X-ray telescope launched in 2024.
WMAP|7||Wilkinson Microwave Anisotropy Probe|Measured the age of the universe as about 13.8 billion years.
CoRoT|8||Corot|A French-led telescope that pioneered finding exoplanets from space.
ROSAT|8||Röntgensatellit|A German X-ray telescope that mapped the X-ray sky in the 1990s.
IUE|9||International Ultraviolet Explorer|An ultraviolet telescope that worked for almost 19 years.
Akari|9|||A Japanese infrared telescope that mapped the whole sky.
Suzaku|9|||A Japanese X-ray observatory launched in 2005.
AstroSat|9||Astrosat|India’s first dedicated space observatory, launched in 2015.
FUSE|9||Far Ultraviolet Spectroscopic Explorer|Studied far-ultraviolet light from 1999 to 2007.`},
  {cat:'Cell Biology',prompt:'Name an enzyme.',a:`Amylase|1||Salivary amylase;Ptyalin|Starts digesting starch in your mouth — bread tastes sweeter if you chew it long.
Pepsin|2|||Works in stomach acid, snipping proteins into pieces.
Lipase|2||Lipases|Breaks fats into fatty acids and glycerol.
Lactase|2|||Many adults make little of it, so milk sugar goes undigested.
Protease|3||Proteases;Peptidase|Any enzyme that cuts proteins — some laundry detergents use them.
DNA polymerase|3||Polymerase;DNA pol|Copies DNA, proofreading as it goes.
Catalase|4|||One of the fastest enzymes, splitting millions of hydrogen peroxide molecules a second.
Trypsin|4|||Made by the pancreas and active in the small intestine.
Helicase|5||DNA helicase|Unzips the DNA double helix before copying.
RNA polymerase|5||RNA pol|Reads DNA to make RNA; the death cap mushroom’s toxin blocks it.
ATP synthase|5|||A tiny rotating motor that makes ATP.
DNA ligase|6||Ligase|Glues DNA fragments together.
Lysozyme|6|||Found in tears and saliva; it breaks open bacterial cell walls.
Luciferase|7|||Makes fireflies glow.
Rubisco|7|C|RuBisCO;Ribulose bisphosphate carboxylase|Fixes carbon in photosynthesis — possibly the most abundant protein on Earth.
Telomerase|8|||Rebuilds chromosome tips; it’s overactive in most cancers.
Cas9|8||CRISPR-Cas9;CRISPR|The DNA-cutting enzyme behind CRISPR gene editing.
Nitrogenase|10|R||Lets bacteria turn nitrogen gas into ammonia — a reaction nearly all life ultimately depends on.
Sucrase|4|||Splits table sugar into glucose and fructose.
Maltase|4|||Splits malt sugar into two glucose molecules.
Kinase|5||Kinases|Adds phosphate groups to switch other proteins on or off.
Cellulase|6|||Breaks down cellulose; cows rely on gut microbes to make it.
Chymotrypsin|6|||A pancreatic enzyme that cuts proteins.
Phosphatase|6||Phosphatases|Removes phosphate groups.
Reverse transcriptase|6|||Copies RNA into DNA — HIV uses it.
Restriction enzyme|6||Restriction enzymes|Bacterial “scissors” that cut DNA at specific sequences.
Thrombin|6|||Turns fibrinogen into fibrin to form clots.
Topoisomerase|7|||Untangles twisted DNA.
Primase|7|||Makes short RNA primers so DNA copying can start.
Hexokinase|7|||Starts the breakdown of glucose.
Pectinase|7|||Breaks down pectin; used to clarify fruit juice.
Bromelain|7|||Found in pineapple; it can tenderise meat.
Papain|7|||From papaya; used as a meat tenderiser.
Rennin|7||Chymosin|Curdles milk; used to make cheese.
Peroxidase|7|||Breaks down peroxides in cells.
Urease|7|||The first enzyme ever crystallised, in 1926.
Carbonic anhydrase|8|||One of the fastest enzymes, turning CO₂ into bicarbonate.
Acetylcholinesterase|8|||Clears signals between nerves and muscles.
Lactate dehydrogenase|8||LDH|Converts pyruvate to lactate when oxygen runs low.
Superoxide dismutase|8||SOD|Neutralises harmful superoxide radicals.
Cyclooxygenase|8||COX;COX-2|Makes pain-signalling molecules; aspirin blocks it.
Ribozyme|9|C|Ribozymes|An enzyme made of RNA rather than protein.`},
  {cat:'Physics',prompt:'Name a famous physicist.',a:`Isaac Newton|1||Newton;Sir Isaac Newton|Worked out the laws of motion and universal gravitation.
Albert Einstein|1||Einstein|His 1905 “miracle year” papers covered relativity, light quanta and E = mc².
Marie Curie|2||Curie;Marie Skłodowska-Curie;Madame Curie|The first person to win Nobel Prizes in two sciences.
Stephen Hawking|2||Hawking|Predicted that black holes should slowly give off radiation.
Galileo|2||Galileo Galilei;Galilei|Turned a telescope to the sky and found Jupiter’s four big moons.
Nikola Tesla|3||Tesla|Pioneered the alternating-current systems that power the grid.
Richard Feynman|4||Feynman|Invented Feynman diagrams — and played the bongos.
Niels Bohr|4||Bohr|Modelled the atom with electrons in fixed shells.
Michael Faraday|4||Faraday|Discovered electromagnetic induction with little formal schooling.
Max Planck|5||Planck|Started quantum theory by proposing that energy comes in packets.
Erwin Schrödinger|5||Schrödinger;Schrodinger;Erwin Schrodinger|Wrote quantum mechanics’ wave equation — and the cat thought experiment.
Werner Heisenberg|5||Heisenberg|Showed you can’t know a particle’s position and momentum exactly at once.
James Clerk Maxwell|6||Maxwell;James Maxwell|Unified electricity, magnetism and light in four equations.
Paul Dirac|7||Dirac|Predicted antimatter in 1928.
Lise Meitner|8||Meitner|Helped explain nuclear fission; element 109 is named after her.
Emmy Noether|8|C|Noether|Proved that every symmetry in physics comes with a conservation law.
Chien-Shiung Wu|9||Wu;C.S. Wu;Madame Wu|Showed in 1956–57 that nature can tell left from right.
Satyendra Nath Bose|10|R|Bose;S.N. Bose|Bosons are named after him; he worked out the statistics of light particles in 1924.
Ernest Rutherford|4||Rutherford|Discovered the atomic nucleus in 1911.
Robert Oppenheimer|4||Oppenheimer;J. Robert Oppenheimer|Led the scientific work of the Manhattan Project.
J. J. Thomson|5||JJ Thomson;Thomson|Discovered the electron in 1897.
Enrico Fermi|5||Fermi|Built the first nuclear reactor, in Chicago in 1942.
Peter Higgs|5||Higgs|Predicted the Higgs boson in 1964.
Archimedes|5|||Worked out the principle of buoyancy and the law of the lever.
Alessandro Volta|5||Volta|Built the first battery in 1800.
Wolfgang Pauli|6||Pauli|Proposed the exclusion principle and predicted the neutrino.
Blaise Pascal|6||Pascal|Studied fluid pressure; the SI unit of pressure honours him.
Robert Hooke|6||Hooke|Found the law of springs and coined the word “cell.”
André-Marie Ampère|6||Ampère;Ampere|A founder of electrodynamics.
Georg Ohm|6||Ohm|Found the relationship between voltage, current and resistance.
James Joule|6||Joule|Showed that heat is a form of energy.
Heinrich Hertz|6||Hertz|Proved radio waves exist.
Lord Kelvin|6||Kelvin;William Thomson|Proposed the absolute temperature scale.
Louis de Broglie|7||de Broglie|Proposed that particles like electrons also behave as waves.
Christiaan Huygens|7||Huygens|Proposed the wave theory of light and invented the pendulum clock.
Ludwig Boltzmann|7||Boltzmann|Linked entropy to the behaviour of atoms.
Vera Rubin|7||Rubin|Her galaxy measurements gave key evidence for dark matter.
Subrahmanyan Chandrasekhar|7||Chandrasekhar|Calculated the maximum mass of a white dwarf star.
C. V. Raman|7||Raman;CV Raman|Discovered how light scatters with a change in colour.
Roger Penrose|7||Penrose|Showed that black holes are a robust prediction of general relativity.
Murray Gell-Mann|7||Gell-Mann|Proposed quarks in 1964.
Max Born|8||Born|Gave quantum waves their meaning as probabilities.
Hans Christian Ørsted|8||Oersted;Ørsted;Orsted|Found that electric currents make magnetic fields.
Jocelyn Bell Burnell|8||Bell Burnell;Jocelyn Bell|Discovered the first pulsars as a PhD student.
Kip Thorne|8||Thorne|Helped found LIGO, which detected gravitational waves.
Freeman Dyson|8||Dyson|Helped build quantum electrodynamics.
Hideki Yukawa|9||Yukawa|Predicted the pion, a particle that carries the nuclear force.
Andrea Ghez|9||Ghez|Showed there’s a supermassive black hole at our galaxy’s centre.
Donna Strickland|9||Strickland|Co-invented a way to make ultra-short, intense laser pulses.
Wilhelm Röntgen|5||Röntgen;Roentgen;Wilhelm Roentgen|Discovered X-rays and won the first Nobel Prize in Physics, in 1901.
Pierre Curie|5|||Shared the 1903 Nobel Prize with Marie Curie and Henri Becquerel.
Henri Becquerel|6||Becquerel|Discovered radioactivity in 1896.
Neil deGrasse Tyson|4||Neil Tyson;deGrasse Tyson|An astrophysicist and popular science presenter.
Brian Cox|5|||A particle physicist and TV presenter who worked at CERN.
Michio Kaku|5||Kaku|A theoretical physicist known for popular books on the future.
Benjamin Franklin|5||Franklin;Ben Franklin|Showed that lightning is electricity.
Robert Boyle|6||Boyle|Boyle’s law links the pressure and volume of a gas.
Christian Doppler|7||Doppler|Explained why a siren’s pitch changes as it passes.
Daniel Bernoulli|7||Bernoulli|Explained how faster-moving fluids have lower pressure.
Ernst Mach|7||Mach|The Mach number for speed is named after him.
Gustav Kirchhoff|8||Kirchhoff|Wrote the rules for electric circuits and studied light spectra.
Hans Geiger|8||Geiger|Co-invented the Geiger counter.
Fritz Zwicky|8||Zwicky|A Swiss astrophysicist who first proposed dark matter, in 1933.
Auguste Piccard|8||Piccard|A Swiss physicist who rode a balloon into the stratosphere in 1931.
Lisa Randall|8||Randall|A theoretical physicist who studies extra dimensions.
Carlo Rovelli|8||Rovelli|A physicist known for loop quantum gravity and popular books.`},
  {cat:'Earth Science',prompt:'Name a type of cloud.',a:`Cumulus|1||Cumulus cloud|Puffy fair-weather clouds — a big one holds hundreds of tonnes of water.
Cirrus|2||Cirrus cloud|Wispy ice-crystal clouds high in the sky.
Stratus|2||Stratus cloud|Flat grey layers that bring drizzle.
Cumulonimbus|2||Thunderhead;Thundercloud;Thunder cloud|Thunderstorm clouds that can tower above 12 km.
Fog|3|C||A stratus cloud touching the ground.
Nimbostratus|4|||Thick grey layers that bring steady rain or snow.
Stratocumulus|5|||The most common cloud type on Earth.
Altostratus|5|||A grey veil that makes the Sun look like it’s behind frosted glass.
Altocumulus|5|||Mid-level puffs that can form a “mackerel sky.”
Cirrostratus|6|||Thin ice sheets that make halos around the Sun or Moon.
Cirrocumulus|6|||Tiny high ripples of ice.
Lenticular|6||Lenticular cloud;Altocumulus lenticularis|Lens-shaped clouds over mountains, often mistaken for UFOs.
Mammatus|7||Mammatus clouds;Mammatocumulus|Pouch-like bulges hanging beneath storm clouds.
Shelf cloud|7||Arcus|A low wedge on the leading edge of a thunderstorm.
Noctilucent|8||Noctilucent cloud;Noctilucent clouds|The highest clouds, about 80 km up, glowing after sunset.
Kelvin–Helmholtz|8||Kelvin-Helmholtz;Fluctus;Wave cloud|Clouds that curl like breaking ocean waves.
Nacreous|9||Polar stratospheric cloud;Mother of pearl cloud|Iridescent polar clouds in the stratosphere that help destroy ozone.
Asperitas|10|R|Undulatus asperatus|Added to the WMO cloud atlas in 2017 — rough, wave-like undersides like a stormy sea.
Mist|4|||Like fog, but thinner — you can see over 1 km.
Contrail|5|C|Contrails;Vapour trail;Vapor trail|Artificial clouds made by aircraft exhaust.
Funnel cloud|6|||A rotating cloud that becomes a tornado if it touches the ground.
Anvil cloud|6||Anvil;Incus|The flat, spreading top of a thunderstorm.
Wall cloud|7|||A lowered cloud under a storm, where tornadoes often form.
Virga|7||Fall streaks|Rain or snow that evaporates before it reaches the ground.
Cumulus congestus|7||Towering cumulus|A tall, growing cumulus that may become a thunderstorm.
Pyrocumulus|8||Flammagenitus;Fire cloud;Pyrocumulonimbus|A cloud made by the heat of a wildfire or volcano.
Roll cloud|8||Morning Glory;Morning Glory cloud|A long tube-shaped cloud that seems to roll across the sky.
Hole-punch cloud|8||Fallstreak hole;Cavum|A circular gap that forms when part of a cloud freezes and falls.
Iridescent cloud|8|||Shimmers with rainbow colours near the Sun.
Pileus|9||Cap cloud|A smooth cap that forms above a rising cumulus.
Banner cloud|9|||A flag-shaped cloud that streams from a mountain peak.`}]},
 {slot:4, questions:[
  {cat:'Chemistry',prompt:'Name a gas found in Earth’s atmosphere.',a:`Nitrogen|1||N2|Lightning and bacteria are the main ways it gets pulled out of the air into living things.
Oxygen|1||O2|Almost all of it was made by photosynthesis.
Carbon dioxide|1||CO2|Now above 420 parts per million, up from about 280 before industry.
Argon|3||Ar|Made inside rocks by the radioactive decay of potassium-40.
Water vapour|3||Water vapor;Steam;H2O|The most abundant greenhouse gas.
Methane|3||CH4|Around 80 times stronger than CO₂ as a greenhouse gas over 20 years.
Ozone|3||O3|Protective high up, a pollutant near the ground.
Helium|5||He|So light it leaks away into space.
Hydrogen|5||H2|Only about half a part per million of air, because it escapes to space.
Carbon monoxide|5||CO|Colourless, odourless and poisonous — it blocks haemoglobin.
Sulfur dioxide|6||SO2;Sulphur dioxide|Big volcanic eruptions inject it high up, cooling the planet.
Neon|6||Ne|About 18 parts per million of air — that’s where commercial neon comes from.
Nitrous oxide|6||N2O;Laughing gas|Laughing gas — also a greenhouse gas and ozone destroyer.
Krypton|8||Kr|About 1 part per million of air, extracted by liquefying air.
Radon|8||Rn|A radioactive gas that seeps up from rocks containing uranium.
Xenon|10|R|Xe|About 0.09 parts per million of air — and Earth seems to be “missing” xenon, a long-standing puzzle.
Nitrogen dioxide|6||NO2|A brown gas from traffic exhaust that irritates the lungs.
Ammonia|7||NH3|Mostly from farms; it helps form fine particle pollution.
Nitric oxide|7||NO|Made by lightning and car engines.
Chlorofluorocarbons|6||CFCs;CFC;Freon|Banned gases that thinned the ozone layer.
Hydrogen sulfide|8||H2S|The rotten-egg gas from volcanoes and swamps.
Hydroxyl radical|9||OH;Hydroxyl|The atmosphere’s “detergent,” which breaks down many pollutants.
Sulfur hexafluoride|9||SF6|The most potent greenhouse gas known, leaked from electrical equipment.
Carbonyl sulfide|9||COS|The most common sulfur gas in the air.
Isoprene|9|||Given off by trees on hot days; it helps make blue haze over forests.`},
  {cat:'Human Biology',prompt:'Name a part of the human eye.',a:`Retina|1|||Holds about 120 million rods and 6 million cones.
Pupil|1||Pupils|Just a hole — it looks black because light goes in and doesn’t come back.
Iris|1||Irises|Its patterns are unique enough for ID scanners.
Lens|2||Crystalline lens|Changes shape to focus; it stiffens with age, hence reading glasses.
Cornea|2|||Has no blood vessels — it gets oxygen straight from the air.
Optic nerve|3|||Carries signals from about a million nerve fibres to the brain.
Rod|4||Rods;Rod cells;Rod cell|Works in dim light but can’t see colour.
Cone|4||Cones;Cone cells;Cone cell|Three types of cone let you see colour.
Sclera|4||White of the eye|The tough white outer coat of the eye.
Blind spot|5|C|Optic disc;Optic disk|Where the optic nerve leaves the retina, there are no light receptors.
Macula|5|||The central retina, responsible for sharp detail.
Fovea|6|||A tiny pit packed with cones where vision is sharpest.
Conjunctiva|6|||The thin membrane that turns red in pink eye.
Vitreous humour|6||Vitreous;Vitreous humor;Vitreous body|The clear gel filling most of the eyeball.
Aqueous humour|7||Aqueous;Aqueous humor|Watery fluid that feeds the lens and cornea.
Choroid|7|||A layer of blood vessels that feeds the retina.
Ciliary body|8||Ciliary muscle|Its muscles reshape the lens, and it makes aqueous humour.
Schlemm’s canal|10|R|Schlemms canal;Canal of Schlemm|A tiny ring-shaped channel that drains fluid from the front of the eye — when it clogs, glaucoma can follow.
Eyelid|2||Eyelids|You blink about 15–20 times a minute.
Eyelash|2||Eyelashes;Lashes|Each lash lasts a few months before falling out.
Tear duct|4||Lacrimal duct;Tear ducts|Drains tears into your nose — which is why crying makes it run.
Lacrimal gland|5||Tear gland|Makes tears.
Photoreceptor|5||Photoreceptors|Rods and cones, the cells that turn light into signals.
Eye muscles|5||Extraocular muscles;Rectus muscle|Six muscles move each eye.
Orbit|6||Eye socket|The bony socket that holds the eye.
Tear film|6|||A three-layered film keeping the eye’s surface smooth.
Anterior chamber|7|||The fluid-filled space between cornea and iris.
Optic chiasm|8|||Where the optic nerves partly cross over.
Ganglion cell|8||Ganglion cells|Their axons form the optic nerve.
Meibomian gland|8||Meibomian glands|Oil glands in the eyelids that stop tears evaporating.
Limbus|8|||The border where the cornea meets the sclera.
Suspensory ligament|9||Zonules;Zonular fibres;Zonule|Fine fibres holding the lens in place.
Bipolar cell|9||Bipolar cells|Pass signals from rods and cones to ganglion cells.
Bruch’s membrane|9||Bruch's membrane;Bruchs membrane|A thin layer between the retina and choroid.`},
  {cat:'Ecology',prompt:'Name an invasive species.',a:`Cane toad|1||Cane toads|Released in Australia in 1935 to eat beetles; now spread across the north.
Rabbit|2||Rabbits;European rabbit|About two dozen released in Australia in 1859 became hundreds of millions.
Kudzu|3||Kudzu vine|“The vine that ate the South,” growing up to about 30 cm a day.
Zebra mussel|3||Zebra mussels|Arrived in the Great Lakes in ships’ ballast water and clogs pipes.
Japanese knotweed|3||Knotweed|Exploits cracks in walls and paving and is notoriously hard to kill.
Burmese python|3||Python;Pythons|Has wiped out most small mammals in parts of the Everglades.
Grey squirrel|4||Gray squirrel;Eastern gray squirrel|Brought to Britain from North America, it pushed out red squirrels.
Lionfish|4||Red lionfish|Venomous Pacific fish now spread across the Caribbean.
Asian carp|4||Silver carp;Bighead carp|Silver carp leap out of the water when startled by boats.
Fire ant|5||Fire ants;Red imported fire ant|Red imported fire ants reached the US in the 1930s and sting painfully.
Asian hornet|5||Yellow-legged hornet|Hunts honeybees outside their hives in Europe.
Spotted lanternfly|5||Lanternfly|Spread across the eastern US after arriving around 2014.
European starling|6||Starling;Starlings;Common starling|About 100 released in New York’s Central Park in 1890–91 became millions.
Water hyacinth|6|||A floating plant that can double its mat in a couple of weeks.
Brown tree snake|6||Brown treesnake|Wiped out most of Guam’s native forest birds.
Emerald ash borer|7||EAB|Has killed hundreds of millions of ash trees in North America.
Signal crayfish|8|C||Carries a plague that kills native European crayfish.
Rosy wolfsnail|10|R|Rosy wolf snail;Cannibal snail|Released to control giant African snails, it ate Hawaii’s native snails instead.
Rat|3||Rats;Black rat;Brown rat|Rats on islands have wiped out many seabird colonies.
Feral cat|5||Cat;Cats|Feral cats kill billions of animals a year in Australia alone.
Red fox|5||Fox|Introduced to Australia for hunting in the 1800s.
Feral pig|5||Wild boar;Feral hog;Pig|Feral pigs churn up soil and threaten native wildlife.
House sparrow|6||Sparrow|Spread worldwide alongside people.
Japanese beetle|6|||Skeletonises leaves across the eastern United States.
Giant hogweed|6|||Its sap can cause severe burns in sunlight.
Asian longhorned beetle|7||Asian long-horned beetle|Bores into and kills hardwood trees.
Feral camel|7||Camel;Camels|Australia has hundreds of thousands of wild camels.
Mongoose|7||Small Indian mongoose|Released to hunt rats in Hawaii; it ate birds’ eggs instead.
Stoat|7||Stoats;Ermine|Brought to New Zealand to control rabbits; it hunts native birds.
Brushtail possum|7||Possum;Common brushtail possum|A major forest pest in New Zealand.
Nutria|7||Coypu|A South American rodent that eats away wetlands.
Purple loosestrife|7|||A pretty wetland plant that crowds out native ones.
Himalayan balsam|7|||Fires its seeds up to 7 m away.
Snakehead|7||Northern snakehead|A fish that can breathe air and wriggle across land.
Argentine ant|7|||Forms enormous supercolonies spanning continents.
Common myna|7||Myna;Indian myna|An aggressive bird that takes over tree hollows.
Red-eared slider|7||Red eared slider;Terrapin|A pet turtle released into ponds worldwide.
Prickly pear|7||Opuntia|Once covered millions of hectares of Australia until a moth was released.
Round goby|8|||A bottom-dwelling fish spreading through the Great Lakes.
Yellow crazy ant|8||Crazy ant|Has killed millions of Christmas Island red crabs.
Varroa mite|8||Varroa|A parasite that weakens honeybee colonies.
Lantana|8|||A spreading shrub that’s toxic to livestock.
Gorse|8|||A spiny shrub that took over New Zealand hillsides.
Tree of heaven|8|||A fast-growing tree that poisons the soil around it.
Garlic mustard|8|||Releases chemicals that harm the fungi forest trees need.
Rhododendron|8||Rhododendron ponticum|Shades out woodland plants in Britain.
Killer shrimp|9|||A ferocious shrimp spreading through Europe’s waters.
Caulerpa taxifolia|9||Killer algae;Caulerpa|An aquarium seaweed that escaped into the Mediterranean.
Chytrid fungus|9|C|Chytrid;Bd|A fungus that has driven dozens of frog species extinct.
Miconia|9|||A tree that has taken over large areas of Tahiti’s forests.`},
  {cat:'Astronomy',prompt:'Name a star other than the Sun.',a:`Sirius|1||Dog Star|The brightest star in the night sky, 8.6 light-years away.
Polaris|1||North Star;Pole Star|Sits almost exactly above Earth’s North Pole.
Betelgeuse|2||Betelgeuze|A red supergiant that dimmed dramatically in 2019–2020.
Proxima Centauri|3||Proxima|The closest star to the Sun, about 4.24 light-years away.
Alpha Centauri|3||Rigil Kentaurus;Alpha Cen|Our nearest star system, easy to see from the southern hemisphere.
Vega|3|||One of the first stars ever photographed, in 1850.
Rigel|3|||A blue supergiant marking Orion’s foot.
Antares|4|||So big it would swallow Mars’s orbit if it replaced the Sun.
Aldebaran|4|||The red eye of Taurus the bull.
Arcturus|4|||The brightest star in the northern celestial hemisphere.
Altair|5|||Spins so fast it bulges at the equator.
Deneb|5|||One of the most luminous stars visible to the naked eye.
Canopus|6|||The second-brightest star; spacecraft use it to navigate.
Spica|6|||Actually two stars orbiting each other every four days.
Fomalhaut|7|||Ringed by a dusty debris belt imaged by Hubble and Webb.
Barnard’s Star|8||Barnards Star;Barnard's Star|Moves across our sky faster than any other star.
Eta Carinae|9|C||Its “Great Eruption” in the 1840s made it briefly one of the brightest stars.
Methuselah star|10|R|Methuselah;HD 140283|One of the oldest known stars, around 12 billion years old or more.
Procyon|5|||The brightest star in Canis Minor, just 11 light-years away.
Capella|5|||Actually four stars in two pairs.
Pollux|5|||An orange giant with a known planet.
Castor|5|||A system of six stars.
Regulus|5|||Spins so fast it’s flattened at the poles.
Bellatrix|6|||Orion’s left shoulder.
Achernar|6|||One of the flattest stars known, because it spins so fast.
Algol|6||Demon Star|An eclipsing binary that dims every 2.9 days.
Mizar|6|||Forms a famous naked-eye double with Alcor.
VY Canis Majoris|6||VY CMa|One of the largest known stars.
UY Scuti|6|||A red supergiant once listed as the largest known star.
Mira|7|||A pulsating star with a tail 13 light-years long.
Alcor|7|||Mizar’s faint companion, once used as an eyesight test.
Mintaka|7|||The westernmost star in Orion’s Belt.
Alnitak|7|||The easternmost star in Orion’s Belt.
Alnilam|7|||The middle star of Orion’s Belt.
Thuban|7|||The pole star when the pyramids were built.
Hadar|7||Beta Centauri|One of the pointer stars to the Southern Cross.
Acrux|7||Alpha Crucis|The brightest star of the Southern Cross.
Dubhe|7|||One of the pointer stars of the Big Dipper.
Albireo|7|||A striking gold-and-blue double star.
Tau Ceti|7|||A nearby Sun-like star that stars in a lot of science fiction.
Epsilon Eridani|7|||A young nearby star with a dusty disk.
Saiph|8|||Orion’s right knee.
Merak|8|||The other Big Dipper pointer star.
Shaula|8|||The stinger of Scorpius.
Sadr|8|||The heart of Cygnus the swan.
Wolf 359|8|||One of the closest stars, a small red dwarf.
Stephenson 2-18|8|||A contender for the largest known star.
R136a1|9|||The most massive star known, around 200 times the Sun’s mass.
Rasalhague|9|||The head of Ophiuchus.
TRAPPIST-1|6||Trappist 1|A small red dwarf with seven Earth-sized planets.
Tabby’s Star|8||Tabby's Star;Tabbys Star;KIC 8462852;Boyajian's Star|Dims in strange, irregular dips that puzzled astronomers.
Gacrux|8|||The red giant at the top of the Southern Cross.
Pistol Star|9|||One of the most luminous stars known, hidden behind dust near our galaxy’s centre.`},
  {cat:'Cell Biology',prompt:'Name a scientist famous for cell biology or genetics.',a:`Gregor Mendel|1||Mendel|Bred thousands of pea plants to find the rules of heredity.
Robert Hooke|2||Hooke|Coined the word “cell” in 1665 after looking at cork.
James Watson|2||Watson|Co-discovered DNA’s double helix in 1953.
Francis Crick|2||Crick|Co-discovered the double helix and proposed the “central dogma.”
Rosalind Franklin|2||Franklin|Her X-ray image “Photo 51” revealed DNA’s helical shape.
Antonie van Leeuwenhoek|3||Leeuwenhoek;Van Leeuwenhoek|First to see bacteria, through his own handmade microscopes.
Louis Pasteur|4||Pasteur|Disproved spontaneous generation with swan-necked flasks.
Jennifer Doudna|5||Doudna|Shared the 2020 Nobel Prize for CRISPR gene editing.
Emmanuelle Charpentier|6||Charpentier|Shared the 2020 Nobel Prize for CRISPR with Doudna.
Barbara McClintock|6||McClintock|Discovered “jumping genes” in maize.
Theodor Schwann|6||Schwann|Co-founded cell theory by showing animals are made of cells.
Matthias Schleiden|6||Schleiden|Co-founded cell theory by showing plants are made of cells.
Rudolf Virchow|7||Virchow|Argued that every cell comes from another cell.
Lynn Margulis|7||Margulis|Championed the idea that mitochondria were once free-living bacteria.
Thomas Hunt Morgan|7||Morgan;T. H. Morgan|Used fruit flies to show that genes sit on chromosomes.
Camillo Golgi|8|C|Golgi|The Golgi apparatus is named after him.
Walther Flemming|10|R|Flemming|Described chromosomes in dividing cells and coined the word “mitosis” in the 1880s.
Robert Brown|7||Brown|Named the cell nucleus in 1831.
Oswald Avery|7||Avery|Showed in 1944 that DNA carries genes.
Erwin Chargaff|7||Chargaff|Found that DNA has equal amounts of A and T, and of G and C.
Frederick Sanger|7||Sanger|Invented DNA sequencing and won two Nobel Prizes.
Kary Mullis|7||Mullis|Invented PCR, the way to copy DNA millions of times.
Craig Venter|7||Venter|Raced to sequence the human genome.
Alfred Hershey|8||Hershey|Showed with Martha Chase that genes are made of DNA.
Martha Chase|8||Chase|Ran the 1952 “blender experiment” with Alfred Hershey.
Francis Collins|8||Collins|Led the Human Genome Project.
Shinya Yamanaka|8||Yamanaka|Found how to turn adult cells back into stem cells.
Paul Nurse|8||Nurse|Found the genes that control the cell cycle.
Elizabeth Blackburn|8||Blackburn|Co-discovered telomerase.
Ilya Mechnikov|8||Metchnikoff;Mechnikov|Discovered phagocytes eating bacteria.
Santiago Ramón y Cajal|8||Ramon y Cajal;Cajal|Showed the nervous system is made of separate neurons.
Theodor Boveri|9||Boveri|Showed chromosomes carry inheritance.
Walter Sutton|9||Sutton|Linked Mendel’s laws to chromosomes.
Matthew Meselson|9||Meselson|Proved DNA copies itself semi-conservatively.
Christian de Duve|9||de Duve|Discovered lysosomes and peroxisomes.
George Palade|9||Palade|Discovered ribosomes with the electron microscope.
Har Gobind Khorana|9||Khorana|Helped crack the genetic code.
Marshall Nirenberg|9||Nirenberg|Cracked the first word of the genetic code.
Hugo de Vries|9||de Vries|Rediscovered Mendel’s work and coined “mutation.”
Hans Krebs|7||Krebs|Worked out the Krebs cycle that powers cells.
Peter Mitchell|9|||Explained how mitochondria use a proton gradient to make ATP.
Tim Hunt|9|||Discovered cyclins, the proteins that drive the cell cycle.
Rita Levi-Montalcini|9||Levi-Montalcini|Discovered nerve growth factor.`},
  {cat:'Physics',prompt:'Name a form of energy.',a:`Kinetic energy|1||Kinetic|Double your speed and your kinetic energy quadruples.
Potential energy|1||Potential|Stored energy waiting to be released.
Thermal energy|1||Thermal;Heat;Heat energy|The jiggling of atoms and molecules.
Light energy|2||Light;Radiant energy;Radiant|Sunlight delivers roughly 1,000 watts per square metre at midday.
Sound energy|2||Sound;Acoustic energy|Waves of pressure travelling through a material.
Electrical energy|2||Electric;Electricity;Electrical|A typical lightning bolt carries about a billion joules.
Chemical energy|2||Chemical|Stored in bonds — food, fuel and batteries.
Nuclear energy|3||Nuclear;Atomic energy|The Sun turns about 4 million tonnes of mass into energy every second.
Mechanical energy|3||Mechanical|The total kinetic plus potential energy of an object.
Gravitational potential energy|4||Gravitational;GPE;Gravitational energy|Hydroelectric dams turn it into electricity.
Elastic potential energy|4||Elastic;Elastic energy;Strain energy;Spring energy|Stored in stretched springs, bows and rubber bands.
Magnetic energy|5||Magnetic|Stored in magnetic fields; MRI magnets hold a lot of it.
Dark energy|8|C||Makes up about 68% of the universe and speeds up its expansion.
Zero-point energy|9||Zero point energy;Vacuum energy|Even at absolute zero, quantum systems keep a little energy.
Rest energy|10|R|Rest mass energy;Mass energy;Mass-energy|E = mc²: even matter at rest holds energy — one gram is worth about 90 trillion joules.
Solar energy|3||Solar|Sunlight, the source of almost all energy in Earth’s food webs.
Wind energy|3||Wind|The kinetic energy of moving air.
Hydroelectric energy|4||Hydroelectric;Hydropower|Falling water turning turbines.
Electromagnetic energy|5||Electromagnetic|Energy carried by light and other electromagnetic waves.
Geothermal energy|5||Geothermal|Heat from inside the Earth.
Tidal energy|5||Tidal|Energy from the rise and fall of the tides.
Wave energy|6|||Energy from ocean waves.
Biomass energy|6||Biomass|Energy stored in plants and other living matter.
Internal energy|6|||The total energy of the particles in a system.
Activation energy|6|||The energy needed to start a chemical reaction.
Latent heat|7|||Energy absorbed or released when something melts or boils.
Binding energy|7||Nuclear binding energy|The energy holding an atomic nucleus together.
Gibbs free energy|8||Free energy;Gibbs energy|Tells chemists whether a reaction can happen by itself.
Surface energy|8||Surface tension|Why water forms droplets.`},
  {cat:'Earth Science',prompt:'Name a type of natural disaster.',a:`Earthquake|1||Earthquakes;Quake|The biggest ever recorded was magnitude 9.5, in Chile in 1960.
Hurricane|1||Hurricanes;Typhoon;Cyclone;Tropical cyclone|Called typhoons in the northwest Pacific and cyclones in the Indian Ocean.
Tornado|1||Tornadoes;Twister|The US gets more tornadoes than any other country.
Flood|1||Floods;Flooding|The most common natural disaster worldwide.
Tsunami|2||Tsunamis;Tidal wave|Can cross an ocean at the speed of a jet plane.
Volcanic eruption|2||Volcano;Eruption;Volcanoes|Tambora’s 1815 eruption caused 1816’s “Year Without a Summer.”
Wildfire|2||Wildfires;Bushfire;Forest fire|Some pine cones only open in the heat of a fire.
Drought|3||Droughts|The 1930s Dust Bowl drought drove hundreds of thousands from the US plains.
Avalanche|3||Avalanches|Powder avalanches can reach around 300 km/h.
Landslide|3||Landslides;Mudslide;Rockslide|Often set off by heavy rain or earthquakes.
Blizzard|4||Blizzards;Snowstorm|Defined by strong wind and blowing snow, not just heavy snowfall.
Heatwave|4||Heat wave;Heatwaves|Often the deadliest weather disaster, though the least visible.
Sinkhole|5||Sinkholes|Forms when water dissolves rock such as limestone underground.
Dust storm|6||Dust storms;Sandstorm;Haboob|Saharan dust blows across the Atlantic and fertilises the Amazon.
Lahar|7||Lahars|A volcanic mudflow; one buried Armero, Colombia, in 1985.
Pyroclastic flow|7||Pyroclastic surge|A scorching avalanche of ash and gas — the killer at Pompeii.
Solar storm|8|C|Geomagnetic storm;Carrington event|The 1859 Carrington Event set telegraph offices on fire.
Limnic eruption|10|R|Lake overturn|A lake suddenly releases dissolved CO₂; Lake Nyos in Cameroon killed about 1,700 people in 1986.
Thunderstorm|3||Storm;Thunderstorms|About 2,000 are happening on Earth at any moment.
Flash flood|4||Flash floods|Can rise in minutes after heavy rain.
Lightning strike|4||Lightning|Lightning is about five times hotter than the Sun’s surface.
Hailstorm|5||Hail|The largest recorded hailstone was 20 cm across.
Storm surge|5|||Hurricane winds piling seawater onto the coast.
Ice storm|6|||Freezing rain coats everything in ice.
Cold wave|6||Cold snap|A sudden spell of extreme cold.
Rockfall|6|||Rocks breaking loose from cliffs.
Meteorite impact|6||Asteroid impact;Meteor strike|An impact 66 million years ago ended the dinosaurs.
Waterspout|7|||A tornado over water.
Firestorm|7|||A fire so intense it makes its own wind.
Locust swarm|7||Locusts|A swarm can cover hundreds of square kilometres.
Algal bloom|8||Red tide|Explosive algae growth that poisons water.
Volcanic winter|8|||Cooling after a huge eruption fills the sky with ash.
Land subsidence|8||Subsidence|Ground sinking as water is pumped from below.
Jökulhlaup|9||Jokulhlaup;Glacial outburst flood;Glacial lake outburst flood|An Icelandic word for a sudden flood bursting from a glacier.
Seiche|9|||A standing wave sloshing back and forth in a lake or bay.
Epidemic|6|C|Pandemic|Many disaster agencies count disease outbreaks as natural disasters.`}]},
 {slot:5, questions:[
  {cat:'Chemistry',prompt:'Name a form (allotrope) of carbon.',a:`Diamond|1||Diamonds|Each carbon bonds to four others in a rigid 3D lattice.
Graphite|1||Pencil lead|Pencil “lead” is graphite mixed with clay.
Graphene|2|||A single layer of carbon atoms, first isolated with sticky tape in 2004.
Carbon nanotube|3||Nanotube;Nanotubes;Carbon nanotubes;CNT|Rolled-up graphene, stronger than steel for its weight.
Buckminsterfullerene|4||Buckyball;Buckyballs;C60|C60, a football-shaped molecule named after architect Buckminster Fuller.
Fullerene|4||Fullerenes|A family of hollow carbon cages and tubes, discovered in 1985.
Charcoal|3|||Made by heating wood without oxygen.
Soot|5||Lampblack;Carbon black|Fine carbon particles from incomplete burning.
Amorphous carbon|5|||Carbon with no long-range crystal order.
Activated carbon|6||Activated charcoal|So porous that one gram can have over 1,000 m² of surface.
Glassy carbon|7||Vitreous carbon|A hard, glass-like carbon used for electrodes.
Lonsdaleite|8|C|Hexagonal diamond|“Hexagonal diamond,” found where meteorites have struck.
Carbon nanofoam|9||Nanofoam|An ultralight carbon foam that can be magnetic.
Graphyne|9|||A cousin of graphene long predicted on paper, with bulk samples first made in 2022.
Q-carbon|9||Q carbon|Made by zapping carbon with a laser; reported to glow and be magnetic.
Cyclocarbon|10|R|C18;Cyclo[18]carbon|A ring of 18 carbon atoms, first made and imaged in 2019.
Coke|6|||A fuel made by baking coal, used to make steel.
Diamond-like carbon|8||DLC|A hard coating used on drill bits and razor blades.
Carbyne|8||Linear acetylenic carbon|A one-atom-wide chain of carbon.
Nanodiamond|8||Nanodiamonds|Tiny diamonds found in meteorites and made in explosions.
Fullerite|9|||A solid crystal made of buckyballs.
Carbon nanobud|9||Nanobud;Nanobuds|A nanotube with buckyballs stuck to its sides.
Schwarzite|9||Schwarzites|A predicted curved carbon foam, partly made in the lab.
Chaoite|9|||A disputed carbon mineral reported from meteorite craters.`},
  {cat:'Human Biology',prompt:'Name a vitamin or mineral your body needs.',a:`Vitamin C|1||C;Vit C|Humans are among the few animals that can’t make it.
Vitamin D|1||D;Vit D;Sunshine vitamin|Your skin makes it in sunlight, and it acts like a hormone.
Iron|1||Fe|The core of haemoglobin, which carries oxygen in blood.
Calcium|1||Ca|About 99% of your body’s calcium is in bones and teeth.
Vitamin A|2||A;Vit A;Retinol|Needed to make the light-sensing pigment in your eyes.
Vitamin B12|3||B12;Cobalamin|Made only by microbes; it contains the metal cobalt.
Potassium|3||K|Keeps nerves firing and the heart beating steadily.
Zinc|3||Zn|Used by hundreds of enzymes.
Magnesium|3||Mg|Involved in hundreds of reactions, including making ATP usable.
Vitamin E|4||E;Vit E;Tocopherol|An antioxidant that protects cell membranes.
Vitamin K|4||Vit K|Needed for blood to clot; the K is from the German “Koagulation.”
Sodium|4||Na;Salt|Most people eat far more than they need, mainly from salt.
Folate|5||Folic acid;B9;Vitamin B9|Vital for growing cells — especially early in pregnancy.
Iodine|5||I|Too little causes goitre, a swollen thyroid.
Selenium|6||Se|Needed in tiny amounts but toxic in excess — Brazil nuts are full of it.
Thiamine|6|C|Vitamin B1;B1;Thiamin|Vitamin B1, the first vitamin discovered; lack of it causes beriberi.
Biotin|7||Vitamin B7;B7|Vitamin B7, found in eggs — though raw egg white can block it.
Molybdenum|10|R|Mo|A trace metal your body needs for just a handful of enzymes — you hold only a few milligrams.
B vitamins|4||Vitamin B;B complex|A group of eight vitamins that help release energy from food.
Vitamin B6|5||B6;Pyridoxine|Helps make neurotransmitters.
Phosphorus|4||P|Part of your bones, DNA and ATP.
Copper|5||Cu|Helps your body use iron.
Vitamin B2|6||B2;Riboflavin|Riboflavin — it can turn urine bright yellow.
Vitamin B3|6||B3;Niacin|Lack of it causes pellagra.
Fluoride|6||Fluorine|Strengthens tooth enamel.
Vitamin B5|7||B5;Pantothenic acid|Found in almost every food — its name means “from everywhere.”
Chloride|7||Chlorine;Cl|Part of stomach acid.
Manganese|7||Mn|Helps build bones and process nutrients.
Chromium|8||Cr|Helps insulin work.
Choline|8|||Needed to make the neurotransmitter acetylcholine.
Cobalt|8|C|Co|Your body needs it only inside vitamin B12.
Sulfur|8||Sulphur;S|Part of the amino acids in your hair and skin.`},
  {cat:'Ecology',prompt:'Name an animal that migrates.',a:`Salmon|1||Pacific salmon;Atlantic salmon|Returns from the ocean to the very stream where it hatched.
Wildebeest|2||Gnu;Wildebeests|About 1.5 million circle the Serengeti and Masai Mara each year.
Monarch butterfly|2||Monarch;Monarchs;Monarch butterflies|No single monarch makes the whole round trip — it takes several generations.
Goose|2||Geese;Canada goose|Flies in a V to save energy on each other’s wingtip air currents.
Humpback whale|3||Humpback;Whale;Whales;Humpbacks|Some swim over 8,000 km between feeding and breeding grounds.
Arctic tern|3||Tern;Arctic terns|Flies from the Arctic to the Antarctic and back every year — the longest migration of any animal.
Caribou|3||Reindeer|Some herds travel thousands of kilometres a year.
Swallow|3||Barn swallow;Swallows|European barn swallows winter in southern Africa.
Sea turtle|3||Turtle;Sea turtles;Leatherback;Loggerhead;Green turtle|Navigates by sensing Earth’s magnetic field.
Zebra|5||Zebras|Zebras in Botswana make one of Africa’s longest land migrations.
Gray whale|5||Grey whale;Gray whales|Swims up to about 20,000 km a year along North America’s west coast.
European eel|7||Eel;Eels|Swims to the Sargasso Sea to spawn — a journey only confirmed by tracking in 2022.
Christmas Island red crab|7||Red crab;Red crabs|Tens of millions march to the sea to spawn each year.
Bar-tailed godwit|8||Godwit|Flies nonstop from Alaska to New Zealand — over 11,000 km without landing.
Bogong moth|9||Bogong|Navigates by the stars to reach cool caves in the Australian Alps.
Globe skimmer|9|C|Wandering glider|A dragonfly that crosses the Indian Ocean — the longest insect migration known.
Zooplankton|10|R|Plankton;Copepods|Every night, countless tiny ocean animals rise from the deep to feed — the biggest migration on Earth.
Stork|4||White stork;Storks|White storks fly between Europe and Africa, avoiding the open sea.
Crane|4||Cranes;Sandhill crane|Some crane species fly over the Himalayas.
Swan|4||Swans;Whooper swan|Whooper swans fly between Iceland and Britain.
Hummingbird|5||Ruby-throated hummingbird|The ruby-throated hummingbird crosses the Gulf of Mexico nonstop.
Bluefin tuna|6||Tuna|Crosses entire oceans to feed and spawn.
Great white shark|6||Shark;White shark|One swam from South Africa to Australia and back in nine months.
Painted lady|6||Painted lady butterfly|Its round trip from Africa to the Arctic is one of the longest of any butterfly.
Locust|6||Locusts|Swarms can cross oceans.
Elk|6||Wapiti|Moves between summer mountain pastures and winter valleys.
Bat|6||Bats|Some bats migrate over 1,000 km between summer and winter roosts.
Pronghorn|7|||Makes one of the longest land migrations in the lower 48 US states.
Mule deer|7|||Some herds walk over 400 km between seasons.
Swift|7||Common swift|Can stay airborne for ten months without landing.
Elephant seal|7||Elephant seals|Makes two long migrations a year across the Pacific.
Saiga antelope|8||Saiga|A big-nosed antelope that roams the Central Asian steppe.
Red knot|8|||A shorebird that flies from the Arctic to the tip of South America.
Short-tailed shearwater|8||Shearwater|Loops around the whole Pacific every year.
Spiny lobster|8|||Marches across the seafloor in single-file lines.
Blackpoll warbler|9|||A tiny songbird that flies nonstop over the Atlantic in autumn.
Duck|3||Ducks|Many ducks fly south for the winter in large flocks.
Emperor penguin|5||Penguin;Penguins|Walks up to 100 km across sea ice to reach its breeding colony.
Albatross|6||Wandering albatross|Can circle the whole Southern Ocean, barely flapping its wings.
Cuckoo|6||Common cuckoo|Flies from Europe to central Africa each autumn, travelling alone.
Osprey|6||Ospreys|Fish hawks that fly between Europe and West Africa.`},
  {cat:'Astronomy',prompt:'Name a crewed space mission or space station.',a:`Apollo 11|1||Apollo XI;Moon landing|The first Moon landing, on 20 July 1969.
International Space Station|1||ISS;Space station|Continuously crewed since November 2000.
Apollo 13|2||Apollo XIII|“Houston, we’ve had a problem” — the crew looped the Moon and made it home.
Space Shuttle|2||Shuttle;Columbia;Challenger;Discovery;Atlantis;Endeavour|Flew 135 missions between 1981 and 2011.
Vostok 1|3||Vostok|Yuri Gagarin became the first human in space in 1961.
Mercury|4||Project Mercury|America’s first human spaceflight programme; Alan Shepard flew in 1961.
Gemini|4||Project Gemini|Practised the docking and spacewalks Apollo would need.
Mir|4||Mir space station|Valeri Polyakov spent a record 437 days in a row aboard it.
Apollo 8|5||Apollo VIII|The first crew to orbit the Moon — they took the Earthrise photo.
Skylab|5|||America’s first space station, launched in 1973.
Apollo 17|6||Apollo XVII|The last crewed Moon landing, in December 1972.
Tiangong|6||Tiangong space station;Chinese space station|China’s modular space station, completed in 2022.
Shenzhou 5|6||Shenzhou|Yang Liwei became China’s first astronaut in 2003.
Inspiration4|8||Inspiration 4|The first all-civilian crew to orbit Earth, in 2021.
Polaris Dawn|8||Polaris|Made the first commercial spacewalk, in 2024.
Apollo–Soyuz|9|C|Apollo-Soyuz;Apollo Soyuz;ASTP|In 1975, US and Soviet crews docked and shook hands in orbit.
Voskhod 2|9||Voskhod|Alexei Leonov made the first spacewalk in 1965.
Vostok 6|10|R|Vostok VI;Tereshkova|Valentina Tereshkova became the first woman in space in 1963 — and flew solo for nearly three days.
Apollo 1|5||Apollo I|Its crew died in a fire during a 1967 launch rehearsal.
Crew Dragon Demo-2|5||Demo-2;Crew Dragon|The first crewed flight of a commercial spacecraft, in 2020.
Apollo 12|6||Apollo XII|The second Moon landing, which visited the Surveyor 3 probe.
Salyut 1|7||Salyut|The world’s first space station, launched in 1971.
Apollo 15|7||Apollo XV|The first mission to drive a lunar rover.
Apollo 14|7||Apollo XIV|Alan Shepard hit golf balls on the Moon.
Apollo 16|7||Apollo XVI|Explored the Moon’s highlands in 1972.
Friendship 7|7||Mercury-Atlas 6|John Glenn became the first American to orbit Earth, in 1962.
STS-1|7||First Shuttle flight|The first Space Shuttle flight, in April 1981.
Apollo 9|8||Apollo IX|Tested the lunar module in Earth orbit.
Gemini 4|8||Gemini IV|Ed White made the first American spacewalk.
Voskhod 1|8|||The first spacecraft to carry more than one person.
Expedition 1|8|||The first long-stay crew on the International Space Station, in 2000.
Axiom Mission 1|8||Ax-1;Axiom-1|The first all-private crew to visit the ISS, in 2022.
Gemini 8|9||Gemini VIII|Neil Armstrong performed the first docking in space.
Fram2|9|||The first crewed flight over Earth’s poles, in 2025.`},
  {cat:'Cell Biology',prompt:'Name a part of a neuron or a cell of the nervous system.',a:`Neuron|1||Neurons;Nerve cell|Your brain has about 86 billion of them.
Axon|1||Axons|The longest run from your spine to your toes, about a metre.
Dendrite|2||Dendrites|Branching inputs — one neuron can receive thousands of connections.
Myelin sheath|2||Myelin|Fatty insulation that lets signals race at up to about 120 m/s.
Synapse|2||Synapses;Synaptic cleft|The tiny gap where neurons pass chemical messages.
Cell body|3||Soma|Holds the nucleus and keeps the neuron alive.
Axon terminal|4||Axon terminals;Synaptic terminal;Terminal button;Synaptic knob|Releases neurotransmitters into the synapse.
Node of Ranvier|5||Nodes of Ranvier|Gaps in the myelin where the signal is boosted.
Synaptic vesicle|6||Vesicle;Synaptic vesicles|Tiny bubbles packed with neurotransmitter.
Schwann cell|6||Schwann cells|Wraps nerves outside the brain and spinal cord in myelin.
Axon hillock|7||Hillock|Where the decision to fire is made.
Astrocyte|7||Astrocytes|Star-shaped glial cells that feed neurons and help form the blood–brain barrier.
Oligodendrocyte|8||Oligodendrocytes|Insulates many axons at once inside the brain and spinal cord.
Microglia|8||Microglial cell|The brain’s own immune cells.
Dendritic spine|8||Dendritic spines;Spine|Tiny bumps that change shape as you learn.
Purkinje cell|9|C|Purkinje cells;Purkinje neuron|Huge, fan-shaped neurons in the cerebellum that coordinate movement.
Von Economo neuron|10|R|Spindle neuron;Von Economo neurons;VEN|Large spindle cells found in only a few brain areas — in humans, great apes, whales and elephants.
Motor neuron|3||Motor neurons;Motor neurone|Carries commands from the spinal cord to muscles.
Sensory neuron|3||Sensory neurons|Carries signals from your senses to the brain.
Glial cell|4||Glia;Glial cells;Neuroglia|Support cells that roughly match neurons in number.
Neurotransmitter|4||Neurotransmitters|Chemical messengers released at synapses.
Interneuron|5||Interneurons;Relay neuron|Connects neurons to each other within the brain and spinal cord.
Receptor|6||Receptors|Proteins that catch neurotransmitters on the next cell.
Ion channel|6||Ion channels;Sodium channel|Gates that let charged atoms in and out to fire a signal.
Sodium-potassium pump|7||Sodium potassium pump|Resets the neuron after each signal.
Pyramidal neuron|7||Pyramidal cell|A cone-shaped neuron common in the cortex.
Mirror neuron|7||Mirror neurons|Fires both when you act and when you watch someone else act.
Grid cell|8||Grid cells|Fires in a hexagonal pattern to map space.
Place cell|8||Place cells|Fires when you’re in a particular location.
Neurofilament|8||Neurofilaments|Protein fibres that give axons their shape.
Axon collateral|8|||A side branch of an axon.
Nissl body|9||Nissl bodies;Nissl substance|Clumps of rough ER in the cell body.
Ependymal cell|9||Ependymal cells|Lines the brain’s fluid-filled spaces and makes cerebrospinal fluid.
Postsynaptic density|9|||A protein-packed patch where signals arrive.`},
  {cat:'Physics',prompt:'Name a unit of length or distance.',a:`Metre|1||Meter;m;Metres;Meters|Defined since 1983 by how far light travels in 1/299,792,458 of a second.
Kilometre|1||Kilometer;km;Kilometres;Kilometers|A marathon is 42.195 km.
Centimetre|1||Centimeter;cm|A hundredth of a metre — about a fingernail’s width.
Inch|1||in;Inches|Exactly 2.54 cm since 1959.
Foot|1||ft;Feet|Exactly 0.3048 metres.
Mile|1||Miles|5,280 feet, from the Roman “mille passus,” a thousand paces.
Millimetre|2||Millimeter;mm|About the thickness of a credit card.
Yard|2||Yards;yd|Exactly 0.9144 metres.
Light-year|2||Lightyear;Light year;ly|About 9.46 trillion km — a distance, not a time.
Nanometre|3||Nanometer;nm|Your fingernails grow roughly one nanometre a second.
Micrometre|4||Micrometer;Micron|A human hair is roughly 50–100 micrometres wide.
Astronomical unit|4||AU|The average Earth–Sun distance, about 150 million km.
Parsec|5||pc|About 3.26 light-years; short for “parallax second.”
Nautical mile|5||Nautical miles;nmi|1,852 metres, based on one minute of latitude.
Ångström|6||Angstrom;Å|0.1 nanometres — about the size of an atom.
Femtometre|8|C|Femtometer;Fermi;fm|About the size of a proton, also called a fermi.
Planck length|9||Planck|About 1.6 × 10⁻³⁵ m, where physics as we know it may break down.
Smoot|10|R|Smoots|A joke unit of 1.70 m — MIT student Oliver Smoot’s height, used to measure a Boston bridge in 1958.
Decimetre|6||Decimeter;dm|A tenth of a metre.
Fathom|6|||Six feet, used for water depth.
Furlong|6|||An eighth of a mile, still used in horse racing.
League|7|||About three miles — the distance a person walks in an hour.
Hand|7||Hands|Four inches, used for measuring horses.
Cubit|7|||The length of a forearm, used in the ancient world.
Megaparsec|7||Mpc|A million parsecs, used for distances between galaxies.
Light-second|7||Light second|About 300,000 km.
Picometre|7||Picometer;pm|A trillionth of a metre, used for atom sizes.
Chain|8|||22 yards — the length of a cricket pitch.
Rod|8||Perch;Pole|5.5 yards, an old surveying unit.
Thou|8||Mil|A thousandth of an inch.
Point|8|||A typesetting unit, about 0.35 mm.
Span|8|||The width of a spread hand, about 9 inches.
Gigaparsec|8||Gpc|A billion parsecs.
Link|9|||A hundredth of a surveyor’s chain.
Attometre|9||Attometer|A billionth of a billionth of a metre.
Verst|9|||An old Russian unit of just over 1 km.
Li|9|||A traditional Chinese unit, now set at 500 m.`},
  {cat:'Earth Science',prompt:'Name a volcano.',a:`Vesuvius|1||Mount Vesuvius;Vesuvio|Buried Pompeii and Herculaneum in 79 CE.
Mount St. Helens|1||Mt St Helens;St Helens;Mount Saint Helens;Mount St Helens|Its 1980 eruption blew away the north side of the mountain.
Mount Fuji|1||Fuji;Mt Fuji;Fujiyama|Japan’s highest mountain, last erupted in 1707.
Krakatoa|2||Krakatau|Its 1883 explosion was heard about 4,800 km away.
Etna|2||Mount Etna|Europe’s tallest active volcano, in Sicily.
Kilauea|3||Kīlauea|One of the most active volcanoes on Earth, on Hawaiʻi.
Mauna Loa|3|||The largest active volcano on Earth by volume.
Yellowstone|3||Yellowstone caldera;Yellowstone supervolcano|A supervolcano whose heat powers Old Faithful.
Eyjafjallajökull|4||Eyjafjallajokull|Its 2010 ash cloud grounded flights across Europe.
Kilimanjaro|4||Mount Kilimanjaro|Africa’s highest peak is a dormant volcano.
Pinatubo|5||Mount Pinatubo|Its 1991 eruption cooled the planet by about 0.5 °C.
Tambora|5||Mount Tambora|The largest eruption in recorded history, in 1815.
Stromboli|5|||Erupts so often it’s called the Lighthouse of the Mediterranean.
Mount Pelée|6||Pelee;Mont Pelée;Mount Pelee|Its 1902 eruption destroyed the town of Saint-Pierre on Martinique.
Popocatépetl|6||Popocatepetl;Popo|An active volcano visible from Mexico City.
Olympus Mons|7|C||On Mars — the largest volcano in the solar system.
Ojos del Salado|9|||The highest active volcano on Earth, on the Chile–Argentina border.
Ol Doinyo Lengai|10|R|Lengai;Oldoinyo Lengai|The only active volcano erupting carbonatite lava, which flows black and turns white as it cools.
Mauna Kea|4|||The tallest mountain on Earth measured from its base on the seafloor.
Mount Rainier|5||Rainier|A glacier-covered volcano near Seattle.
Mount Hood|6||Hood|Oregon’s highest mountain.
Mount Shasta|6||Shasta|A huge volcano in northern California.
Cotopaxi|6|||One of the highest active volcanoes, in Ecuador.
Chimborazo|6|||Its summit is the farthest point from Earth’s centre.
Nyiragongo|6|||Has one of the world’s largest lava lakes.
Hekla|6|||Medieval Icelanders called it the gateway to hell.
Merapi|6||Mount Merapi|One of Indonesia’s most active volcanoes.
Mayon|6||Mount Mayon|Famous for its near-perfect cone, in the Philippines.
Hunga Tonga|6||Hunga Tonga–Hunga Ha'apai;Hunga Tonga-Hunga Ha'apai|Its 2022 eruption sent pressure waves around the world.
Santorini|6||Thera|Its ancient eruption may have inspired the Atlantis legend.
Mount Ararat|6||Ararat|Turkey’s highest peak is a dormant volcano.
Mount Teide|6||Teide|Spain’s highest peak, on Tenerife.
Mount Erebus|7||Erebus|The southernmost active volcano, in Antarctica.
Katla|7|||A powerful Icelandic volcano under a glacier.
Paricutin|7||Parícutin|Grew from a Mexican cornfield in 1943.
Sakurajima|7|||Erupts almost constantly across the bay from Kagoshima, Japan.
Mount Agung|7||Agung|Bali’s highest and most sacred mountain.
Taal|7||Taal Volcano|A volcano inside a lake inside a volcano.
Mount Elbrus|7||Elbrus|Europe’s highest peak is a dormant volcano.
Pico de Orizaba|7||Citlaltépetl|Mexico’s highest peak.
Campi Flegrei|7||Phlegraean Fields|A restless caldera beside Naples.
Toba|7||Lake Toba|Its huge eruption about 74,000 years ago left a giant lake.
Surtsey|8|||An island born from the sea off Iceland in 1963.
Novarupta|8|||Made the 20th century’s largest eruption, in Alaska in 1912.
Laki|8|||Its 1783 eruption caused famine across Iceland.
Mount Unzen|8||Unzen|A Japanese volcano whose 1991 flows were deadly.
Vulcano|7|||An Italian island volcano that gave us the word “volcano.”
Mount Kenya|7|||An extinct volcano and Africa’s second-highest mountain.
Soufrière Hills|7||Soufriere Hills;Montserrat|Its eruptions since 1995 buried Montserrat’s capital, Plymouth.
Cumbre Vieja|7||La Palma|Its 2021 eruption on La Palma lasted 85 days.
Fagradalsfjall|7||Reykjanes|Woke up in 2021, starting a run of eruptions near Reykjavík.
Arenal|7|||A cone-shaped volcano in Costa Rica.
Nevado del Ruiz|7||Ruiz|Its 1985 mudflows buried the town of Armero.
Ruapehu|7||Mount Ruapehu|New Zealand’s largest active volcano, with ski fields on its slopes.
Grímsvötn|8||Grimsvotn|Iceland’s most often erupting volcano, under the Vatnajökull ice cap.
Klyuchevskaya Sopka|8||Klyuchevskoy|The highest active volcano in Asia, in Kamchatka.
Mount Aso|8||Aso|Has one of the largest calderas in the world, in Japan.
Mount Cameroon|8|||One of Africa’s most active volcanoes.
Villarrica|8|||A Chilean volcano with a lava lake in its crater.`}]},
 {slot:6, questions:[
  {cat:'Chemistry',prompt:'Name a type of chemical bond or intermolecular force.',a:`Covalent bond|1||Covalent|Atoms share pairs of electrons.
Ionic bond|1||Ionic|One atom hands electrons to another — table salt is held together this way.
Metallic bond|2||Metallic|A sea of shared electrons, which is why metals conduct electricity.
Hydrogen bond|2||Hydrogen bonding;H-bond;H bond|Holds DNA’s two strands together and makes water unusual.
Van der Waals force|3||Van der Waals;Van der Waals forces;VdW|Weak attractions that help geckos stick to walls.
Polar covalent bond|3||Polar bond;Polar covalent|Shared unevenly — water’s oxygen hogs the electrons.
Double bond|4||Double|Two shared pairs; atoms can’t rotate around it.
Triple bond|5||Triple|Nitrogen gas’s triple bond makes it very hard to react.
Dipole–dipole|5||Dipole-dipole;Dipole dipole;Dipole|Attraction between the charged ends of polar molecules.
London dispersion force|5||London forces;Dispersion force;London dispersion;Dispersion|Fleeting attractions that exist between all molecules.
Peptide bond|5||Peptide|Links amino acids into proteins.
Sigma bond|6||Sigma|Head-on overlap — every single bond is one.
Pi bond|6||Pi|Side-by-side overlap that forms the second part of a double bond.
Coordinate bond|6||Dative bond;Coordinate covalent bond;Dative covalent bond|Both shared electrons come from the same atom, as in metal complexes.
Disulfide bond|7||Disulfide;Disulphide bond;Disulfide bridge|Sulfur bridges that shape proteins — perms rearrange them in hair.
Phosphodiester bond|8||Phosphodiester|Links nucleotides into the backbone of DNA and RNA.
Quadruple bond|9|C|Quadruple|Found between some metal atoms; first recognised in 1964.
Banana bond|10|R|Bent bond;Banana bonds;Bent bonds|Curved “banana bonds” describe the strained bonds in tiny rings like cyclopropane.
Single bond|3||Single|One shared pair of electrons.
Nonpolar covalent bond|4||Nonpolar bond;Non-polar covalent|Electrons shared equally, as in oxygen gas.
Hydrophobic interaction|6||Hydrophobic effect|Why oil and water separate — it also folds proteins.
Amide bond|7||Amide|Links amino acids; peptide bonds are a type of amide bond.
Glycosidic bond|7||Glycosidic|Links sugars together, as in starch.
Ester bond|7||Ester|Holds fats together.
Ion–dipole force|7||Ion-dipole;Ion dipole|Why salt dissolves in water.
Delocalised bond|7||Delocalized bond;Aromatic bond;Delocalised|Electrons spread over a whole ring, as in benzene.
Salt bridge|8|||An ionic attraction that holds proteins in shape.
Pi stacking|8||π stacking;Pi-stacking|Flat rings stacking like plates, as in DNA.
Halogen bond|9|||A halogen atom acting like an electron acceptor.
Three-centre two-electron bond|9||Three-center two-electron bond;3c-2e bond|One electron pair holding three atoms, as in diborane.
Agostic interaction|9||Agostic|A C–H bond leaning in to a metal atom.`},
  {cat:'Human Biology',prompt:'Name a disease caused by a virus.',a:`Influenza|1||Flu;Influenza A|Its surface proteins H and N give strains names like H1N1.
COVID-19|1||Covid;Coronavirus;SARS-CoV-2;Covid 19|Caused by the coronavirus SARS-CoV-2, first identified in 2019.
Common cold|1||Cold;Head cold;Rhinovirus|Mostly rhinoviruses — over 100 types, so no single vaccine.
Chickenpox|2||Chicken pox;Varicella|The virus hides in nerves and can return decades later as shingles.
Measles|2||Rubeola|One of the most contagious diseases known.
HIV|2||AIDS;HIV/AIDS|Attacks the immune system’s CD4 T cells; untreated, it leads to AIDS.
Mumps|3|||Swells the salivary glands beside the jaw.
Rabies|3|||Almost always fatal once symptoms start, but preventable with prompt vaccination.
Ebola|3||Ebola virus disease;EVD|Spread through bodily fluids; first identified in 1976.
Polio|4||Poliomyelitis|Cases have fallen by over 99% since 1988 thanks to vaccines.
Smallpox|4||Variola|The first human disease ever eradicated, declared in 1980.
Hepatitis B|4||Hep B;HBV|Its vaccine was the first to help prevent a cancer — liver cancer.
Rubella|5||German measles|Mild in children but dangerous to unborn babies.
Shingles|5|C|Herpes zoster|The chickenpox virus waking up again, often decades later.
Dengue|6||Dengue fever|Spread by Aedes mosquitoes; a second infection can be worse than the first.
Zika|6||Zika virus|Linked to birth defects after the 2015–16 outbreak in the Americas.
Yellow fever|7|||Named for the jaundice it can cause; one vaccine dose usually lasts for life.
Hepatitis D|10|R|Hep D;Hepatitis delta;HDV|Can only infect people who already have hepatitis B — it borrows that virus’s coat.
Herpes|4||Cold sores;Cold sore|The cold sore virus stays in your nerves for life.
Norovirus|4||Stomach flu;Winter vomiting bug|Just a few virus particles can make you sick.
Hepatitis A|5||Hep A|Spread through contaminated food and water.
Hepatitis C|5||Hep C|Now curable with antiviral pills.
Rotavirus|5|||Once the leading cause of severe diarrhoea in babies; now prevented by a vaccine.
HPV|5||Human papillomavirus;Warts;Verruca|Causes warts — and its vaccine prevents cervical cancer.
Glandular fever|5||Mononucleosis;Mono;Epstein-Barr|Caused by the Epstein–Barr virus, sometimes called the kissing disease.
Mpox|5||Monkeypox|A poxvirus that spread worldwide in 2022.
SARS|5|||An outbreak in 2002–03 caused by a coronavirus.
MERS|6|||A coronavirus disease linked to camels.
Hand, foot and mouth disease|6||Hand foot and mouth|A common childhood illness with mouth sores and a rash.
RSV|6||Respiratory syncytial virus;Bronchiolitis|A common cause of bronchiolitis in babies.
Marburg virus disease|7||Marburg|A relative of Ebola, first identified in 1967.
Lassa fever|7||Lassa|Spread by rats in West Africa.
West Nile fever|7||West Nile virus;West Nile|Spread by mosquitoes, usually from birds.
Chikungunya|7|||Its name means “that which bends up,” for the joint pain it causes.
Croup|7|||Causes a barking cough in young children.
Tick-borne encephalitis|8||TBE|Spread by tick bites in Europe and Asia.
Japanese encephalitis|8|||Spread by mosquitoes in Asia; preventable by vaccine.
Hantavirus|8|||Spread by rodent droppings.
Nipah|8||Nipah virus|Spread by fruit bats; first identified in 1999.
Rift Valley fever|9|||Affects livestock and people in Africa.
Crimean-Congo haemorrhagic fever|9||Crimean-Congo hemorrhagic fever;CCHF|Spread by ticks across Africa, Asia and Europe.
Molluscum contagiosum|9||Molluscum|Causes small, pearly bumps on the skin.`},
  {cat:'Ecology',prompt:'Name a pollinator.',a:`Honeybee|1||Bee;Bees;Honey bee;Honeybees|Bees visit around two million flowers to make one pound of honey.
Butterfly|1||Butterflies|Tastes flowers with sensors on its feet.
Bumblebee|2||Bumblebees;Bumble bee|Buzz-pollinates, shaking pollen loose from flowers like tomatoes.
Hummingbird|2||Hummingbirds|Its heart can beat over 1,200 times a minute.
Moth|3||Moths;Hawk moth;Sphinx moth|Some hawk moths have tongues longer than their bodies.
Bat|3||Bats|Bats pollinate agave — no bats, no tequila.
Hoverfly|4||Hoverflies;Flower fly;Fly;Flies|Wasp look-alike flies that pollinate many crops.
Wasp|4||Wasps|Most wasps pollinate by accident while hunting or sipping nectar.
Beetle|5||Beetles|Among the oldest pollinators, visiting flowers since the age of dinosaurs.
Ant|6||Ants|Usually poor pollinators — many make antibiotics that damage pollen.
Sunbird|7||Sunbirds|The Old World’s nectar-sipping answer to hummingbirds.
Fig wasp|7||Fig wasps|Most fig species depend on their own tiny wasp partner.
Mosquito|7|C|Mosquitoes;Mosquitos|Male mosquitoes drink nectar — and some pollinate orchids.
Gecko|8||Geckos|Some island geckos lap nectar and carry pollen between flowers.
Black-and-white ruffed lemur|9||Ruffed lemur;Lemur|Possibly the largest pollinator on Earth, sipping traveller’s palm flowers.
Honey possum|10|R|Noolbenger|A tiny Australian marsupial that lives almost entirely on nectar and pollen.
Human|5|C|Humans;People|Vanilla is pollinated by hand almost everywhere it’s farmed.
Carpenter bee|6||Carpenter bees|A big solitary bee that nests in wood.
Mason bee|6||Mason bees|A super-efficient orchard pollinator.
Leafcutter bee|7||Leafcutter bees|Lines its nest with neat circles cut from leaves.
Sweat bee|7||Sweat bees|Drawn to the salt in your sweat.
Honeyeater|7||Honeyeaters|Australia’s nectar-feeding birds.
Lorikeet|7||Lorikeets;Rainbow lorikeet|A parrot with a brush-tipped tongue for nectar.
Lizard|7||Lizards|Some island lizards lap nectar and carry pollen.
Orchid bee|8||Orchid bees|Males collect perfumes from orchids.
Weevil|8||Weevils;Oil palm weevil|Pollinates the oil palm.
Thrips|8|||Tiny insects that pollinate some cycads.
Midge|8||Midges|Cacao flowers — and chocolate — depend on tiny midges.
Rodent|9||Mouse;Mice;Rock mouse|Some South African mice pollinate low-growing flowers.
Slug|9||Slugs|Some flowers are pollinated by slugs and snails.`},
  {cat:'Astronomy',prompt:'Name a comet or a meteor shower.',a:`Halley’s Comet|1||Halley;Halleys comet;Halley's Comet;Comet Halley|Returns about every 76 years — next due in 2061.
Perseids|2||Perseid|Peaks each August, from the debris of Comet Swift–Tuttle.
Leonids|3||Leonid|Produced spectacular meteor storms in 1833 and 1966.
Geminids|3|C|Geminid|Comes from an asteroid, 3200 Phaethon, not a comet.
Hale–Bopp|4||Hale-Bopp;Comet Hale-Bopp;Hale Bopp|Visible to the naked eye for a record 18 months in 1996–97.
Shoemaker–Levy 9|5||Shoemaker-Levy 9;Shoemaker Levy 9;SL9;Shoemaker-Levy|Broke apart and smashed into Jupiter in 1994.
Orionids|5||Orionid|Debris from Halley’s Comet, peaking in October.
Quadrantids|6||Quadrantid|Named after an obsolete constellation, Quadrans Muralis.
Lyrids|6||Lyrid|Recorded by Chinese observers over 2,600 years ago.
NEOWISE|6||Comet NEOWISE|A bright naked-eye comet in July 2020.
Hyakutake|7||Comet Hyakutake|Passed close to Earth in 1996; its tail is the longest ever measured.
Draconids|7||Draconid;Giacobinids|Debris from Comet Giacobini–Zinner, best seen in early evening.
Eta Aquariids|7||Eta Aquarids;Eta Aquariid|Halley’s other shower, peaking in May.
67P/Churyumov–Gerasimenko|8||67P;Churyumov-Gerasimenko;Comet 67P|Where Rosetta’s Philae lander touched down in 2014.
Tempel 1|8||Tempel|NASA’s Deep Impact fired a probe into it in 2005.
Encke|9||Comet Encke;Encke's comet|Has the shortest orbit of any known major comet, about 3.3 years.
2I/Borisov|10|R|Borisov;Comet Borisov|The first confirmed interstellar comet, found in 2019 by amateur astronomer Gennadiy Borisov.
Swift–Tuttle|6||Swift-Tuttle;Comet Swift-Tuttle|The parent comet of the Perseids.
Taurids|6||Taurid|A long autumn shower known for bright fireballs.
Tsuchinshan–ATLAS|7||Tsuchinshan-ATLAS|A bright comet seen around the world in October 2024.
Tempel–Tuttle|7||Tempel-Tuttle|The parent comet of the Leonids.
Ursids|7||Ursid|A December shower near the Little Dipper.
Delta Aquariids|7||Delta Aquariid|A summer shower best seen from the southern hemisphere.
Hartley 2|8||103P/Hartley;Comet Hartley 2|Visited by NASA’s EPOXI mission in 2010.
Lovejoy|8||Comet Lovejoy|A comet that survived a pass through the Sun’s atmosphere in 2011.
ISON|8||Comet ISON|A sungrazer that broke apart in 2013.
McNaught|8||Comet McNaught|The Great Comet of 2007, with a spectacular fanned tail.
Kohoutek|8||Comet Kohoutek|Hyped as the “comet of the century” in 1973, then fizzled.
ʻOumuamua|8|C|Oumuamua;'Oumuamua|The first known interstellar object, seen in 2017.
Wild 2|9||81P/Wild;Comet Wild 2|NASA’s Stardust brought its dust back to Earth.
West|9||Comet West|A brilliant comet that split into four in 1976.
Alpha Monocerotids|9||Alpha Monocerotid|A rare shower that occasionally bursts into an outburst.
3I/ATLAS|9|||The third known interstellar object, discovered in 2025.`},
  {cat:'Cell Biology',prompt:'Name a type of microorganism (microbe).',a:`Bacteria|1||Bacterium|You carry roughly as many bacterial cells as human cells.
Virus|1||Viruses|Not cells at all — they hijack cells to copy themselves.
Fungi|2||Fungus;Mould;Mold|Microscopic fungi gave us penicillin.
Yeast|2||Yeasts|Single-celled fungi that make bread rise and beer ferment.
E. coli|2||E coli;Escherichia coli;Ecoli|Most strains are harmless gut residents; a few cause food poisoning.
Salmonella|3|||Named after vet Daniel Salmon — not the fish.
Amoeba|3||Amoebae;Amoebas;Ameba|Moves by flowing its body into “false feet.”
Algae|3||Alga;Microalgae;Phytoplankton|Microscopic algae make a large share of the oxygen we breathe.
Protozoa|4||Protozoan;Protist;Protists|Single-celled eukaryotes that often hunt other microbes.
Paramecium|4||Paramecia|Swims with thousands of beating cilia.
Streptococcus|4||Strep|Causes strep throat — and a harmless cousin helps make yoghurt.
Plasmodium|5||Malaria parasite|The parasite behind malaria, spread by mosquitoes.
Euglena|5|||Can photosynthesise like a plant or eat like an animal.
Diatom|6||Diatoms|Single-celled algae living in glass shells of silica.
Archaea|6||Archaeon;Archaebacteria|Look like bacteria but form a separate domain of life.
Penicillium|6|||The mould Fleming saw killing bacteria in 1928.
Tardigrade|7|C|Water bear;Tardigrades|A micro-animal that survived exposure to open space in 2007.
Prochlorococcus|10|R||Tiny ocean cyanobacteria — probably the most abundant photosynthetic organism on Earth.
Staphylococcus|5||Staph|Lives on skin; some strains like MRSA resist antibiotics.
Lactobacillus|5|||Turns milk into yoghurt.
Bacillus|5|||Rod-shaped bacteria that form tough spores.
Cyanobacteria|5||Blue-green algae|Filled Earth’s air with oxygen billions of years ago.
Bacteriophage|6||Phage|A virus that infects bacteria.
Mycobacterium|6||Tuberculosis bacterium|Causes tuberculosis.
Clostridium|6|||Makes botulinum toxin — also used as Botox.
Listeria|6|||Can grow in the fridge.
Candida|6|||A yeast that can cause thrush.
Giardia|7|||A gut parasite that looks like a smiling face under the microscope.
Toxoplasma|7|||Spread by cats; it can change rodents’ behaviour.
Dinoflagellate|7||Dinoflagellates|Some glow blue in the sea at night.
Helicobacter pylori|7||H. pylori|Lives in the stomach and causes most ulcers.
Aspergillus|7|||A mould used to make soy sauce.
Trypanosoma|8||Trypanosome|Causes sleeping sickness.
Rotifer|8||Rotifers|A micro-animal with a crown of beating cilia.
Volvox|8|||A spinning green ball of thousands of cells.
Foraminifera|8||Foram;Forams|Shelled microbes whose remains make up some limestone.
Chlamydomonas|8|||A single-celled alga with two flagella.
Vorticella|9|||A bell-shaped microbe on a coiling stalk.
Radiolarian|9||Radiolarians|Builds intricate glassy skeletons.
Deinococcus radiodurans|9||Deinococcus|Can survive radiation thousands of times stronger than would kill a person.
Mycoplasma|9|||Among the smallest free-living cells.`},
  {cat:'Physics',prompt:'Name a law, principle or effect in physics.',a:`Newton’s laws|1||Newton's laws;Newtons laws;Laws of motion;Newton's first law;Newton's second law;Newton's third law;F=ma|Three laws of motion published in 1687.
Law of gravity|2||Gravity;Universal gravitation;Newton's law of gravitation;Law of universal gravitation|Every mass pulls on every other mass.
Conservation of energy|2||Law of conservation of energy;First law of thermodynamics|Energy is never created or destroyed, only changed.
Ohm’s law|2||Ohm's law;Ohms law;V=IR|Voltage equals current times resistance.
Doppler effect|3||Doppler|Why an ambulance siren drops in pitch as it passes.
Archimedes’ principle|3||Archimedes principle;Archimedes' principle;Buoyancy|An object is pushed up by the weight of fluid it displaces.
Hooke’s law|4||Hooke's law;Hookes law|A spring stretches in proportion to the force on it.
Bernoulli’s principle|4||Bernoulli's principle;Bernoulli principle;Bernoulli|Faster-moving fluid has lower pressure.
Boyle’s law|4||Boyle's law;Boyles law|Squeeze a gas and its pressure rises in proportion.
Uncertainty principle|5||Heisenberg uncertainty principle;Heisenberg's uncertainty principle|You can’t know a particle’s position and momentum exactly at once.
Pascal’s principle|5||Pascal's principle;Pascal's law|Pressure spreads equally through a fluid — the idea behind hydraulic brakes.
Photoelectric effect|5||Photoelectric|Light knocks electrons out of metal; explaining it won Einstein his Nobel Prize.
Coriolis effect|5||Coriolis;Coriolis force|Earth’s spin curves winds and ocean currents.
Snell’s law|6||Snell's law;Snells law|Describes how light bends between materials.
Pauli exclusion principle|6||Pauli principle;Exclusion principle|No two electrons in an atom can share the same quantum state.
Hall effect|7|||A magnetic field pushes current sideways — used in phone compasses.
Mpemba effect|8|C|Mpemba|The claim that hot water can sometimes freeze faster than cold — still debated.
Casimir effect|10|R|Casimir force|Two metal plates in a vacuum get pushed together by quantum fluctuations.
Special relativity|3||Relativity;Theory of relativity|Moving clocks run slow.
General relativity|3||Theory of general relativity|Gravity is the curving of spacetime.
Second law of thermodynamics|4||Entropy;Second law|Entropy always increases in an isolated system.
Conservation of momentum|4||Law of conservation of momentum|Why a gun recoils when it fires.
Conservation of mass|4||Law of conservation of mass|Mass is neither made nor destroyed in a chemical reaction.
Charles’s law|4||Charles's law;Charles law|A gas expands as it warms.
Greenhouse effect|4|||Gases that trap heat keep Earth about 33 °C warmer than it would be otherwise.
Coulomb’s law|5||Coulomb's law;Coulombs law|The force between charges falls with distance squared.
Faraday’s law|5||Faraday's law;Faradays law;Electromagnetic induction|A changing magnetic field makes a current.
Kepler’s laws|5||Kepler's laws;Keplers laws|Planets move in ellipses.
Gay-Lussac’s law|6||Gay-Lussac's law;Gay Lussac law|Heat a gas in a sealed tank and its pressure rises.
Avogadro’s law|6||Avogadro's law;Avogadros law|Equal volumes of gases hold equal numbers of molecules.
Lenz’s law|6||Lenz's law;Lenz law|An induced current opposes the change that made it.
Venturi effect|6||Venturi|Fluid speeds up through a narrow gap.
Butterfly effect|6||Chaos theory|Tiny changes can snowball in chaotic systems.
Hubble’s law|6||Hubble's law;Hubble-Lemaître law|Farther galaxies recede faster.
Third law of thermodynamics|7||Third law|You can never quite reach absolute zero.
Tyndall effect|7|||Why a torch beam shows up in fog.
Compton effect|7||Compton scattering|X-rays lose energy when they bounce off electrons.
Magnus effect|7||Magnus|Why a spinning ball curves.
Wien’s law|7||Wien's law;Wien's displacement law|Hotter objects glow bluer.
Stefan–Boltzmann law|7||Stefan-Boltzmann law|Glow power rises with temperature to the fourth power.
Equivalence principle|7|||Gravity and acceleration feel the same.
Zeroth law of thermodynamics|8||Zeroth law|The rule that makes thermometers work.
Zeeman effect|8|||Magnetic fields split spectral lines.
Seebeck effect|8||Thermoelectric effect|Heat differences make electricity.
Peltier effect|8|||Electricity makes one side hot and the other cold.
Meissner effect|8|||Superconductors push magnetic fields out, so magnets float.
Leidenfrost effect|8|||Water droplets skate on a hot pan on a cushion of steam.
Huygens’ principle|8||Huygens' principle;Huygens principle|Every point on a wave acts as a source of new waves.
Fermat’s principle|8||Fermat's principle|Light takes the quickest path.
Stark effect|9|||Electric fields split spectral lines.
Mössbauer effect|9||Mossbauer effect|Recoil-free gamma rays, used to test relativity.
Josephson effect|9|||Current flows between superconductors across a thin barrier.
Unruh effect|9|||An accelerating observer should see a warm glow in empty space.`},
  {cat:'Earth Science',prompt:'Name an ocean or sea.',a:`Pacific Ocean|1||Pacific|Bigger than all of Earth’s land put together.
Atlantic Ocean|1||Atlantic|Widening by a few centimetres a year at the Mid-Atlantic Ridge.
Indian Ocean|2||Indian|The warmest ocean.
Arctic Ocean|2||Arctic|The smallest and shallowest ocean.
Mediterranean Sea|2||Mediterranean;Med|Nearly dried up completely around 5.5 million years ago.
Southern Ocean|3||Southern;Antarctic Ocean|Encircles Antarctica, driven by the world’s strongest current.
Caribbean Sea|3||Caribbean|Holds the Cayman Trench, over 7 km deep.
Red Sea|3|||One of the saltiest seas, slowly widening into a future ocean.
Dead Sea|3|C||Despite the name, it’s a landlocked salt lake — the lowest land on Earth.
Black Sea|4|||Its deep water has almost no oxygen, preserving ancient shipwrecks.
North Sea|4|||Doggerland, now under its waves, was dry land about 10,000 years ago.
Baltic Sea|5||Baltic|Brackish and much less salty than the open ocean.
Caspian Sea|5||Caspian|The largest inland body of water — a sea or a lake, depending who you ask.
South China Sea|5|||One of the busiest shipping routes on Earth.
Bering Sea|6||Bering|Its shallow neighbour was once a land bridge between Asia and North America.
Arabian Sea|6||Arabian|Carries the summer monsoon winds toward South Asia.
Weddell Sea|8||Weddell|Where Shackleton’s ship Endurance sank; its wreck was found in 2022.
Sargasso Sea|10|R|Sargasso|The only sea with no coastline — it’s bounded by ocean currents in the Atlantic.
Sea of Japan|6||East Sea|Lies between Japan, Korea and Russia; its deep water is very cold.
East China Sea|6|||A shallow sea between China, Korea and Japan.
Yellow Sea|6|||Named for the sand that colours its water.
Coral Sea|6|||Home of much of the Great Barrier Reef.
Tasman Sea|6|||Between Australia and New Zealand.
Norwegian Sea|6|||Warm Atlantic water flows through it, keeping Norway’s coast ice-free.
Irish Sea|6|||Separates Ireland from Great Britain.
Adriatic Sea|6||Adriatic|Lies between Italy and the Balkans; Venice sits at its top.
Aegean Sea|6||Aegean|Dotted with thousands of Greek islands.
Aral Sea|6|||A lake that shrank by about 90% after its rivers were diverted.
Sea of Okhotsk|7||Okhotsk|The southernmost sea in the world to freeze over in winter.
Ross Sea|7|||One of the least disturbed ocean ecosystems on Earth.
Barents Sea|7|||An Arctic sea kept partly ice-free by the warm North Atlantic Current.
Beaufort Sea|7|||An icy Arctic sea north of Alaska and Canada.
Labrador Sea|7|||Where surface water sinks, helping drive the global ocean conveyor.
Celtic Sea|7|||Lies south of Ireland and west of Cornwall.
Ionian Sea|7|||Holds the deepest point of the Mediterranean, over 5 km down.
Tyrrhenian Sea|7|||Lies between Italy, Sicily, Sardinia and Corsica.
Philippine Sea|7|||Its eastern edge holds the Mariana Trench, the deepest place in the ocean.
Java Sea|7|||A shallow sea between the Indonesian islands of Java and Borneo.
Andaman Sea|7|||Lies west of Thailand and Myanmar.
Greenland Sea|7|||One of the places where cold water sinks to the ocean floor.
Sea of Galilee|7||Lake Tiberias|Despite the name, a freshwater lake — the lowest in the world.
Kara Sea|8|||An Arctic sea north of Siberia, frozen most of the year.
Laptev Sea|8|||A Siberian sea where much of the Arctic’s sea ice is born.
Ligurian Sea|8|||Lies off Genoa and Monaco and is a sanctuary for whales.
Sea of Marmara|8||Marmara|Connects the Black Sea and the Aegean.
Sea of Azov|8||Azov|The shallowest sea in the world.
Salton Sea|8|||A salty lake accidentally created in California in 1905.
Banda Sea|8|||A deep sea in eastern Indonesia, home of the old Spice Islands.
Sulu Sea|8|||Holds the Tubbataha Reefs, a World Heritage Site.
Scotia Sea|8|||Between South America and Antarctica, rich in krill.
Amundsen Sea|8|||Its fast-melting glaciers, like Thwaites, are watched closely by scientists.
Chukchi Sea|8|||An Arctic sea between Alaska and Siberia.
Bismarck Sea|9|||Lies north of Papua New Guinea.
Bellingshausen Sea|9|||An Antarctic sea west of the Antarctic Peninsula.
Gulf of Mexico|4|C|Gulf of America|A large ocean basin bordered by the USA, Mexico and Cuba.
Gulf of California|7||Sea of Cortez|A narrow sea in Mexico, once called “the world’s aquarium.”
Wadden Sea|8|||A tidal mudflat sea along the Dutch, German and Danish coasts.
Salish Sea|8|||The inland sea around Seattle and Vancouver, home to orcas.
Celebes Sea|8||Sulawesi Sea|A deep sea between the Philippines and Indonesia.
Timor Sea|8|||Lies between Timor and northern Australia.
White Sea|8|||An inlet of the Arctic Ocean in northwest Russia.`}]}
];

/* ================= EXTRA DAILY PROMPTS =================
   Used only by the built-in daily mix (on days with no days/*.json file), so the mix
   has at least 20 prompts per subject and goes weeks without repeating. */
const EXTRA = [
  {cat:'Physics',prompt:'Name a device that turns one form of energy into another.',a:`Light bulb|1||Lamp;Bulb|Turns electrical energy into light — old filament bulbs wasted about 90% as heat.
Battery|1|||Stores chemical energy and releases it as electricity.
Solar panel|1||Solar cell;Photovoltaic cell|Turns sunlight directly into electricity using silicon cells.
Wind turbine|1|||Turns the kinetic energy of moving air into electricity.
Electric motor|2||Motor|Turns electrical energy into motion using magnets.
Generator|2||Dynamo|Turns motion into electricity by spinning coils near magnets.
Speaker|2||Loudspeaker|Turns electrical signals into sound by vibrating a cone.
Microphone|2|||Turns sound vibrations into electrical signals.
Engine|2||Car engine;Petrol engine|Burns fuel to turn chemical energy into motion.
Toaster|3|||Turns electricity into heat using glowing wires.
Kettle|3|||Turns electrical energy into heat to boil water.
Microwave|3||Microwave oven|Turns electricity into microwaves that heat the water in food.
Television|3||TV|Turns electrical signals into light and sound.
Steam turbine|4||Turbine|Turns the energy of hot, high-pressure steam into spinning motion.
Fuel cell|4|||Combines hydrogen and oxygen to make electricity, with water as waste.
Thermocouple|5|||Two different metals joined together make a voltage when heated.
LED|3||Light-emitting diode|Turns electricity into light far more efficiently than old bulbs.
Hydroelectric dam|4||Dam|Turns the energy of falling water into electricity.
Nuclear reactor|4|||Splits atoms to release heat, which drives turbines.
Candle|3|||Turns the chemical energy in wax into light and heat.
Hair dryer|4|||Turns electricity into heat and moving air.
Electric guitar pickup|6||Pickup|Turns the vibration of steel strings into an electrical signal.
Piezoelectric crystal|6||Piezo|Squeeze it and it makes a voltage — it lights some gas lighters.
Peltier cell|7||Peltier element;Thermoelectric cooler|Uses electricity to move heat, cooling one side and warming the other.
Solar water heater|5|||Absorbs sunlight to heat water directly.
Glow stick|5|C||Turns chemical energy into light without heat.
Wave power generator|6||Wave energy converter|Captures the up-and-down motion of ocean waves.
Radioisotope thermoelectric generator|10|R|RTG|Nuclear batteries that power deep-space probes like Voyager.`},
  {cat:'Physics',prompt:'Name a property or part of a wave.',a:`Wavelength|1|||The distance from one wave crest to the next.
Frequency|1|||How many waves pass a point each second, measured in hertz.
Amplitude|1|||The height of a wave; for sound it sets the loudness.
Crest|2||Peak|The highest point of a wave.
Trough|2|||The lowest point of a wave.
Speed|2||Wave speed;Velocity|Wave speed equals frequency times wavelength.
Period|3||Time period|The time it takes for one complete wave to pass.
Hertz|4|C||The unit of frequency: one wave per second.
Phase|4|||Where a wave is in its cycle at a given moment.
Compression|4|||Where particles bunch together in a sound wave.
Rarefaction|5|||Where particles spread apart in a sound wave.
Node|5|||A point on a standing wave that doesn’t move.
Antinode|6|||A point on a standing wave that moves the most.
Wavefront|5|||A line joining points of a wave that are in step.
Pitch|4|||How high or low a sound seems, set by its frequency.
Intensity|5|||How much energy a wave carries through an area each second.
Polarisation|6||Polarization|Light waves vibrating in one direction; polarised sunglasses use it.
Interference|5|||Two waves adding up or cancelling out where they meet.
Diffraction|5|||Waves spreading out as they pass through a gap or around an edge.
Refraction|4|||Waves bending as they change speed between materials.
Reflection|3|||Waves bouncing off a surface.
Harmonic|6||Harmonics;Overtone|A frequency that is a whole-number multiple of the lowest one.
Doppler shift|6||Doppler effect|A change in frequency when the source or listener moves.
Wavenumber|8|||How many waves fit into a unit of distance.
Group velocity|8|||The speed at which a group of waves, and its energy, travels.
Phase velocity|8|||The speed at which a single crest moves.
Dispersion|7|||Different wavelengths travelling at different speeds, splitting light into colours.
Coherence|10|R||How steadily waves keep in step — lasers are highly coherent.`},
  {cat:'Physics',prompt:'Name a good electrical conductor or a good insulator.',a:`Copper|1|||The standard metal for household wiring because it conducts so well.
Rubber|1|||A classic insulator used to coat wires and make gloves for electricians.
Plastic|1|||Most plastics insulate, so they cover wires and plugs.
Metal|1|||Metals conduct because their electrons can move freely.
Silver|2|||The best electrical conductor of all metals.
Gold|2|||Doesn’t corrode, so it plates connectors in electronics.
Aluminium|2||Aluminum|Light and conductive; used in overhead power lines.
Glass|2|||An excellent insulator, once used on telegraph poles.
Wood|2|||Dry wood is an insulator; damp wood conducts a little.
Iron|3|||Conducts electricity, though not as well as copper.
Water|3||Salt water|Pure water barely conducts — the salts dissolved in it carry the current.
Graphite|3||Carbon|A form of carbon that conducts; used in pencils and electrodes.
Ceramic|3||Porcelain|Ceramic insulators hold up high-voltage power lines.
Air|3|||Insulates — until lightning rips through it.
Paper|4|||A good insulator when dry; once used inside cables.
Steel|3|||Conducts electricity; used in the cores of some power lines.
Cotton|4||Cloth|Dry cotton insulates; it once wrapped wires.
Mercury|5|||A metal that conducts while liquid; used in old tilt switches.
Diamond|5|||An excellent electrical insulator, though it conducts heat superbly.
Mica|6|||A mineral that insulates and withstands heat, used in toasters.
Teflon|6||PTFE|An insulator used to coat high-performance wires.
Graphene|6|||A single layer of carbon that conducts extremely well.
Human body|5||Skin|Conducts electricity, which is why electric shocks are dangerous.
Bakelite|7|||An early plastic used for plugs, switches and old phones.
Vacuum|7|C||Empty space has nothing to carry a current — the ultimate insulator.
Sulfur hexafluoride|9||SF6|An insulating gas used inside high-voltage switchgear.
Superconductor|7|||Some materials lose all electrical resistance when very cold.
Plasma|7|||Hot, charged gas that conducts electricity, as in lightning.
Ebonite|10|R||Hard rubber once used to insulate early telephones and electrical gear.`},
  {cat:'Physics',prompt:'Name a state of matter or a change of state.',a:`Solid|1|||Particles locked in place, so solids keep their shape.
Liquid|1|||Particles slide past each other, so liquids take the shape of their container.
Gas|1|||Particles fly about freely and fill any space.
Melting|1|||Solid turning to liquid; ice melts at 0 °C.
Freezing|1|||Liquid turning to solid.
Evaporation|1||Evaporating|Liquid turning to gas at its surface, even below boiling point.
Condensation|2|||Gas turning to liquid, like water on a cold window.
Boiling|2|||Liquid turning to gas throughout, at its boiling point.
Plasma|2|||Gas so hot its atoms lose electrons; stars are made of it.
Sublimation|3|||Solid turning straight into gas, like dry ice.
Deposition|4|||Gas turning straight into solid, like frost.
Vaporisation|4||Vaporization|Any change from liquid to gas.
Solidification|4|||Another word for a liquid turning solid.
Bose–Einstein condensate|4||Bose-Einstein condensate;BEC|Atoms cooled near absolute zero that act as one; first made in 1995.
Supercritical fluid|6|||Beyond a certain temperature and pressure, liquid and gas become one.
Ionisation|6||Ionization|Atoms losing or gaining electrons — the step that turns gas into plasma.
Recombination|7|||Ions and electrons joining back into neutral atoms.
Liquid crystal|6|||Flows like a liquid but lines up like a crystal — used in LCD screens.
Superfluid|6|||A liquid that flows with no friction, like helium near absolute zero.
Glass|7|C||An amorphous solid: rigid like a solid, but disordered like a liquid.
Fermionic condensate|8|||A cousin of the Bose–Einstein condensate, first made in 2003.
Quark–gluon plasma|7||Quark-gluon plasma|A soup of quarks and gluons that filled the early universe.
Neutron-degenerate matter|9||Degenerate matter|Matter crushed so tightly it is mostly neutrons, inside neutron stars.
Time crystal|8|||A system whose structure repeats in time; first made in 2016–17.
Supersolid|10|R||A strange state that is both solid and flows without friction, first made in 2019.`},
  {cat:'Physics',prompt:'Name a type of force.',a:`Gravity|1||Gravitational force;Weight|Pulls everything with mass towards everything else.
Friction|1|||Resists sliding between surfaces; it lets you walk without slipping.
Magnetism|2||Magnetic force|Pulls or pushes magnets and some metals.
Air resistance|2||Drag|Friction from air that slows falling and moving things.
Push|2|||Any force that moves something away from you.
Pull|2|||Any force that moves something towards you.
Tension|3|||The pulling force in a stretched rope or string.
Upthrust|3||Buoyancy|The upward push from a fluid that makes things float.
Electrostatic force|4||Static electricity;Electric force|Attraction or repulsion between electric charges.
Normal force|4||Reaction force;Contact force|The push from a surface holding you up.
Thrust|3|||The force that drives rockets and planes forward.
Lift|4|||The upward force on a wing as air flows over it.
Centripetal force|4|||The inward force that keeps something moving in a circle.
Strong nuclear force|4||Strong force|The strongest force, binding quarks and atomic nuclei together.
Weak nuclear force|5||Weak force|Causes some radioactive decay and helps power the Sun.
Electromagnetic force|5|||Holds atoms together and gives us light, electricity and magnetism.
Spring force|5||Elastic force|The push or pull from a squashed or stretched spring.
Torque|5|C||A turning force — what makes a spanner work.
Centrifugal force|5|C||The outward push you feel when turning — physicists call it a “fictitious” force.
Shear force|6|||Forces pushing parts of something in opposite directions, like scissors.
Compression|5|||A squeezing force that pushes material together.
Coriolis force|6||Coriolis effect|Earth’s spin makes winds and currents curve.
Van der Waals force|7||Van der Waals|Weak attraction between molecules; it helps geckos stick to walls.
Surface tension|7|||Pulls a liquid’s surface tight, letting insects walk on water.
Lorentz force|7|||The push on a charged particle moving through a magnetic field.
Casimir force|10|R|Casimir effect|Two metal plates in a vacuum are pushed together by empty space itself.`},
  {cat:'Physics',prompt:'Name a particle accelerator, detector or big physics experiment.',a:`Large Hadron Collider|1||LHC|The world’s largest particle collider: a 27 km ring under the Swiss–French border.
CERN|2|C||The European physics lab near Geneva where the web was invented in 1989.
LIGO|3|||Detected gravitational waves for the first time, in 2015.
ATLAS|3|||One of the two detectors at CERN that found the Higgs boson.
CMS|4||Compact Muon Solenoid|The other big CERN detector that found the Higgs boson.
Fermilab|4|||America’s top particle physics lab, near Chicago.
Tevatron|5|||Fermilab’s collider, where the top quark was discovered in 1995.
IceCube|5|||Detects neutrinos using a cubic kilometre of Antarctic ice.
Super-Kamiokande|5||Super Kamiokande;Kamiokande|A giant tank of ultra-pure water under a Japanese mountain that detects neutrinos.
ITER|5|||A giant fusion experiment being built in southern France.
SLAC|5|||A Californian lab with a 3 km-long particle accelerator.
ALICE|5|||A CERN detector that studies quark–gluon plasma.
LHCb|6|||A CERN detector studying why the universe has more matter than antimatter.
Diamond Light Source|6||Diamond|The UK’s synchrotron, making bright X-rays for research.
Large Electron–Positron Collider|6||LEP;Large Electron-Positron Collider|CERN’s collider before the LHC, using the same tunnel.
Relativistic Heavy Ion Collider|6||RHIC|Smashes gold nuclei together in New York.
DUNE|6||Deep Underground Neutrino Experiment|Will fire neutrinos 1,300 km underground from Illinois to South Dakota.
Virgo|6|||A gravitational-wave detector near Pisa, Italy.
KATRIN|7|||Weighs the neutrino using a giant spectrometer in Germany.
Cyclotron|5|||A spiral particle accelerator invented by Ernest Lawrence in the early 1930s.
European XFEL|7||XFEL|A 3.4 km X-ray laser in Hamburg that films molecules.
Belle II|7|||A Japanese detector hunting for new physics in B mesons.
JET|7||Joint European Torus|A fusion reactor in England that set fusion energy records.
National Ignition Facility|6||NIF|Used lasers to get more energy out of fusion than went in, in 2022.
SNOLAB|7||Sudbury Neutrino Observatory|An underground lab 2 km down a Canadian mine.
Borexino|8|||Measured neutrinos from the Sun’s core, under Italy’s Gran Sasso mountain.
Muon g-2|8||g-2|Measured how muons wobble in a magnetic field with extreme precision.
Cockcroft–Walton generator|10|R|Cockcroft-Walton|The accelerator that split the atom artificially for the first time, in 1932.`},
  {cat:'Physics',prompt:'Name an optical instrument or something that bends or reflects light.',a:`Mirror|1|||Reflects light so well you can see an image in it.
Lens|1|||Curved glass or plastic that bends light to focus it.
Glasses|1||Spectacles|Lenses that correct short or long sight.
Telescope|1|||Gathers and focuses light from distant objects.
Microscope|1|||Uses lenses to magnify tiny things.
Prism|2|||Splits white light into a rainbow.
Magnifying glass|2|||A single convex lens that makes things look bigger.
Camera|2|||Uses a lens to focus an image onto a sensor or film.
Binoculars|2|||Two telescopes side by side, with prisms to shorten them.
Contact lens|3||Contact lenses|A thin lens that sits right on your eye.
Periscope|3|||Uses two mirrors to see over walls or out of submarines.
Water|3|||Bends light, making a straw look broken in a glass.
Optical fibre|4||Optical fiber;Fibre optic|Traps light inside by total internal reflection.
Kaleidoscope|4|||Angled mirrors make repeating patterns.
Projector|4|||Uses a lens to throw an enlarged image onto a screen.
Raindrop|4|C|Raindrops|Each drop bends and reflects sunlight to make a rainbow.
Diffraction grating|5|||Thousands of fine lines split light into colours, like on a CD.
Spectroscope|5||Spectrometer|Splits light into a spectrum to identify chemicals.
Retroreflector|6||Cat's eye;Cat’s eye|Sends light straight back where it came from — cat’s eyes on roads use this.
Fresnel lens|6|||A flat lens of rings, invented for lighthouses.
Beam splitter|6|||Lets some light through and reflects the rest.
Endoscope|5|||A flexible tube of optical fibres to see inside the body.
Camera obscura|5|||A dark room with a pinhole that projects an upside-down image.
Interferometer|6|||Combines light beams to measure tiny distances.
Sextant|6|||Uses mirrors to measure the angle of the Sun or stars for navigation.
Heliostat|7|||A mirror that turns to keep reflecting sunlight onto a target.
Gravitational lens|7|C||Gravity from a galaxy can bend light like a giant lens.
Zoetrope|8|||A spinning drum with slits that makes pictures seem to move.
Nicol prism|10|R||A calcite crystal cut to make polarised light, used in early microscopes.`},
  {cat:'Physics',prompt:'Name a component of an electric circuit.',a:`Battery|1||Cell|Supplies the voltage that pushes current around the circuit.
Wire|1|||Carries current between components, usually copper.
Switch|1|||Opens or closes a circuit.
Bulb|1||Lamp|Glows when current flows through it.
Resistor|2|||Limits how much current flows.
Fuse|2|||A thin wire that melts if too much current flows.
Capacitor|3|||Stores charge and releases it quickly, as in a camera flash.
LED|3|||A light-emitting diode that only lets current flow one way.
Motor|3|||Turns electrical energy into movement.
Diode|3|||Lets current flow in only one direction.
Transistor|3|||A tiny switch or amplifier; a phone chip holds billions.
Buzzer|3|||Makes a sound when current flows.
Ammeter|4|||Measures current, connected in series.
Voltmeter|4|||Measures voltage, connected in parallel.
Variable resistor|4||Rheostat;Potentiometer|A resistor you can adjust, like a dimmer switch.
Thermistor|5|||Its resistance changes with temperature.
LDR|5||Light-dependent resistor|A light-dependent resistor: its resistance drops in bright light.
Inductor|5||Coil|A coil that resists changes in current.
Transformer|5|||Steps voltage up or down using two coils.
Relay|5|||An electrically operated switch.
Circuit breaker|5|||A switch that trips off automatically when current gets too high.
Microchip|5||Integrated circuit|A whole circuit packed onto a sliver of silicon.
Earth wire|6||Ground|A safety wire that carries stray current safely into the ground.
Solder|6|C||A low-melting metal used to join components — not a component itself.
Oscillator|7|||Makes a repeating signal, like a clock tick.
Varistor|7|||Protects circuits from sudden voltage spikes.
Memristor|9|||A resistor that remembers how much current has passed through it.
Thyristor|8|||A heavy-duty electronic switch used in power control.
Crystal oscillator|8|||A quartz crystal that keeps time in watches and computers.
Reed switch|10|R||A switch with two metal reeds in glass that snap shut near a magnet.`},
  {cat:'Physics',prompt:'Name a source of energy.',a:`Solar|1||Sun;Solar power|Sunlight, turned into electricity or heat.
Wind|1||Wind power|Moving air spins turbines to make electricity.
Coal|1|||A fossil fuel made from ancient plants.
Oil|1||Petroleum|A fossil fuel made from ancient marine life.
Natural gas|1||Gas|A fossil fuel that is mostly methane.
Nuclear|1||Nuclear power;Uranium|Energy released by splitting uranium atoms.
Hydroelectric|2||Hydro;Water|Falling water turning turbines.
Geothermal|2|||Heat from deep inside the Earth; Iceland uses lots of it.
Wood|2|||The oldest fuel humans have used.
Tidal|2||Tidal power|Uses the rise and fall of the tides.
Biomass|3|||Plants and waste burned or turned into fuel.
Wave power|3||Waves|Captures the motion of ocean waves.
Biofuel|3||Biodiesel|Fuel made from plants, like ethanol or biodiesel.
Food|3|C||Your body runs on the chemical energy in food.
Hydrogen|4|||Burns or powers fuel cells, leaving only water.
Fusion|4||Nuclear fusion|Joining atoms together, as the Sun does.
Peat|5|||Partly rotted plants, dug up and burned as fuel.
Ethanol|5|||An alcohol fuel made from crops like sugar cane.
Biogas|5||Methane|Methane made by microbes breaking down waste.
Batteries|5|C|Battery|They store energy rather than produce it.
Propane|6|||A bottled gas used for barbecues and heaters.
Oil shale|6||Shale oil|Rock that can be heated to release oil.
Ocean thermal|7||OTEC|Uses the temperature difference between warm and cold seawater.
Dung|6||Animal dung|Dried animal dung is burned for cooking in many places.
Osmotic power|9||Blue energy;Salinity gradient power|Makes electricity where fresh river water meets salty seawater.
Antimatter|7|C||Would release huge energy — but it costs far more to make than it gives.
Thorium|7|||A radioactive metal that could fuel future nuclear reactors.
Space-based solar power|10|R|Space solar power|Collecting sunlight in orbit and beaming it down as microwaves.`},
  {cat:'Physics',prompt:'Name an optical effect or light phenomenon.',a:`Rainbow|1|||Sunlight bent and reflected inside raindrops.
Reflection|1|||Light bouncing off a surface.
Refraction|1|||Light bending as it passes between materials.
Shadow|2|||Forms where an object blocks light.
Mirage|2|||Hot air bends light, making “water” appear on hot roads.
Eclipse|2|||One body moving into another’s shadow.
Diffraction|3|||Light spreading as it passes edges or tiny gaps.
Aurora|3||Northern lights|Glowing curtains of light made by solar particles hitting the air.
Dispersion|3|||White light splitting into its colours.
Total internal reflection|4|||Light trapped inside glass or water; it makes diamonds sparkle.
Scattering|4||Rayleigh scattering|Air scatters blue light most, which is why the sky is blue.
Interference|4|||Light waves adding up or cancelling, as in soap bubble colours.
Polarisation|4||Polarization|Light vibrating in one direction; polarised sunglasses cut glare.
Fluorescence|4|||Glowing while lit by UV light.
Phosphorescence|5|||Glowing on after the light is switched off.
Iridescence|5|||Colours that shift with viewing angle, like on a butterfly wing.
Halo|5|||A ring around the Sun or Moon made by ice crystals.
Sun dog|6||Parhelion|Bright spots either side of the Sun, made by ice crystals.
Glory|7|||Coloured rings around your shadow on a cloud below you.
Fata Morgana|7|||A complex mirage that makes ships appear to float.
Bioluminescence|5|||Light made by living things, like fireflies.
Lens flare|5|||Bright streaks from light bouncing inside a camera lens.
Chromatic aberration|6|||Coloured fringes caused by a lens bending colours differently.
Green flash|6|||A brief green spot as the Sun sets over the sea.
Cherenkov radiation|7|||Blue glow when particles outrun light in water.
Brocken spectre|8||Brocken specter|Your giant shadow cast on mist, often with a glory around it.
Moiré pattern|8||Moire|Wavy patterns when two fine grids overlap.
Birefringence|8|||Some crystals split light into two, making double images.
Novaya Zemlya effect|10|R||A polar mirage that makes the Sun appear before it has actually risen.`},
  {cat:'Physics',prompt:'Name something that is magnetic or uses magnets.',a:`Fridge magnet|1||Magnet|A permanent magnet; many use flexible strips with alternating poles.
Compass|1|||A magnetised needle that lines up with Earth’s magnetic field.
Iron|1|||The classic magnetic metal.
Earth|2|||Its liquid iron outer core makes a giant magnetic field.
Electric motor|2||Motor|Magnets and electric currents push against each other to spin it.
Speaker|2||Loudspeaker|A magnet and coil turn electrical signals into sound.
MRI scanner|2||MRI|Uses a magnet tens of thousands of times stronger than Earth’s field.
Nickel|3|||One of the few metals that is magnetic at room temperature.
Cobalt|3|||A magnetic metal used in strong permanent magnets.
Hard drive|3|||Stores data as tiny magnetised regions on a spinning disc.
Credit card|3||Magnetic stripe|The black stripe on the back is magnetic.
Generator|3|||Spins coils near magnets to make electricity.
Maglev train|3||Maglev|Floats above the track on magnets — the fastest reach over 600 km/h.
Steel|3|||Most steels are magnetic, though some stainless steels aren’t.
Electromagnet|3|||A coil of wire that becomes a magnet when current flows.
Scrapyard crane|4||Crane|Uses a huge electromagnet to lift cars.
Headphones|4|||Tiny magnets and coils make the sound.
Microwave oven|5|||Its magnetron uses magnets to make microwaves.
Induction hob|5||Induction cooker|A changing magnetic field heats the pan directly.
Lodestone|5||Magnetite|A naturally magnetised rock, used in the first compasses.
Cassette tape|5|||Stores sound on magnetised tape.
Neodymium|5|||Makes the strongest permanent magnets you can buy.
Particle accelerator|6|||Powerful magnets steer and focus particle beams.
Sun|6|||Its tangled magnetic field causes sunspots and solar flares.
Magnetar|6|||A neutron star with the strongest magnetic fields known.
Pigeons|7||Birds|Homing pigeons may sense Earth’s magnetic field to navigate.
Magnetotactic bacteria|8|||Bacteria that grow tiny magnet crystals to steer by.
Ferrofluid|7|||A liquid full of magnetic particles that forms spikes near a magnet.
Gadolinium|8|||Magnetic only below about 20 °C — it switches with temperature.
Mu-metal|10|R||A nickel-iron alloy used to shield sensitive equipment from magnetic fields.`},
  {cat:'Physics',prompt:'Name a famous thought experiment or paradox in physics.',a:`Schrödinger’s cat|1||Schrodinger's cat;Schrödinger's cat|A cat in a box both alive and dead, to show how odd quantum physics is.
Twin paradox|2|||A space-travelling twin comes home younger than the one who stayed.
Grandfather paradox|2|||What happens if you go back in time and stop your own birth?
Maxwell’s demon|3||Maxwell's demon|An imagined being that seems to beat the second law of thermodynamics.
Newton’s cannonball|4||Newton's cannonball|A cannonball fired fast enough would fall around Earth forever — an orbit.
Zeno’s paradoxes|4||Zeno's paradox;Zeno's paradoxes|Ancient puzzles claiming that motion is impossible.
Fermi paradox|3|||If aliens are likely, where is everybody?
Olbers’ paradox|5||Olbers' paradox;Olbers paradox|If the universe is endless, why is the night sky dark?
Ladder paradox|5||Barn-pole paradox|A ladder that seems both to fit and not fit in a barn, thanks to relativity.
EPR paradox|5||Einstein–Podolsky–Rosen|Einstein’s challenge to quantum entanglement, published in 1935.
Einstein’s elevator|5||Einstein's elevator|You can’t tell gravity from acceleration in a closed lift.
Galileo’s falling bodies|5||Leaning Tower of Pisa|Tie a heavy and a light ball together: should they fall faster or slower?
Quantum suicide|6|||A grim thought experiment about the many-worlds idea.
Wigner’s friend|6||Wigner's friend|Two observers disagree about whether a quantum measurement has happened.
Bootstrap paradox|5|||An object or idea with no origin, looping through time.
Black hole information paradox|6||Information paradox|Does information vanish when a black hole evaporates?
Bell’s spaceship paradox|7||Bell's spaceship paradox|Does a string between two accelerating spaceships snap?
Laplace’s demon|7||Laplace's demon|A being who knows every atom could predict the whole future.
Boltzmann brain|7|||A self-aware brain popping out of random chaos.
Heisenberg’s microscope|7||Heisenberg's microscope|Shows why measuring position disturbs momentum.
Ehrenfest paradox|8|||A spinning disc puzzles relativity about its circumference.
Feynman’s sprinkler|8||Feynman's sprinkler|Which way does a lawn sprinkler turn if it sucks water in?
Mpemba effect|7|C||The claim that hot water can freeze faster than cold.
Gibbs paradox|8|||A puzzle about entropy when mixing identical gases.
Brownian ratchet|8||Feynman ratchet|Why random jiggling can’t power a machine for free.
Stevin’s wreath of spheres|10|R|Stevin's wreath;Clootcransbewijs|A 1586 proof using a loop of balls on a triangle to show perpetual motion is impossible.`},
  {cat:'Physics',prompt:'Name a physical quantity you can measure.',a:`Mass|1|||How much matter something has, measured in kilograms.
Length|1||Distance|How long something is, measured in metres.
Time|1|||Measured in seconds, defined by caesium atoms.
Temperature|1|||How hot or cold something is, in kelvin or degrees.
Speed|1|||How fast something moves: distance divided by time.
Volume|2|||How much space something takes up.
Weight|2|||The force of gravity on a mass, measured in newtons.
Force|2|||A push or pull, measured in newtons.
Energy|2|||The ability to do work, measured in joules.
Velocity|2|||Speed in a given direction.
Acceleration|3|||How quickly velocity changes.
Pressure|3|||Force spread over an area, measured in pascals.
Power|3|||How quickly energy is used, measured in watts.
Current|3||Electric current|The flow of electric charge, measured in amps.
Voltage|3||Potential difference|The push that drives current, measured in volts.
Density|3|||Mass per unit volume — why oil floats on water.
Resistance|4|||How much something opposes current, measured in ohms.
Momentum|4|||Mass times velocity.
Frequency|4|||How often something repeats each second, in hertz.
Charge|5||Electric charge|Measured in coulombs; electrons carry negative charge.
Luminosity|6||Brightness|The total power a star gives off as light.
Work|5|||Energy transferred by a force moving something.
Torque|6|||A turning force, measured in newton-metres.
Viscosity|6|||How thick or runny a liquid is.
Entropy|6|||A measure of disorder, which always tends to increase.
Capacitance|7|||How much charge something can store, measured in farads.
Inductance|8|||How a coil resists changes in current, measured in henries.
Magnetic flux|8|||The amount of magnetic field passing through an area, in webers.
Angular momentum|6|||Why spinning skaters speed up when they pull their arms in.
Impulse|7|||Force times the time it acts for.
Luminous intensity|8|||Brightness in a direction, measured in candelas.
Jerk|9|||How quickly acceleration changes — yes, that’s its real name.
Absement|10|R||Displacement added up over time — used to describe how some musical instruments respond.`},
  {cat:'Ecology',prompt:'Name an apex predator.',a:`Lion|1|||Lions hunt in groups, mostly the females.
Tiger|1|||The largest wild cat, hunting alone at night.
Great white shark|1||Shark;White shark|Can sense a drop of blood in a huge volume of water.
Orca|1||Killer whale|Hunts sharks, seals and even whales, in family pods.
Polar bear|2|||The largest land carnivore, hunting seals on sea ice.
Wolf|2||Grey wolf;Gray wolf|Hunts in packs and can take down animals much larger than itself.
Crocodile|2||Saltwater crocodile|Saltwater crocodiles are the largest living reptiles.
Eagle|2||Bald eagle;Golden eagle|Large eagles sit at the top of many food chains.
Grizzly bear|3||Brown bear|A huge omnivore that also fishes for salmon.
Jaguar|3|||Has the strongest bite for its size of any big cat.
Leopard|3|||Hauls its prey up into trees to keep it from lions.
Komodo dragon|3|||The largest lizard, with a venomous bite.
Snow leopard|4|||Hunts wild sheep and goats on steep mountain slopes.
Alligator|4|||Top predator of the swamps of the southern US.
Cougar|4||Puma;Mountain lion|A big cat ranging from Canada to the Andes.
Harpy eagle|5|||Snatches monkeys and sloths from rainforest trees.
Human|4|C|Humans|Some scientists call humans a “super-predator.”
Leopard seal|5|||Hunts penguins and other seals in Antarctica.
Tiger shark|5|||Eats almost anything, earning the nickname “garbage can of the sea.”
Anaconda|5|||A huge snake that ambushes prey in South American rivers.
Hyena|5|||Spotted hyenas hunt most of their own food.
Dingo|6|||Australia’s largest land predator.
Eurasian lynx|6||Lynx|The top predator in many European forests, including Swiss ones.
Sperm whale|6|||Dives over 1 km deep to hunt squid.
Crowned eagle|7|||Powerful enough to catch small antelope in African forests.
Giant otter|7|||Groups of these otters can chase off caimans.
Fossa|8|||Madagascar’s top predator, a cat-like hunter of lemurs.
Lake Malawi cichlid|9|||Some big cichlids are the top predators of their lake.
Haast’s eagle|10|R|Haast's eagle|An extinct giant eagle of New Zealand that hunted moa ten times its weight.`},
  {cat:'Ecology',prompt:'Name an endangered animal.',a:`Tiger|1|||Fewer than 6,000 remain in the wild.
Giant panda|1||Panda|Moved from “endangered” to “vulnerable” in 2016 thanks to conservation.
Orangutan|1|||All three species are critically endangered by forest loss.
Rhino|1||Rhinoceros;Black rhino|Poached for their horns, which are made of keratin like our nails.
Elephant|2||African elephant;Asian elephant|Threatened by poaching for ivory and habitat loss.
Gorilla|2||Mountain gorilla|Mountain gorillas have slowly recovered thanks to protection.
Snow leopard|2|||Only a few thousand live in Central Asia’s mountains.
Sea turtle|2||Hawksbill turtle;Green turtle|Most sea turtle species are threatened.
Blue whale|3|||Hunted almost to extinction in the 20th century.
Polar bear|3|||Threatened as Arctic sea ice melts.
Red panda|3|||Lives in Himalayan forests that are being cut down.
Chimpanzee|3|||Our closest living relative is endangered.
Amur leopard|4|||One of the rarest big cats, living in Russia’s Far East.
Axolotl|4|||Almost extinct in the wild, in the canals of Mexico City.
Vaquita|4|||The world’s rarest marine mammal; only about ten may remain.
Pangolin|4|||Thought to be the most trafficked mammal in the world.
Kakapo|5|||A flightless parrot from New Zealand; every bird is named.
Bonobo|5|||Found only in the forests of the Democratic Republic of the Congo.
Sumatran rhino|5|||The smallest rhino, with fewer than 50 left.
Hawaiian monk seal|6||Monk seal|One of the most endangered seals.
Saola|6|||A forest ox so rare it’s been called the Asian unicorn.
Javan rhino|5|||Only about 50–80 survive, in one national park in Java.
Black-footed ferret|6|||Once thought extinct, now recovering in the US.
Northern white rhino|5|||Only two are left, both female.
Philippine eagle|6|||One of the largest eagles, with only a few hundred pairs.
Ethiopian wolf|7|||Africa’s rarest carnivore.
Hirola|8|||The world’s most endangered antelope.
Angelshark|8||Angel shark|A flat shark once common in Europe, now critically endangered.
Lord Howe Island stick insect|10|R|Tree lobster|A huge insect thought extinct for 80 years, then found on a single sea stack.`},
  {cat:'Ecology',prompt:'Name an animal that lives on a coral reef.',a:`Clownfish|1|||Lives safely among the stinging tentacles of sea anemones.
Shark|1||Reef shark|Reef sharks patrol coral reefs for fish.
Sea turtle|1||Turtle|Hawksbill turtles eat sponges on reefs.
Octopus|2|||Hides in reef crevices and changes colour in an instant.
Parrotfish|2|||Grinds up coral, turning it into white sand.
Starfish|2||Sea star|Can regrow lost arms.
Moray eel|2||Eel|Has a second set of jaws in its throat.
Jellyfish|3|||Drifts over reefs; some host algae like corals do.
Sea urchin|3|||Grazes algae off reefs with five teeth.
Seahorse|3|||The male carries the eggs in a pouch.
Stingray|3||Ray|Hides in the sand near reefs.
Lobster|3|||Spiny lobsters shelter in reef crevices by day.
Crab|3|||Many crabs live among the branches of coral.
Angelfish|3|||Colourful reef fish that often swim in pairs.
Pufferfish|3|||Inflates into a spiky ball when threatened.
Coral|4|C||Corals are animals — tiny polyps that build the reef.
Sea anemone|4||Anemone|A stinging animal that shelters clownfish.
Lionfish|4|||Venomous spines; it has invaded Caribbean reefs.
Manta ray|4|||Visits reef “cleaning stations” to have parasites removed.
Grouper|4|||Some groupers hunt together with moray eels.
Butterflyfish|4|||Has a fake eyespot near its tail to confuse predators.
Sea cucumber|5|||Cleans the sand by eating it.
Giant clam|5|||Can live over 100 years and weigh over 200 kg.
Cuttlefish|5|||A master of camouflage with a W-shaped pupil.
Mantis shrimp|5|||Punches with the speed of a bullet.
Cleaner wrasse|6||Wrasse|Eats parasites off bigger fish at cleaning stations.
Crown-of-thorns starfish|6|||Eats coral; outbreaks can damage whole reefs.
Sponge|5|||One of the simplest animals, filtering water for food.
Nudibranch|6||Sea slug|A brightly coloured sea slug.
Christmas tree worm|7|||Its spiral plumes look like little Christmas trees.
Pistol shrimp|7|||Snaps its claw so fast it makes a bubble that stuns prey.
Bobbit worm|8|||Hides in sand and ambushes fish with snapping jaws.
Wobbegong|8|||A carpet shark camouflaged on the reef floor.
Pearlfish|10|R||A slender fish that hides inside a sea cucumber’s bottom.`},
  {cat:'Ecology',prompt:'Name a carnivorous plant.',a:`Venus flytrap|1||Flytrap|Snaps shut when trigger hairs are touched twice in about 20 seconds.
Pitcher plant|1|||Traps insects in a slippery, fluid-filled pitcher.
Sundew|2||Drosera|Catches insects on sticky, glistening tentacles.
Bladderwort|4||Utricularia|Sucks prey into underwater bladders in a millisecond.
Butterwort|4||Pinguicula|Catches gnats on its greasy leaves.
Nepenthes|4||Tropical pitcher plant|Tropical pitchers; some are big enough to catch small rodents.
Sarracenia|5||Trumpet pitcher|North American trumpet pitchers.
Cobra lily|5||Darlingtonia|A pitcher plant shaped like a rearing cobra.
Waterwheel plant|6||Aldrovanda|An aquatic snap-trap, like an underwater flytrap.
Rainbow plant|7||Byblis|Sticky Australian leaves that shine like a rainbow.
Albany pitcher plant|7||Cephalotus|A small pitcher plant from southwest Australia.
Sun pitcher|7||Heliamphora|Grows on the flat-topped mountains of South America.
Corkscrew plant|8||Genlisea|Traps tiny soil organisms in twisted underground leaves.
Dewy pine|8||Drosophyllum|A sticky plant from Spain and Portugal.
Triphyophyllum|9|||A tropical liana that is carnivorous only part of its life.
Nepenthes rajah|7||Rajah pitcher|One of the largest pitcher plants, from Borneo.
Roridula|9|||Its sticky leaves trap insects that bugs then eat for it.
Pygmy sundew|7|||A tiny sundew only a centimetre or two across.
Brocchinia|9|||A bromeliad that traps insects in its water-filled leaves.
Philcoxia|10|R||A Brazilian plant that traps worms on sticky leaves buried under sand.`},
  {cat:'Ecology',prompt:'Name an animal that uses camouflage.',a:`Chameleon|1|||Changes colour, mostly for signalling and temperature.
Octopus|1|||Changes colour and skin texture in a fraction of a second.
Stick insect|1||Stick insects|Looks just like a twig.
Leaf insect|2|||Looks just like a leaf, even down to fake bite marks.
Zebra|2|||Stripes may confuse predators and biting flies.
Tiger|2|||Stripes break up its outline in tall grass.
Snowshoe hare|3||Arctic hare|Turns white in winter and brown in summer.
Arctic fox|2|||White in winter, brown or grey in summer.
Cuttlefish|3|||Can match the colours and patterns of the seabed.
Owl|3|||Many owls look like tree bark when roosting.
Flounder|3||Flatfish|A flatfish that changes colour to match the sea floor.
Peppered moth|3||Moth|Darker moths became common when soot blackened trees.
Stonefish|4|||Looks like a rock — and is the most venomous fish.
Leafy seadragon|4|||Covered in leaf-like flaps, it looks like drifting seaweed.
Polar bear|3|||White fur helps it blend into the snow.
Frog|3||Tree frog|Many frogs match leaves or bark.
Snake|3|||Many snakes blend into leaf litter or branches.
Leopard|3|||Its spots blend with dappled shade.
Gecko|4||Leaf-tailed gecko|Leaf-tailed geckos are almost invisible on bark.
Mantis|4||Orchid mantis|Orchid mantises look like flowers.
Ptarmigan|5|||Turns white in winter.
Frogmouth|5||Tawny frogmouth|Sits still and looks like a broken branch.
Nightjar|5|||Its mottled feathers match the ground where it nests.
Katydid|5|||Many look exactly like leaves.
Pygmy seahorse|6|||Matches the colour and bumps of its sea fan.
Potoo|6|||Freezes and looks like a dead branch stump.
Mimic octopus|6|||Impersonates other animals, like lionfish and sea snakes.
Decorator crab|6|||Sticks bits of seaweed and sponge onto its shell.
Leaf-mimic katydid|7|||Its wings even copy the veins of a leaf.
Crab spider|7|||Can change colour to match the flower it’s sitting on.
Glasswing butterfly|7|||Has see-through wings.
Satanic leaf-tailed gecko|8|||Looks exactly like a dead, curled leaf.
Lichen katydid|8|||Looks like the lichen it lives on.
Wobbegong|8|||A carpet shark with a fringe that looks like seaweed.
Bird-dropping spider|10|R|Bird dung crab spider|A spider disguised as a bird dropping — even its smell matches.`},
  {cat:'Ecology',prompt:'Name a nocturnal animal.',a:`Owl|1|||Hunts in the dark using superb hearing.
Bat|1|||Finds its way in the dark by echolocation.
Hedgehog|1|||Forages for beetles and worms at night.
Fox|2|||Most active at dusk and night, even in cities.
Badger|2|||Leaves its sett at dusk to dig for worms.
Raccoon|2|||Uses its sensitive hands to find food at night.
Moth|2|||Most moths fly at night.
Cat|3|||Its eyes have a mirror layer that helps it see in dim light.
Mouse|3|||Most mice are active at night.
Possum|3||Opossum|Opossums and possums forage at night.
Firefly|3|||Flashes light at night to find mates.
Hamster|3|||Most active at night — and noisy with it.
Aye-aye|4|||Taps on wood and listens for grubs.
Slow loris|4||Loris|One of the few venomous mammals.
Kiwi|4|||Finds worms by smell, with nostrils at the tip of its beak.
Tarsier|4|||Each eye is as big as its brain.
Wombat|4|||Grazes at night and makes cube-shaped poo.
Sugar glider|4|||Glides between trees at night.
Leopard|4|||Usually hunts at night.
Bushbaby|5||Galago|Its huge eyes and ears help it hunt insects at night.
Kinkajou|5|||A night-time fruit eater with a gripping tail.
Armadillo|5|||Many armadillos dig for insects at night.
Porcupine|5|||Mostly feeds at night.
Scorpion|5|||Hunts at night and glows under UV light.
Aardvark|5|||Digs up termites at night.
Tasmanian devil|5|||Hunts and scavenges at night with an eerie screech.
Gecko|5|||Many geckos hunt insects at night.
Night monkey|6||Owl monkey|The only truly nocturnal monkeys.
Kakapo|6|||A night-active, flightless parrot.
Bilby|6|||Digs for food at night in the Australian desert.
Potoo|6|||Hunts insects at night.
Fennec fox|5|||Hunts at night to avoid the desert heat.
Oilbird|9|||Uses echolocation clicks to fly in dark caves.
Pangolin|6|||Mostly searches for ants and termites at night.
Aardwolf|10|R||A termite-eating hyena that licks up 200,000 termites a night.`},
  {cat:'Ecology',prompt:'Name a greenhouse gas or an air pollutant.',a:`Carbon dioxide|1||CO2|The main greenhouse gas from burning fossil fuels.
Methane|1|||A powerful greenhouse gas from cows, rice fields and leaks.
Water vapour|2||Water vapor|The most abundant greenhouse gas.
Nitrous oxide|2|||A greenhouse gas mostly from fertilisers.
Ozone|2|||Protects us up high, but is a pollutant at ground level.
Carbon monoxide|2||CO|A poisonous gas from incomplete burning.
Sulfur dioxide|2||Sulphur dioxide;SO2|From burning coal; it causes acid rain.
CFCs|3||Chlorofluorocarbons;CFC|Once used in fridges and aerosols; they damaged the ozone layer.
Smoke|3|||Tiny particles from burning that harm the lungs.
Smog|3|||A haze of smoke and pollution, common in big cities.
Nitrogen dioxide|3||NO2|A brown gas from traffic exhaust.
Particulates|4||PM2.5;Particulate matter;Soot|Tiny particles that can get deep into the lungs.
Ammonia|4|||Mostly from farms; it helps form fine particle pollution.
Lead|4|||Once added to petrol; now banned in most countries.
Radon|5|||A radioactive gas that can build up in homes.
Benzene|5|||A pollutant from petrol and smoke that can cause cancer.
HFCs|5||Hydrofluorocarbons|Replaced CFCs in fridges but are strong greenhouse gases.
Sulfur hexafluoride|6||SF6|The most potent greenhouse gas known.
Formaldehyde|6|||Given off by some furniture and glues indoors.
VOCs|6||Volatile organic compounds|Chemicals from paints and solvents that help form smog.
Mercury|6|||Released by burning coal; it builds up in fish.
Black carbon|6|||Soot that warms the air and darkens snow.
Asbestos|6|||Its fibres can cause lung disease if breathed in.
Nitrogen trifluoride|8||NF3|A potent greenhouse gas used to make electronics.
Perfluorocarbons|7||PFCs|Greenhouse gases that can last thousands of years.
Sulfuryl fluoride|9|||A pesticide gas that is also a greenhouse gas.
Dimethyl sulfide|10|R|DMS|A gas made by sea plankton that seeds clouds and gives the seaside its smell.`},
  {cat:'Ecology',prompt:'Name an animal that lives in a desert.',a:`Camel|1|||Its hump stores fat, not water.
Scorpion|1|||Can survive a year without food.
Rattlesnake|1||Snake|Warns predators with its rattling tail.
Lizard|2|||Many desert lizards bask in the morning to warm up.
Fennec fox|2|||Its huge ears help it lose heat.
Meerkat|2|||Lives in groups, with one on lookout duty.
Roadrunner|2|||Can run at about 30 km/h.
Coyote|2|||Adapts to almost any habitat, including deserts.
Vulture|3|||Soars over deserts looking for carcasses.
Gila monster|3|||One of the few venomous lizards.
Tarantula|3|||Hides in burrows during the hot day.
Jerboa|3|||A hopping rodent that never needs to drink.
Dingo|4|||Lives across Australia’s deserts.
Kangaroo rat|4|||Gets all the water it needs from seeds.
Thorny devil|4|||Drinks water through grooves in its skin.
Addax|5|||A desert antelope that can go without drinking for long periods.
Oryx|4|||Can let its body heat up to save water.
Sidewinder|4|||Moves sideways across hot sand.
Desert tortoise|4|||Spends most of its life in burrows.
Dung beetle|5|||Rolls dung balls across the sand.
Sandgrouse|5|||Soaks up water in its belly feathers to carry to its chicks.
Horned lizard|5||Horned toad|Can squirt blood from its eyes to scare predators.
Bilby|5|||Digs burrows to escape the desert heat.
Darkling beetle|6||Namib beetle|Collects fog water on its back in the Namib Desert.
Elf owl|6|||One of the world’s smallest owls, nesting in old woodpecker holes in cacti.
Spadefoot toad|6|||Stays buried until rain comes.
Javelina|5||Peccary|A pig-like animal that eats prickly pear cactus.
Sand cat|5|||Furry feet protect it from hot sand.
Desert locust|5||Locust|Forms huge swarms after rains.
Golden mole|7|||Swims through sand in the Namib Desert.
Jackrabbit|5|||Its huge ears help it stay cool.
Saharan silver ant|8|||Forages in heat of over 50 °C.
Water-holding frog|10|R||An Australian frog that survives drought for years sealed underground.`},
  {cat:'Ecology',prompt:'Name an extinct animal.',a:`Dinosaur|1||T. rex;Tyrannosaurus|Non-bird dinosaurs died out 66 million years ago.
Dodo|1|||Lived only on Mauritius; gone by about 1690.
Mammoth|1||Woolly mammoth|Some survived on Wrangel Island until about 4,000 years ago.
Sabre-toothed cat|2||Sabre-toothed tiger;Saber-toothed tiger;Smilodon|Its canine teeth could be 28 cm long.
Passenger pigeon|3|||Once billions; the last one, Martha, died in 1914.
Thylacine|3||Tasmanian tiger|The last known one died in a zoo in 1936.
Great auk|4|||A flightless seabird hunted to extinction in 1844.
Moa|4|||Giant flightless birds of New Zealand, wiped out by about 1450.
Megalodon|3|||A giant shark that died out about 3.6 million years ago.
Steller’s sea cow|5||Steller's sea cow|A huge sea cow hunted to extinction within 27 years of discovery.
Quagga|5|||A half-striped zebra that died out in 1883.
Aurochs|5|||The wild ancestor of cattle; the last died in Poland in 1627.
Woolly rhino|4||Woolly rhinoceros|Roamed Ice Age Europe and Asia.
Irish elk|5||Giant deer|A giant deer with antlers up to 3.6 m across.
Giant sloth|4||Megatherium;Ground sloth|Ground sloths as big as elephants.
Golden toad|6|||Last seen in Costa Rica in 1989.
Baiji|6||Yangtze river dolphin|A Yangtze River dolphin declared probably extinct in 2006.
Western black rhino|6|||Declared extinct in 2011.
Pyrenean ibex|6|||Briefly brought back by cloning in 2003, but the calf died.
Elephant bird|6|||A giant flightless bird of Madagascar that laid huge eggs.
Carolina parakeet|6|||The USA’s only native parrot, extinct by 1918.
Haast’s eagle|6||Haast's eagle|The largest eagle ever, which hunted moa.
Glyptodon|6|||An armadillo relative the size of a small car.
Heath hen|7|||The last one died in 1932.
Bramble Cay melomys|7|||Possibly the first mammal lost to climate change.
Caribbean monk seal|7|||Declared extinct in 2008.
Huia|7|||A New Zealand bird where males and females had different beaks.
Spix’s macaw|6||Spix's macaw|Extinct in the wild for years, now being reintroduced in Brazil.
Japanese sea lion|7|||Last seen in the 1970s.
Atlas bear|8|||Africa’s only native bear, gone by the 1870s.
Schomburgk’s deer|9||Schomburgk's deer|A Thai deer that died out in 1938.
Falkland Islands wolf|10|R|Warrah|The only native land mammal of the Falklands, wiped out by 1876.`},
  {cat:'Ecology',prompt:'Name a natural cycle or process in ecology.',a:`Water cycle|1|||Water evaporates, condenses into clouds and falls as rain.
Carbon cycle|1|||Carbon moves between air, oceans, rocks and living things.
Food chain|1||Food web|Shows who eats whom in an ecosystem.
Photosynthesis|1|||Plants turn sunlight, water and CO₂ into sugar and oxygen.
Nitrogen cycle|2|||Bacteria move nitrogen between the air, soil and living things.
Decomposition|2|||Fungi and bacteria break down dead things.
Respiration|3|||Living things release energy from food, giving off CO₂.
Pollination|2|||Moving pollen between flowers so plants can make seeds.
Life cycle|2|||The stages of an organism’s life, from birth to reproduction.
Seed dispersal|3|||Seeds spread by wind, water and animals.
Evaporation|3|||Water turning into vapour — a key step of the water cycle.
Migration|3|||Animals moving between places with the seasons.
Succession|4||Ecological succession|How a bare area slowly becomes a forest over time.
Oxygen cycle|3|||Oxygen moves between air, water and living things.
Rock cycle|4|C||Rocks slowly change from one type to another.
Phosphorus cycle|4|||A slow cycle through rocks, soil and living things.
Predation|4|||One animal hunting and eating another.
Competition|4|||Living things struggling for the same resources.
Symbiosis|4|||Two species living closely together.
Nitrogen fixation|5|||Bacteria turn nitrogen gas into forms plants can use.
Eutrophication|5|||Too many nutrients cause algae to bloom and use up oxygen.
Transpiration|5|||Plants losing water vapour through their leaves.
Sulfur cycle|5||Sulphur cycle|Sulfur moves through rocks, oceans, air and life.
Biomagnification|6|||Toxins build up as they move up the food chain.
Trophic cascade|6|||Changes at the top of a food chain ripple down.
Nutrient cycling|6|||Nutrients move between living things and the environment.
Upwelling|7|||Cold, nutrient-rich water rises from the deep ocean.
Bioturbation|7|||Animals stirring up soil or sediment as they burrow.
Mycorrhizal network|8||Wood wide web|Fungi linking plant roots underground.
Hydraulic lift|9|||Deep roots pull up water and release it near the surface at night.
Whale pump|10|R||Whales bring nutrients up from the deep in their poo, feeding plankton at the surface.`},
  {cat:'Ecology',prompt:'Name an animal that lives in the Arctic or Antarctic.',a:`Polar bear|1|||Lives on Arctic sea ice, hunting seals.
Penguin|1||Emperor penguin|Almost all penguins live in the southern hemisphere.
Seal|1||Harp seal|Many seal species live around both poles.
Arctic fox|1|||Its fur keeps it warm down to about −50 °C.
Walrus|2|||Uses its tusks to haul itself out onto the ice.
Narwhal|2|||Its “tusk” is a long tooth.
Snowy owl|2|||Hunts lemmings across the Arctic tundra.
Reindeer|2||Caribou|Called caribou in North America.
Beluga|3||Beluga whale|A white whale nicknamed the “sea canary” for its calls.
Arctic hare|3|||Stays white all year in the far north.
Orca|3||Killer whale|Hunts in both Arctic and Antarctic waters.
Musk ox|3|||Has a thick woolly undercoat called qiviut.
Krill|3|||Tiny crustaceans that feed Antarctica’s whales and penguins.
Leopard seal|3|||Hunts penguins in Antarctica.
Arctic tern|3|||Sees two summers a year by flying pole to pole.
Wolverine|4|||A tough relative of weasels in the far north.
Lemming|4|||Its numbers boom and crash every few years.
Puffin|4|||Nests on Arctic and North Atlantic cliffs.
Adélie penguin|4||Adelie penguin|Builds nests from stones on Antarctic coasts.
Elephant seal|4|||Southern elephant seals breed on sub-Antarctic islands.
Bowhead whale|4|||Can live over 200 years.
Arctic wolf|4|||A white wolf of the high Arctic.
Albatross|4||Wandering albatross|Soars over the Southern Ocean.
Ptarmigan|5|||Feathered feet act like snowshoes.
Greenland shark|5|||May live for 400 years.
Snow petrel|6|||A pure white bird that nests in Antarctica.
Weddell seal|5|||Lives farther south than any other mammal.
Ice fish|6||Icefish|Has clear blood with no red blood cells.
Antarctic midge|8||Belgica antarctica|A wingless fly that is Antarctica’s largest land animal.
Springtail|8|||Tiny springtails survive in Antarctica’s soil.
Ross seal|7|||The least-studied seal, living in thick Antarctic pack ice.
Arctic woolly bear moth|10|R|Woolly bear caterpillar|A caterpillar that freezes solid each winter and can take 7 years to become a moth.`},
  {cat:'Ecology',prompt:'Name a kind of tree.',a:`Oak|1|||A single big oak can support hundreds of species of insects.
Pine|1|||Evergreen conifers with needles in bundles.
Maple|1|||Its sap is boiled down to make maple syrup.
Birch|2|||Its white bark reflects sunlight.
Palm|2||Palm tree|Technically more closely related to grasses than to most trees.
Apple|2||Apple tree|Every apple variety is grown by grafting.
Willow|2|||Its bark contains salicin, the origin of aspirin.
Redwood|2||Sequoia|Coast redwoods are the tallest trees, over 115 m.
Fir|2||Douglas fir|Popular as Christmas trees.
Spruce|3|||Its wood is used for violins and guitars.
Beech|3|||Its smooth grey bark is often carved.
Ash|3|||Its wood is strong and springy, used for tool handles.
Elm|3|||Dutch elm disease killed millions of elms.
Cedar|3|||Its wood smells pleasant and repels moths.
Cherry|3|||Famous for its spring blossom.
Baobab|3|||Stores water in its huge trunk.
Eucalyptus|3|||Koalas eat its leaves.
Chestnut|4||Horse chestnut|Sweet chestnuts are roasted in winter.
Sycamore|4|||Its winged seeds spin like helicopters.
Yew|4|||Some yews may be over 2,000 years old.
Larch|4|||A conifer that drops its needles in autumn.
Holly|4|||Its spiky leaves stay green in winter.
Mahogany|4|||Prized for its rich reddish wood.
Teak|5|||Its oily wood resists water, so it’s used on boats.
Monkey puzzle|5|||A spiky tree from Chile that dates back to the dinosaurs.
Ginkgo|5|||A “living fossil” unchanged for millions of years.
Banyan|5|||Grows roots down from its branches that become new trunks.
Hornbeam|6|||Has one of the hardest woods in Europe.
Rowan|6||Mountain ash|Its red berries feed birds in autumn.
Jacaranda|6|||Covers streets in purple flowers.
Bristlecone pine|6|||Some are nearly 5,000 years old.
Dragon’s blood tree|7||Dragon's blood tree|Its red sap was used as a dye; it grows on Socotra.
Wollemi pine|8|||Known only from fossils until 1994.
Rainbow eucalyptus|7|||Its bark peels in streaks of green, orange and purple.
Kapok|7|||Its seed fluff was used to stuff life jackets.
Sandbox tree|8|||Its seed pods explode, flinging seeds far away.
Upas tree|10|R|Antiaris|A tree with deadly sap once used for poison arrows.`},
];

/* ================= THEMED PACKS =================
   Same answer-line format as the daily seed. `bankCat` pulls that subject's daily-bank questions into the pack too. */
const THEME_PACKS = [
 {id:'body', name:'The Human Body', twist:'fossil', bankCat:'Human Biology',
  blurb:'30 questions on anatomy and physiology. Every 100m of rarity chips away one tile of rock — score enough to excavate the whole hidden skeleton.',
  questions:[
  {prompt:'Name a part of the brain.',a:`Cerebrum|1|||
Cerebellum|2|||
Frontal lobe|2|||
Brainstem|3||Brain stem|
Temporal lobe|3|||
Hippocampus|3|||
Amygdala|3|||
Occipital lobe|4|||
Parietal lobe|4|||
Hypothalamus|4|||
Thalamus|5|||
Corpus callosum|5|||
Medulla oblongata|5||Medulla|
Pons|6|||
Pineal gland|6||Pineal|
Basal ganglia|7|||
Broca’s area|8|C|Broca's area;Brocas area|
Claustrum|10|R||A thin sheet of neurons deep in the brain, wired to almost every region of the cortex — its job is still debated.
Cerebral cortex|2||Cortex|
Spinal cord|3|||
Ventricles|6||Ventricle|
Insula|7||Insular cortex|
Cingulate cortex|7||Cingulate gyrus|
Wernicke’s area|7||Wernicke's area;Wernickes area|
Motor cortex|5||Primary motor cortex|
Visual cortex|5|||
Prefrontal cortex|4|||
Midbrain|5|||
Substantia nigra|8|||
Fornix|8|||
Choroid plexus|8|||
Meninges|6|||
Gyrus|6||Gyri|
Sulcus|6||Sulci|
Nucleus accumbens|8|||
Olfactory bulb|7|||
Mammillary bodies|9||Mammillary body|
Superior colliculus|9|||
Locus coeruleus|9|||`},
  {prompt:'Name a type of tooth or a part of a tooth.',a:`Molar|1||Molars|
Incisor|1||Incisors|
Canine|2||Canines;Eye tooth;Cuspid|
Wisdom tooth|2||Wisdom teeth|
Enamel|2|C||
Premolar|3||Premolars;Bicuspid|
Root|4||Roots|
Crown|4|||
Dentin|5||Dentine|
Pulp|5||Dental pulp|
Root canal|7|||
Cementum|8|||
Periodontal ligament|9|||
Odontoblast|10|R|Odontoblasts|Cells lining the pulp that keep making new dentin throughout your life.
Baby tooth|2||Milk tooth;Baby teeth;Milk teeth;Deciduous tooth|
Gum|3||Gums;Gingiva|
Cusp|5||Cusps|
Neck|7||Cervical line|
Apex|7||Root apex|
Fang|4|||
First molar|5|||
Second molar|5|||
Lateral incisor|6|||
Central incisor|6|||
Third molar|5|||
Fissure|7|||
Pulp chamber|7|||
Plaque|4|C||
Tartar|5||Calculus|
Alveolar bone|8||Tooth socket;Socket|
Gingival sulcus|9|||`},
  {prompt:'Name a part of the ear.',a:`Eardrum|1||Tympanic membrane;Ear drum|
Cochlea|2|||
Ear canal|2||Auditory canal|
Earlobe|2||Ear lobe;Lobe|
Malleus|3||Hammer|
Incus|4||Anvil|
Stapes|4||Stirrup|
Semicircular canals|4||Semicircular canal|
Eustachian tube|5|||
Pinna|5||Auricle;Outer ear|
Auditory nerve|5||Cochlear nerve;Vestibulocochlear nerve|
Hair cells|6||Hair cell|
Vestibule|7|||
Oval window|8|||
Organ of Corti|9|||
Otoliths|10|R|Otolith;Otoconia;Ear crystals|Tiny calcium carbonate crystals in your inner ear that sense gravity and acceleration.
Middle ear|3|||
Inner ear|3|||
Earwax|3||Cerumen;Ear wax|
Ossicles|4||Ossicle;Ear bones|
Helix|6|||
Tragus|6|||
Round window|8|||
Basilar membrane|8|||
Tectorial membrane|9|||
Utricle|8|||
Saccule|8|||
Scala tympani|9|||
Cochlear nucleus|9|||
Antihelix|8|||
Concha|7|||`},
  {prompt:'Name something found in your blood.',a:`Red blood cells|1||Red blood cell;RBC;Erythrocytes|
White blood cells|1||White blood cell;WBC;Leukocytes|
Plasma|2|||
Platelets|2||Platelet|
Oxygen|2|||
Haemoglobin|3||Hemoglobin|
Glucose|3||Sugar|
Water|3|||
Antibodies|4||Antibody|
Carbon dioxide|4||CO2|
Hormones|5||Hormone|
Cholesterol|5|||
Electrolytes|6||Salt;Sodium;Potassium|
Albumin|7|||
Urea|7|||
Bilirubin|9|C||
Fibrinogen|10|R||A dissolved protein that turns into sticky fibrin threads to form a clot.
Iron|3|||
Calcium|5|||
Amino acids|6||Amino acid|
Fats|6||Lipids;Triglycerides|
Insulin|5|||
Adrenaline|6||Epinephrine|
Cortisol|6|||
Vitamins|5||Vitamin|
Lactic acid|6||Lactate|
Globulins|8||Globulin|
Clotting factors|7||Clotting factor|
Monocytes|7||Monocyte|
Lymphocytes|6||Lymphocyte|
Neutrophils|6||Neutrophil|
Nitrogen|7|||
Ketones|8||Ketone|
Creatinine|8|||
Transferrin|9|||`},
  {prompt:'Name a part of the digestive system.',a:`Stomach|1|||
Small intestine|1||Small bowel|
Mouth|1|||
Large intestine|2||Colon;Large bowel|
Oesophagus|2||Esophagus;Food pipe;Gullet|
Liver|2|||
Pancreas|3|||
Gallbladder|3||Gall bladder|
Rectum|4|||
Appendix|4|||
Salivary glands|4||Salivary gland|
Duodenum|5|||
Epiglottis|6|||
Villi|7||Villus|
Ileum|7|||
Pyloric sphincter|8||Pylorus|
Sphincter of Oddi|10|R||A muscular valve that controls the flow of bile and pancreatic juice into the small intestine.
Teeth|2||Tooth|
Tongue|2|||
Anus|4|||
Throat|3|||
Jejunum|7|||
Caecum|7||Cecum|
Sigmoid colon|8|||
Transverse colon|8|||
Ascending colon|8|||
Descending colon|8|||
Bile duct|6||Common bile duct|
Gastric glands|8|||
Lower oesophageal sphincter|8||Lower esophageal sphincter;Cardiac sphincter|
Microvilli|8|||
Haustra|9|||
Peyer’s patches|9||Peyer's patches|`},
  {prompt:'Name a part of the heart.',a:`Ventricle|1||Ventricles|
Atrium|1||Atria|
Aorta|2|||
Left ventricle|2|||
Right ventricle|2|||
Valve|2||Heart valve;Valves|
Left atrium|3|||
Right atrium|3|||
Mitral valve|4||Bicuspid valve|
Septum|4|||
Tricuspid valve|5|||
Coronary artery|5||Coronary arteries|
Sinoatrial node|6||SA node;Pacemaker|
Pericardium|6|||
Myocardium|6||Heart muscle|
Atrioventricular node|8||AV node|
Purkinje fibres|8||Purkinje fibers|
Chordae tendineae|10|R|Heart strings|The “heart strings”: cord-like tendons that stop the valves flipping inside out.
Pulmonary valve|5|||
Aortic valve|5|||
Endocardium|7|||
Epicardium|7|||
Bundle of His|8||His bundle|
Papillary muscles|8||Papillary muscle|
Interventricular septum|7|||
Superior vena cava|4|||
Inferior vena cava|4|||
Pulmonary artery|4|||
Pulmonary vein|4|||
Apex|6||Apex of the heart|
Auricle|8||Atrial appendage|
Foramen ovale|9|C||
Coronary sinus|9|||`},
  {prompt:'Name a part of the respiratory system.',a:`Lungs|1||Lung|
Nose|2|||
Trachea|2||Windpipe|
Bronchi|3||Bronchus|
Alveoli|3||Alveolus;Air sacs|
Diaphragm|3|||
Mouth|3|||
Bronchioles|4||Bronchiole|
Larynx|4||Voice box|
Pharynx|5||Throat|
Nasal cavity|5|||
Epiglottis|6|||
Sinuses|6||Sinus|
Pleura|7|||
Cilia|7|||
Surfactant|9|C||
Carina|10|R||The ridge where your windpipe splits in two — one of the most cough-sensitive spots in the body.
Nostrils|2||Nostril;Nares|
Vocal cords|5||Vocal folds|
Lobes|6||Lung lobe;Lobe|
Intercostal muscles|6||Intercostals|
Ribs|4||Rib cage|
Adenoids|7|||
Tonsils|6|||
Turbinates|8||Nasal conchae;Conchae|
Capillaries|6|||
Hilum|9|||
Glottis|8|||
Nasopharynx|8|||
Respiratory bronchioles|9|||
Mucus|5|||`},
  {prompt:'Name a gland in the human body.',a:`Thyroid|1||Thyroid gland|
Pituitary|2||Pituitary gland|
Adrenal|2||Adrenal gland;Adrenals|
Sweat gland|2||Sweat glands|
Salivary gland|3||Salivary glands|
Pancreas|3|||
Pineal|4||Pineal gland|
Tear gland|4||Lacrimal gland;Tear glands|
Thymus|5|||
Hypothalamus|5|||
Parathyroid|5||Parathyroid gland|
Mammary gland|5||Mammary glands|
Prostate|6||Prostate gland|
Sebaceous gland|6||Oil gland;Sebaceous glands|
Lymph node|7|C|Lymph nodes|
Ceruminous gland|10|R|Ceruminous glands|Modified sweat glands in your ear canal that help make earwax.
Ovary|5||Ovaries|
Testis|5||Testes;Testicle|
Liver|6|C||
Bulbourethral gland|9||Cowper's gland|
Meibomian gland|8|||
Apocrine gland|7||Apocrine sweat gland|
Eccrine gland|7||Eccrine sweat gland|
Parotid gland|6||Parotid|
Submandibular gland|7|||
Sublingual gland|7|||
Bartholin’s gland|9||Bartholin's gland|
Brunner’s glands|9||Brunner's glands|
Gastric glands|8|||
Islets of Langerhans|7||Islets|`},
  {prompt:'Name a joint in the human body.',a:`Knee|1|||
Elbow|1|||
Shoulder|1|||
Hip|1|||
Ankle|2|||
Wrist|2|||
Knuckle|3||Knuckles|
Neck|4|||
Jaw|4||Temporomandibular joint;TMJ|
Hinge joint|4|||
Ball-and-socket joint|4||Ball and socket;Ball and socket joint|
Pivot joint|6|||
Saddle joint|7|||
Gliding joint|7||Plane joint|
Sacroiliac joint|7||Sacroiliac|
Sutures|8|C|Suture;Skull sutures|
Pubic symphysis|9|||
Atlanto-occipital joint|10|R|Atlanto occipital joint|Where your skull rests on your top vertebra — it lets you nod “yes.”
Finger joint|3||Finger joints|
Toe joint|4||Toe joints|
Spine|5||Spinal joints;Vertebral joints|
Synovial joint|5|||
Cartilaginous joint|7|||
Fibrous joint|7|||
Condyloid joint|8||Ellipsoid joint|
Acromioclavicular joint|8||AC joint|
Sternoclavicular joint|8|||
Glenohumeral joint|7|||
Facet joint|7||Facet joints|
Radiocarpal joint|8|||
Subtalar joint|9|||
Interphalangeal joint|7||Interphalangeal|
Metacarpophalangeal joint|8|||`},
  {prompt:'Name a reflex or automatic response of the body.',a:`Blinking|1||Blink;Blink reflex|
Sneezing|1||Sneeze|
Coughing|1||Cough|
Knee-jerk reflex|2||Knee jerk;Patellar reflex|
Hiccups|3||Hiccup|
Yawning|3||Yawn|
Gag reflex|3||Gagging|
Shivering|3||Shiver|
Sweating|3||Sweat|
Pupil reflex|4||Pupillary reflex;Pupillary light reflex|
Startle reflex|4||Startle|
Withdrawal reflex|4||Pulling away from heat|
Goosebumps|5||Goose bumps;Goose pimples|
Grasp reflex|6||Palmar grasp|
Moro reflex|8|||
Babinski reflex|8||Babinski|
Photic sneeze reflex|9|C|Photic sneeze;Sun sneezing|
Diving reflex|10|R|Mammalian diving reflex;Dive reflex|Cold water on your face slows your heart to save oxygen — a reflex shared with seals.
Heartbeat|2||Heart beating|
Breathing|2|||
Crying|4||Tears|
Salivating|4||Salivation;Drooling|
Flinching|4||Flinch|
Blushing|5||Blush|
Fight or flight|4||Fight-or-flight;Fight or flight response|
Vomiting|4||Throwing up|
Rooting reflex|6|||
Sucking reflex|6|||
Corneal reflex|7|||
Accommodation reflex|8|||
Cremasteric reflex|9|||
Vestibulo-ocular reflex|8|||
Stretch reflex|6|||
Baroreflex|9|||`},
  {prompt:'Name a human sense.',a:`Sight|1||Vision;Seeing|
Hearing|1|||
Touch|1|||
Taste|1|||
Smell|1||Olfaction|
Balance|3||Equilibrioception|
Pain|4||Nociception|
Temperature|4||Thermoception;Heat|
Proprioception|6||Body position|
Hunger|6|||
Thirst|6|||
Itch|7|||
Vibration|7|||
Interoception|10|R||Sensing your body’s insides — your heartbeat, your breathing, a full bladder.
Sense of time|8||Chronoception;Time|
Nausea|8|||
Pressure|5|||
Tickle|7|||
Fatigue|8|||
Breathlessness|8||Air hunger|
Need to urinate|7||Full bladder|
Acceleration|7|||
Joint position|7|||`},
  {prompt:'Name a part of the skin or something in it.',a:`Pores|1||Pore|
Hair|1|||
Sweat gland|2||Sweat glands|
Epidermis|2|||
Dermis|3|||
Hair follicle|3||Follicle;Hair follicles|
Melanin|3|||
Nerve endings|4||Nerves|
Blood vessels|4||Capillaries|
Subcutaneous fat|4||Hypodermis;Fat|
Keratin|4|||
Collagen|4|||
Sebaceous gland|5||Oil gland|
Fingerprints|5||Fingerprint|
Melanocyte|6||Melanocytes|
Langerhans cell|8||Langerhans cells|
Meissner’s corpuscle|9||Meissner's corpuscle;Meissner corpuscle|
Arrector pili|10|R|Arrector pili muscle|Tiny muscles that pull your hairs upright — they give you goosebumps.
Freckles|3||Freckle|
Moles|4||Mole|
Wrinkles|4||Wrinkle|
Scar tissue|5||Scar|
Stratum corneum|7|||
Basal layer|7||Stratum basale|
Pacinian corpuscle|8|||
Merkel cell|8|||
Keratinocyte|7||Keratinocytes|
Fibroblast|7||Fibroblasts|
Sebum|5|||
Elastin|6|||
Dermal papillae|9|||
Ruffini ending|9||Ruffini corpuscle|`},
  {prompt:'Name a bodily fluid.',a:`Blood|1|||
Saliva|1||Spit|
Sweat|1|||
Tears|1||Tear|
Urine|2||Pee|
Mucus|2||Snot|
Stomach acid|3||Gastric juice;Gastric acid|
Bile|4|||
Plasma|4|||
Earwax|4|C|Cerumen;Ear wax|
Lymph|5|||
Breast milk|5||Milk|
Cerebrospinal fluid|6||CSF|
Amniotic fluid|6|||
Synovial fluid|7|||
Aqueous humour|7||Aqueous humor|
Pleural fluid|9|||
Chyle|10|R||A milky mix of lymph and fat absorbed from your gut.
Semen|5|||
Pus|4|||
Vomit|4|||
Interstitial fluid|7||Tissue fluid|
Pancreatic juice|6|||
Pericardial fluid|8|||
Peritoneal fluid|8|||
Colostrum|7|||
Sebum|6|||
Endolymph|9|||
Perilymph|9|||
Intracellular fluid|8|||`},
  {prompt:'Name a nerve in the human body.',a:`Optic nerve|1|||
Sciatic nerve|1|||
Ulnar nerve|2||Funny bone|
Vagus nerve|2|||
Olfactory nerve|3|||
Facial nerve|4|||
Median nerve|4|||
Trigeminal nerve|4|||
Radial nerve|5|||
Femoral nerve|5|||
Vestibulocochlear nerve|5||Auditory nerve;Cochlear nerve|
Phrenic nerve|6|||
Tibial nerve|6|||
Hypoglossal nerve|7|||
Pudendal nerve|8|||
Accessory nerve|8||Spinal accessory nerve|
Trochlear nerve|10|R||The thinnest cranial nerve, with the longest path inside the skull — it moves a single eye muscle.
Cranial nerve|4||Cranial nerves|
Spinal nerve|4||Spinal nerves|
Oculomotor nerve|7|||
Abducens nerve|8|||
Glossopharyngeal nerve|8|||
Peroneal nerve|7||Fibular nerve;Common peroneal nerve|
Axillary nerve|7|||
Musculocutaneous nerve|8|||
Intercostal nerves|7||Intercostal nerve|
Obturator nerve|8|||
Saphenous nerve|8|||
Sural nerve|9|||
Greater occipital nerve|9|||
Recurrent laryngeal nerve|9|||`},
  {prompt:'Name a blood vessel or a type of blood vessel.',a:`Artery|1||Arteries|
Vein|1||Veins|
Capillary|2||Capillaries|
Aorta|2|||
Vena cava|3||Superior vena cava;Inferior vena cava|
Carotid artery|3||Carotid|
Jugular vein|3||Jugular|
Pulmonary artery|4|||
Pulmonary vein|4|||
Coronary artery|4|||
Femoral artery|4|||
Arteriole|5||Arterioles|
Venule|5||Venules|
Radial artery|6|||
Renal artery|6|||
Hepatic portal vein|7||Portal vein|
Circle of Willis|9|C||
Great saphenous vein|10|R|Saphenous vein|The longest vein in the body, from foot to groin — surgeons often use it for heart bypass grafts.
Subclavian artery|6|||
Brachial artery|5|||
Iliac artery|6||Common iliac artery|
Basilic vein|8|||
Cephalic vein|8|||
Median cubital vein|7|||
Popliteal artery|7|||
Mesenteric artery|7|||
Splenic artery|8|||
Hepatic artery|7|||
Renal vein|6|||
Azygos vein|9|||
Vertebral artery|7|||
Brachiocephalic artery|8||Brachiocephalic trunk|
Coronary sinus|9|||
Varicose vein|5|C|Varicose veins|`},
  {prompt:'Name a part of the hand.',a:`Thumb|1|||
Finger|1||Fingers|
Palm|1|||
Knuckle|1||Knuckles|
Fingernail|2||Nail;Nails|
Wrist|2|||
Index finger|2||Pointer finger|
Pinky|2||Little finger;Pinkie|
Ring finger|3|||
Middle finger|3|||
Phalanges|4||Phalanx|
Cuticle|4|||
Metacarpals|5||Metacarpal|
Carpals|5||Carpal|
Lunula|7|C||
Thenar eminence|8|||
Scaphoid|8|||
Hamate|10|R||A wrist bone with a hook — often broken by golf and baseball swings.
Fingertip|2||Fingertips|
Nail bed|4|||
Webbing|5|||
Back of the hand|3||Dorsum|
Fingerprint|3||Fingerprints|
Lifeline|6||Palm lines;Palmar creases|
Distal phalanx|7|||
Middle phalanx|7|||
Proximal phalanx|7|||
Trapezium|8|||
Trapezoid|8|||
Capitate|8|||
Triquetrum|8|||
Lunate|8|||
Pisiform|9|||
Flexor tendons|7||Flexor tendon|
Carpal tunnel|6|||
Hypothenar eminence|9|||`},
  {prompt:'Name a neurotransmitter.',a:`Dopamine|1|||
Serotonin|1|||
Endorphins|2||Endorphin|
Adrenaline|3||Epinephrine|
Acetylcholine|3|||
Noradrenaline|4||Norepinephrine|
GABA|4||Gamma-aminobutyric acid|
Glutamate|4|||
Oxytocin|5|||
Histamine|6|||
Glycine|7|||
Substance P|8|||
Anandamide|9|C||
Nitric oxide|10|R|NO|A gas that works as a messenger — nerves release it to relax blood vessels.
Melatonin|6|||
Aspartate|8|||
Vasopressin|8|||
Enkephalin|8||Enkephalins|
Neuropeptide Y|8|||
ATP|8||Adenosine triphosphate|
Adenosine|7|||
Orexin|8|||
Tryptamine|9|||
Carbon monoxide|9|||
Hydrogen sulfide|9|||
Somatostatin|9|||`},
  {prompt:'Name a type of tissue in the human body.',a:`Muscle|1||Muscle tissue|
Bone|1|||
Nervous tissue|2||Nerve tissue;Neural tissue|
Connective tissue|2|||
Cartilage|2|||
Epithelial tissue|3||Epithelium;Epithelial|
Adipose tissue|3||Fat;Adipose|
Blood|3|C||
Skeletal muscle|4|||
Smooth muscle|4|||
Cardiac muscle|4|||
Tendon|4||Tendons|
Ligament|4||Ligaments|
Lymphoid tissue|7|||
Endothelium|7|||
Areolar tissue|8||Loose connective tissue|
Brown fat|8||Brown adipose tissue|
Periosteum|10|R||The tough living layer that coats your bones — packed with nerves, which is why a bone bruise hurts.
Skin|2|||
Nerve|3|||
Mucous membrane|5||Mucosa|
Hyaline cartilage|7|||
Elastic cartilage|8|||
Fibrocartilage|8|||
Spongy bone|6||Cancellous bone|
Compact bone|6||Cortical bone|
Bone marrow|5||Marrow|
Squamous epithelium|7|||
Columnar epithelium|8|||
Granulation tissue|8|||
Scar tissue|6|||
Synovial membrane|8|||`},
  {prompt:'Name a part of the urinary system.',a:`Kidney|1||Kidneys|
Bladder|1||Urinary bladder|
Urethra|2|||
Ureter|2||Ureters|
Nephron|3||Nephrons|
Renal artery|5|||
Renal vein|5|||
Glomerulus|5||Glomeruli|
Renal cortex|6||Cortex|
Loop of Henle|6|||
Bowman’s capsule|6||Bowman's capsule;Bowmans capsule|
Sphincter|6||Urethral sphincter|
Renal medulla|7||Medulla|
Collecting duct|7|||
Renal pelvis|7|||
Detrusor muscle|9||Detrusor|
Juxtaglomerular apparatus|10|R|Juxtaglomerular cells|A tiny sensor beside each glomerulus that releases renin to raise blood pressure.
Urine|2|||
Kidney stone|5|C|Kidney stones|
Urinary tract|3|||
Proximal tubule|7||Proximal convoluted tubule|
Distal tubule|7||Distal convoluted tubule|
Afferent arteriole|8|||
Efferent arteriole|8|||
Podocytes|9||Podocyte|
Calyx|8||Calyces;Renal calyx|
Trigone|9|||
Prostate|7|||`},
  {prompt:'Name an organ system of the human body.',a:`Circulatory system|1||Circulatory;Cardiovascular;Cardiovascular system|
Nervous system|1||Nervous|
Digestive system|1||Digestive|
Respiratory system|1||Respiratory|
Skeletal system|2||Skeletal|
Muscular system|2||Muscular|
Immune system|2||Immune|
Endocrine system|3||Endocrine|
Reproductive system|3||Reproductive|
Urinary system|3||Urinary;Excretory system;Renal system|
Lymphatic system|4||Lymphatic|
Integumentary system|5||Integumentary;Skin|
Exocrine system|8||Exocrine|
Enteric nervous system|10|R|Enteric;Second brain|A web of hundreds of millions of neurons in your gut — sometimes called the “second brain.”
Sensory system|5||Senses|
Central nervous system|3||CNS|
Peripheral nervous system|4||PNS|
Autonomic nervous system|5|||
Sympathetic nervous system|6|||
Parasympathetic nervous system|6|||
Hematopoietic system|8||Haematopoietic system|
Vestibular system|8|||
Limbic system|7|||
Musculoskeletal system|4|||`},
  {prompt:'Name a part of the immune system.',a:`White blood cells|1||White blood cell;Leukocytes|
Antibodies|1||Antibody|
Lymph nodes|2||Lymph node|
T cells|2||T cell|
B cells|3||B cell|
Spleen|3|||
Tonsils|3||Tonsil|
Bone marrow|3|||
Thymus|4|||
Macrophages|4||Macrophage|
Skin|5|C||
Neutrophils|5||Neutrophil|
Lymph|5|||
Appendix|7|||
Mast cells|7||Mast cell|
Complement system|8||Complement|
Interferon|8||Interferons|
Peyer’s patches|10|R|Peyer's patches;Peyers patches|Patches of immune tissue in the small intestine that keep watch on gut microbes.
Mucus|4|||
Stomach acid|5|||
Tears|5|||
Natural killer cells|6||NK cells;NK cell|
Dendritic cells|6||Dendritic cell|
Eosinophils|6||Eosinophil|
Basophils|7||Basophil|
Memory cells|6||Memory cell|
Cytokines|7||Cytokine|
Fever|5|C||
Inflammation|4|||
Lymphatic vessels|6||Lymphatic vessel|
Adenoids|7|||
Microbiome|8||Gut bacteria|
Antigen-presenting cells|8|||`},
  {prompt:'Name a sleep stage or something that happens during sleep.',a:`REM sleep|1||REM;Rapid eye movement|
Dreaming|1||Dreams;Dream|
Snoring|1||Snore|
Deep sleep|2||Slow-wave sleep;N3|
Nightmare|2||Nightmares|
Light sleep|3||N1;N2|
Sleepwalking|3||Sleep walking|
Sleep talking|4||Sleeptalking|
Melatonin release|5||Melatonin|
Sleep paralysis|5|||
Sleep apnoea|5||Sleep apnea;Apnea|
Hypnic jerk|6|C|Sleep start;Hypnic jerks|
Night terrors|6||Night terror|
Lucid dreaming|6||Lucid dream|
Bruxism|7||Teeth grinding|
Sleep spindles|9||Sleep spindle|
K-complex|10|R|K complex;K-complexes|Big single brainwaves in stage 2 sleep that may help keep you asleep when you hear a noise.
Sleep cycle|3|||
Circadian rhythm|3||Body clock|
Dream recall|6|||
Drooling|3|||
Bedwetting|5||Enuresis|
Restless legs|6||Restless legs syndrome|
Night sweats|5|||
Exploding head syndrome|9|||
Narcolepsy|6|||
Insomnia|3|||
Growth hormone release|7|||
Memory consolidation|7|||
Glymphatic clearance|9||Glymphatic system|
Adenosine build-up|8||Adenosine|`},
  {prompt:'Name a part of the mouth or throat.',a:`Tongue|1|||
Teeth|1||Tooth|
Lips|1||Lip|
Gums|2||Gum|
Taste buds|2||Taste bud|
Tonsils|3||Tonsil|
Uvula|3|||
Palate|4||Roof of the mouth;Hard palate;Soft palate|
Larynx|4||Voice box|
Salivary glands|4||Salivary gland|
Vocal cords|4||Vocal folds;Vocal cord|
Epiglottis|5|||
Pharynx|5||Throat|
Frenulum|6|||
Adenoids|6|||
Papillae|7|||
Hyoid bone|8||Hyoid|
Fauces|10|R||The arched opening at the back of your mouth that leads into the throat.
Gag reflex|5|||
Saliva|3|||
Molars|2|||
Wisdom teeth|3|||
Oesophagus|4||Esophagus|
Trachea|5||Windpipe|
Cheeks|3||Cheek|
Lingual frenulum|7|||
Tonsillar pillars|8|||
Vallecula|9|||
Piriform sinus|9|||
Salivary ducts|7||Salivary duct|
Nasopharynx|7|||`}]},
 {id:'ptable', name:'The Periodic Table', twist:'ptable', bankCat:'Chemistry',
  blurb:'20 chemistry questions. Every 100m of rarity lights up the next element — reach 118 to light the whole periodic table.',
  questions:[
  {prompt:'Name a transition metal.',a:`Iron|1||Fe|
Copper|1||Cu|
Gold|1||Au|
Silver|1||Ag|
Zinc|2||Zn|
Nickel|2||Ni|
Titanium|2||Ti|
Platinum|2||Pt|
Mercury|3||Hg|
Chromium|3||Cr|
Cobalt|3||Co|
Manganese|4||Mn|
Tungsten|4||W|
Palladium|4||Pd|
Cadmium|5||Cd|
Vanadium|5||V|
Molybdenum|5||Mo|
Zirconium|5||Zr|
Scandium|6||Sc|
Yttrium|7||Y|
Niobium|6||Nb|
Rhodium|6||Rh|
Iridium|6||Ir|
Osmium|6||Os|
Ruthenium|7||Ru|
Tantalum|6||Ta|
Hafnium|7||Hf|
Rhenium|7||Re|
Rutherfordium|8||Rf|
Copernicium|8||Cn|
Darmstadtium|8||Ds|
Technetium|10|R|Tc|The first element ever made artificially, in 1937 — its name means “artificial.”`},
  {prompt:'Name a lanthanide or an actinide.',a:`Uranium|1||U|
Plutonium|1||Pu|
Thorium|3||Th|
Americium|3||Am|
Lanthanum|3||La|
Neodymium|3||Nd|
Cerium|4||Ce|
Europium|4||Eu|
Curium|4||Cm|
Californium|4||Cf|
Actinium|5||Ac|
Gadolinium|5||Gd|
Einsteinium|5||Es|
Samarium|6||Sm|
Praseodymium|6||Pr|
Dysprosium|6||Dy|
Terbium|6||Tb|
Erbium|6||Er|
Neptunium|5||Np|
Berkelium|6||Bk|
Fermium|6||Fm|
Ytterbium|7||Yb|
Holmium|7||Ho|
Thulium|7||Tm|
Lutetium|7||Lu|
Protactinium|7||Pa|
Mendelevium|7||Md|
Nobelium|7||No|
Lawrencium|8||Lr|
Promethium|10|R|Pm|The only radioactive lanthanide — almost none exists naturally on Earth.`},
  {prompt:'Name a non-metal or metalloid element.',a:`Oxygen|1||O|
Carbon|1||C|
Hydrogen|1||H|
Nitrogen|1||N|
Sulfur|2||S;Sulphur|
Chlorine|2||Cl|
Helium|2||He|
Silicon|2||Si|
Phosphorus|3||P|
Fluorine|3||F|
Neon|3||Ne|
Iodine|3||I|
Argon|4||Ar|
Boron|4||B|
Bromine|4||Br|
Arsenic|4||As|
Selenium|5||Se|
Germanium|5||Ge|
Krypton|5||Kr|
Xenon|5||Xe|
Radon|5||Rn|
Antimony|6||Sb|
Astatine|8||At|
Tellurium|10|R|Te|One of the rarest stable elements in Earth’s crust — scarcer than gold.`},
  {prompt:'Name an element used in batteries.',a:`Lithium|1||Li|
Zinc|2||Zn|
Lead|2||Pb|
Nickel|2||Ni|
Cobalt|3||Co|
Cadmium|3||Cd|
Manganese|3||Mn|
Carbon|3||C;Graphite|
Iron|4||Fe|
Sodium|4||Na|
Aluminium|4||Aluminum;Al|
Copper|4||Cu|
Silver|5||Ag|
Mercury|5||Hg|
Phosphorus|5||P|
Oxygen|5||O|
Silicon|6||Si|
Vanadium|10|R|V|Vanadium flow batteries store huge amounts of energy for power grids.
Sulfur|6||S;Sulphur|
Magnesium|6||Mg|
Titanium|7||Ti|
Fluorine|7||F|
Bromine|8||Br|
Antimony|7||Sb|`},
  {prompt:'Name a famous chemist.',a:`Marie Curie|1||Curie|
Dmitri Mendeleev|1||Mendeleev;Mendeleyev|
Antoine Lavoisier|2||Lavoisier|
Robert Boyle|3||Boyle|
John Dalton|3||Dalton|
Alfred Nobel|3||Nobel|
Linus Pauling|4||Pauling|
Michael Faraday|4||Faraday|
Rosalind Franklin|4||Franklin|
Humphry Davy|5||Davy|
Joseph Priestley|5||Priestley|
Amedeo Avogadro|5||Avogadro|
Robert Bunsen|5||Bunsen|
Fritz Haber|6||Haber|
Dorothy Hodgkin|6||Hodgkin|
Svante Arrhenius|6||Arrhenius|
Henry Cavendish|6||Cavendish|
Carl Wilhelm Scheele|7||Scheele|
Jöns Jacob Berzelius|7||Berzelius|
August Kekulé|7||Kekule;Kekulé|
Glenn Seaborg|7||Seaborg|
Gilbert N. Lewis|7||G. N. Lewis;Gilbert Lewis|
Henry Le Chatelier|8||Le Chatelier|
Carl Bosch|8||Bosch|
Irène Joliot-Curie|8||Joliot-Curie|
Jabir ibn Hayyan|10|R|Jabir;Geber|A medieval alchemist often called one of the fathers of chemistry.`},
  {prompt:'Name a type of chemical reaction.',a:`Combustion|1||Burning|
Oxidation|2|||
Neutralisation|2||Neutralization|
Redox|3||Oxidation-reduction|
Reduction|3|||
Decomposition|3||Thermal decomposition|
Displacement|3||Single displacement|
Synthesis|4||Combination|
Precipitation|4|||
Fermentation|4|||
Electrolysis|4|||
Corrosion|4||Rusting|
Polymerisation|5||Polymerization|
Hydrolysis|5|||
Photosynthesis|5|||
Respiration|5||Cellular respiration|
Exothermic|5||Exothermic reaction|
Endothermic|5||Endothermic reaction|
Double displacement|6||Metathesis|
Condensation|6|||
Esterification|6|||
Saponification|7|||
Cracking|7|||
Addition|7||Addition reaction|
Substitution|7||Substitution reaction|
Elimination|8||Elimination reaction|
Isomerisation|8||Isomerization|
Disproportionation|10|R||One element is oxidised and reduced at the same time.`},
  {prompt:'Name a piece of laboratory equipment.',a:`Beaker|1|||
Test tube|1||Test tubes|
Bunsen burner|1||Bunsen|
Microscope|2|||
Conical flask|2||Erlenmeyer flask;Flask|
Pipette|2||Pipet|
Measuring cylinder|3||Graduated cylinder|
Funnel|3|||
Thermometer|3|||
Goggles|3||Safety goggles|
Petri dish|3|||
Burette|4||Buret|
Balance|4||Scales;Electronic balance|
Tripod|4|||
Tongs|4|||
Spatula|4|||
Test tube rack|5|||
Clamp stand|5||Retort stand|
Gauze|5||Wire gauze|
Crucible|5|||
Evaporating dish|5|||
Watch glass|6|||
Centrifuge|5|||
Fume hood|6||Fume cupboard|
Round-bottom flask|6||Round bottom flask|
Volumetric flask|6|||
Condenser|6||Liebig condenser|
Mortar and pestle|6||Pestle and mortar|
Wash bottle|7|||
Separating funnel|7||Separatory funnel|
Hot plate|6||Hotplate|
Büchner funnel|8||Buchner funnel|
Desiccator|8|||
Spectrophotometer|8|||
Kipp’s apparatus|10|R|Kipp's apparatus;Kipp apparatus|A 19th-century device for making gases like hydrogen on demand.`},
  {prompt:'Name an acid or base you might find at home.',a:`Vinegar|1||Acetic acid|
Lemon juice|1||Citric acid;Lemon|
Baking soda|1||Bicarbonate of soda;Sodium bicarbonate|
Bleach|2||Sodium hypochlorite|
Soap|2|||
Ammonia|3|||
Cola|3||Phosphoric acid;Coke|
Drain cleaner|3||Sodium hydroxide;Caustic soda;Lye|
Toothpaste|4|||
Coffee|4|||
Orange juice|3|||
Antacid|4||Calcium carbonate;Indigestion tablets|
Milk of magnesia|5||Magnesium hydroxide|
Aspirin|5|||
Vitamin C|4||Ascorbic acid|
Yoghurt|5||Yogurt;Lactic acid|
Oven cleaner|5|||
Washing soda|6||Sodium carbonate|
Tomato|5||Tomatoes|
Limescale remover|6|||
Car battery acid|6||Battery acid;Sulfuric acid|
Borax|7|||
Cream of tartar|10|R|Potassium bitartrate|Potassium bitartrate — a by-product of winemaking used in baking.`},
  {prompt:'Name a unit or quantity used in chemistry.',a:`Mole|1||Moles;mol|
pH|1|||
Mass|2|||
Volume|2|||
Temperature|2|||
Gram|2||Grams;g|
Litre|2||Liter;Litres|
Concentration|3|||
Density|3|||
Pressure|3|||
Molarity|4||Molar concentration|
Atomic number|3|||
Atomic mass|4||Relative atomic mass|
Molar mass|4|||
Kelvin|4|||
Joule|4|||
Avogadro’s number|5||Avogadro's number;Avogadro constant;Avogadro's constant|
Parts per million|5||ppm|
Half-life|5||Half life|
Rate of reaction|5||Reaction rate|
Enthalpy|6|||
Entropy|6|||
Electronegativity|6|||
Activation energy|6|||
Oxidation state|7||Oxidation number|
Dalton|7||Atomic mass unit;amu;Da|
Valency|7||Valence|
Faraday constant|10|R|Faraday's constant|About 96,485 coulombs of charge in every mole of electrons.`},
  {prompt:'Name a polymer or a plastic.',a:`Polythene|1||Polyethylene;PE|
PVC|1||Polyvinyl chloride;Vinyl|
Nylon|1|||
Polystyrene|2||Styrofoam|
Polyester|2||PET|
Rubber|2||Natural rubber|
Teflon|3||PTFE|
Kevlar|3|||
Acrylic|3||Perspex;Plexiglass;PMMA|
Silicone|3|||
Polypropylene|3||PP|
Polyurethane|4|||
Bakelite|4|||
Latex|4|||
Lycra|5||Spandex;Elastane|
Neoprene|5|||
Polycarbonate|5|||
Cellulose|5|||
Starch|5|||
DNA|6|C||
Protein|6|||
Chitin|6|||
ABS|6||Acrylonitrile butadiene styrene|
PLA|6||Polylactic acid|
Epoxy|6||Epoxy resin|
Superglue|7||Cyanoacrylate|
Gore-Tex|7||Goretex|
Mylar|7|||
Parkesine|10|R||The first man-made plastic, shown off in London in 1862.`},
  {prompt:'Name an element that gives fireworks their colour or sparkle.',a:`Strontium|2||Sr|
Copper|2||Cu|
Sodium|2||Na|
Barium|3||Ba|
Magnesium|3||Mg|
Lithium|3||Li|
Calcium|4||Ca|
Potassium|4||K|
Aluminium|4||Aluminum;Al|
Iron|4||Fe|
Titanium|5||Ti|
Carbon|5||C;Charcoal|
Sulfur|5||S;Sulphur|
Chlorine|6||Cl|
Zinc|6||Zn|
Rubidium|7||Rb|
Caesium|7||Cesium;Cs|
Boron|8||B|
Nitrogen|6||N;Potassium nitrate|
Antimony|10|R|Sb|Makes the glittering, twinkling effects in fireworks.`},
  {prompt:'Name an alloy.',a:`Steel|1|||
Bronze|1|||
Brass|1|||
Stainless steel|2|||
Pewter|3|||
Solder|3|||
Sterling silver|4|||
White gold|4|||
Rose gold|4|||
Cast iron|4|||
Amalgam|5||Dental amalgam|
Cupronickel|5|||
Electrum|6|||
Nichrome|6|||
Duralumin|6|||
Damascus steel|6|||
Nitinol|7|C||
Gunmetal|7|||
Bell metal|7|||
Invar|7|||
Alnico|7|||
Inconel|8|||
Monel|8|||
Constantan|8|||
Wood’s metal|8||Wood's metal;Woods metal|
Field’s metal|9||Field's metal|
Galinstan|9|||
Mischmetal|10|R||A mix of rare-earth metals that sparks — it’s the flint in cigarette lighters.`},
  {prompt:'Name a radioactive element.',a:`Uranium|1||U|
Plutonium|1||Pu|
Radium|2||Ra|
Radon|2||Rn|
Polonium|3||Po|
Thorium|3||Th|
Americium|4||Am|
Technetium|5||Tc|
Francium|5||Fr|
Curium|5||Cm|
Actinium|5||Ac|
Promethium|6||Pm|
Neptunium|5||Np|
Astatine|6||At|
Californium|5||Cf|
Einsteinium|6||Es|
Berkelium|6||Bk|
Fermium|7||Fm|
Mendelevium|7||Md|
Nobelium|7||No|
Lawrencium|7||Lr|
Rutherfordium|7||Rf|
Dubnium|8||Db|
Seaborgium|8||Sg|
Bohrium|8||Bh|
Hassium|8||Hs|
Meitnerium|8||Mt|
Darmstadtium|8||Ds|
Roentgenium|8||Rg|
Copernicium|8||Cn|
Nihonium|8||Nh|
Flerovium|8||Fl|
Moscovium|8||Mc|
Livermorium|8||Lv|
Tennessine|9||Ts|
Oganesson|9||Og|
Protactinium|10|R|Pa|One of the rarest natural elements, found in tiny amounts in uranium ores.`}]},
 {id:'space', name:'Deep Space', twist:'stars', bankCat:'Astronomy',
  blurb:'20 astronomy questions. Every 100m of rarity charts a new star — complete a constellation and its lines join up.',
  questions:[
  {prompt:'Name a spacecraft that has visited another planet.',a:`Voyager 1|1||Voyager|
Voyager 2|1|||
Curiosity|1||Curiosity rover|
Perseverance|2||Percy|
Cassini|2||Cassini-Huygens|
Juno|2|||
New Horizons|2|||
Opportunity|3|||
Spirit|3|||
Galileo|3|||
Ingenuity|3|C||
Pioneer 10|4|||
Pioneer 11|4|||
Viking 1|4||Viking|
Viking 2|5|||
Sojourner|5|||
Mars Express|5|||
Mars Reconnaissance Orbiter|5||MRO|
InSight|5|||
Phoenix|6||Phoenix lander|
MAVEN|6|||
Magellan|6|||
MESSENGER|6|||
Mariner 4|6|||
Mariner 10|6|||
Venera 7|7||Venera|
Tianwen-1|7||Tianwen|
Zhurong|7|||
Mangalyaan|7||Mars Orbiter Mission|
Hope|7||Emirates Mars Mission;Hope probe|
BepiColombo|7|||
Akatsuki|8|||
Mariner 2|10|R||The first spacecraft to fly past another planet — Venus, in 1962.`},
  {prompt:'Name a type of star or stellar object.',a:`Black hole|1|||
Red giant|1|||
White dwarf|1|||
Neutron star|2|||
Supernova|2|||
Red dwarf|2|||
Pulsar|3|||
Supergiant|3||Red supergiant;Blue supergiant|
Brown dwarf|3|||
Yellow dwarf|3|||
Main-sequence star|4||Main sequence;Main sequence star|
Binary star|4||Double star|
Protostar|4|||
Nova|4|||
Blue giant|4|||
Magnetar|5|||
Variable star|5|||
Hypergiant|6|||
Cepheid variable|6||Cepheid|
Black dwarf|6|C||
Kilonova|7|||
Hypernova|7|||
T Tauri star|7|||
Wolf–Rayet star|7||Wolf-Rayet star;Wolf Rayet|
Carbon star|8|||
Blue straggler|8|||
Subdwarf|8|||
Thorne–Żytkow object|10|R|Thorne-Zytkow object;TZO|A star with a neutron star hidden at its core — theorised, with a few candidates.`},
  {prompt:'Name something in our solar system that isn’t a planet.',a:`The Sun|1||Sun|
Moon|1||The Moon|
Asteroid|1||Asteroids|
Comet|1||Comets|
Asteroid belt|2|||
Dwarf planet|2||Dwarf planets|
Meteoroid|3||Meteor;Meteorite|
Kuiper belt|3|||
Oort cloud|3|||
Saturn’s rings|3||Rings;Saturn's rings;Planetary rings|
Great Red Spot|4|||
Olympus Mons|4|||
Solar wind|4|||
Valles Marineris|5|||
Trojan asteroids|6||Trojans|
Heliosphere|6|||
Solar flare|5|||
Sunspot|4||Sunspots|
Interplanetary dust|7||Zodiacal dust|
Centaur|7||Centaurs|
Scattered disc|8||Scattered disk|
Termination shock|8|||
Lagrange point|7||Lagrange points;L1;L2|
Kirkwood gaps|9|||
Heliopause|10|R||The edge of the Sun’s bubble — Voyager 1 crossed it in 2012.`},
  {prompt:'Name a famous astronomer.',a:`Galileo|1||Galileo Galilei|
Copernicus|1||Nicolaus Copernicus|
Johannes Kepler|2||Kepler|
Edwin Hubble|2||Hubble|
Carl Sagan|2||Sagan|
Isaac Newton|3||Newton|
Tycho Brahe|3||Tycho|
William Herschel|3||Herschel|
Edmond Halley|3||Halley|
Ptolemy|4|||
Neil deGrasse Tyson|4||Neil Tyson;deGrasse Tyson|
Patrick Moore|4|||
Caroline Herschel|5|||
Clyde Tombaugh|5||Tombaugh|
Vera Rubin|5||Rubin|
Henrietta Swan Leavitt|6||Henrietta Leavitt;Leavitt|
Annie Jump Cannon|6||Annie Cannon|
Charles Messier|6||Messier|
Giovanni Cassini|6||Cassini|
Hipparchus|6|||
Jocelyn Bell Burnell|6||Jocelyn Bell|
Cecilia Payne-Gaposchkin|7||Cecilia Payne|
Percival Lowell|7||Lowell|
Arthur Eddington|7||Eddington|
Aristarchus|7||Aristarchus of Samos|
Christiaan Huygens|7||Huygens|
Ulugh Beg|8|||
Al-Sufi|10|R|Abd al-Rahman al-Sufi;Azophi|A Persian astronomer who recorded the Andromeda Galaxy around 964 CE.`},
  {prompt:'Name a space agency or a space company.',a:`NASA|1|||
SpaceX|1|||
ESA|2||European Space Agency|
Roscosmos|3|||
Blue Origin|3|||
ISRO|3||Indian Space Research Organisation|
JAXA|4|||
CNSA|4||China National Space Administration|
Rocket Lab|4|||
Virgin Galactic|4|||
UK Space Agency|5||UKSA|
Canadian Space Agency|5||CSA|
Arianespace|5|||
United Launch Alliance|5||ULA|
Boeing|5|||
Northrop Grumman|6|||
CNES|6|||
DLR|6||German Aerospace Center|
Italian Space Agency|6||ASI|
UAE Space Agency|6|||
Axiom Space|6||Axiom|
Firefly Aerospace|7||Firefly|
Relativity Space|7|||
Sierra Space|7|||
Intuitive Machines|7|||
iSpace|8||ispace|
KASA|10|R|Korea AeroSpace Administration|South Korea’s space agency, founded in 2024.`},
  {prompt:'Name a rocket or launch vehicle.',a:`Saturn V|1||Saturn 5|
Falcon 9|1|||
Starship|1|||
Falcon Heavy|2|||
Space Shuttle|2||Shuttle|
SLS|2||Space Launch System|
Soyuz|2|||
Atlas V|3||Atlas|
Ariane 5|3||Ariane|
Ariane 6|4|||
Delta IV|4||Delta IV Heavy;Delta|
Long March|4|||
Electron|4|||
New Glenn|4|||
Vulcan|5||Vulcan Centaur|
Proton|5|||
Titan|5||Titan II|
V-2|5||V2|
R-7|6||Semyorka|
Vostok|6|||
PSLV|6|||
GSLV|6|||
H3|6||H-3|
Vega|6|||
Energia|7|||
Redstone|7|||
Antares|7|||
H-IIA|7|||
Juno I|8|||
N1|10|R||The Soviet Moon rocket, which failed on all four of its launches.`},
  {prompt:'Name something astronauts use or experience in space.',a:`Spacesuit|1||Space suit|
Microgravity|1||Zero gravity;Weightlessness|
Spacewalk|2||EVA|
Space food|2||Freeze-dried food|
Space station|2||ISS|
Space toilet|3||Toilet|
Sleeping bag|3|||
Treadmill|3||Exercise|
Space sickness|4||Space motion sickness|
Radiation|4|||
Airlock|4|||
Tether|4||Tethers|
Robotic arm|4||Canadarm|
Bone loss|5|||
Muscle loss|5|||
G-force|5||G force|
Re-entry|5||Reentry|
Velcro|5|||
Docking|5|||
Cupola|6|||
Puffy face|6||Fluid shift|
Ice cream|7|C|Astronaut ice cream|
Manned Maneuvering Unit|7||MMU|
Duct tape|6|||
SAFER|10|R||A small jetpack worn on spacewalks to fly back if you drift away.`},
  {prompt:'Name a crater, mountain, sea or valley on the Moon.',a:`Sea of Tranquility|1||Mare Tranquillitatis|
Tycho|2||Tycho crater|
Copernicus|2||Copernicus crater|
Sea of Rains|3||Mare Imbrium|
Ocean of Storms|3||Oceanus Procellarum|
Sea of Serenity|3||Mare Serenitatis|
Sea of Crises|4||Mare Crisium|
South Pole–Aitken basin|4||South Pole-Aitken basin;Aitken basin|
Shackleton|4||Shackleton crater|
Clavius|5|||
Plato|5|||
Kepler|5|||
Aristarchus|5|||
Hadley Rille|5|||
Montes Apenninus|6||Apennine Mountains;Lunar Apennines|
Sea of Clouds|5||Mare Nubium|
Sea of Nectar|5||Mare Nectaris|
Sea of Fertility|5||Mare Fecunditatis|
Mare Orientale|6||Orientale|
Grimaldi|6|||
Theophilus|6|||
Alphonsus|7|||
Ptolemaeus|7|||
Rupes Recta|7||Straight Wall|
Mons Huygens|7|||
Vallis Schröteri|8||Schroter's Valley;Vallis Schroteri|
Daedalus|8|||
Tsiolkovskiy|10|R|Tsiolkovsky|A far-side crater with a dark, lava-flooded floor.`},
  {prompt:'Name something you can see in the sky.',a:`Rainbow|1|||
Moon|1|||
Stars|1||Star|
Clouds|1||Cloud|
Shooting star|2||Meteor|
Aurora|2||Northern lights;Aurora borealis;Southern lights|
Eclipse|2||Solar eclipse;Lunar eclipse|
Lightning|2|||
Milky Way|3|||
Comet|3|||
Planets|3||Planet|
Sun dog|5||Parhelion;Sundog|
Halo|5||Sun halo;Moon halo|
Blood moon|4|||
Supermoon|4|||
Satellites|4||Satellite;ISS|
Crepuscular rays|6||Sunbeams|
Green flash|6|||
Moonbow|6|||
Noctilucent clouds|6|||
Airglow|7|||
Transit|7|||
STEVE|7|||
Sprite|7||Red sprite|
Zodiacal light|8|||
Glory|8|||
Gegenschein|10|R|Counterglow|A faint glow directly opposite the Sun, from sunlight bouncing off space dust.`},
  {prompt:'Name a famous telescope or observatory on Earth.',a:`Hubble|1|C||
Arecibo|2||Arecibo Observatory|
Very Large Telescope|2||VLT|
Keck|3||Keck Observatory;W. M. Keck Observatory|
ALMA|3|||
Very Large Array|3||VLA|
Jodrell Bank|3||Lovell Telescope|
Royal Observatory Greenwich|3||Greenwich|
Mount Wilson|4||Hooker Telescope;Mount Wilson Observatory|
Hale Telescope|4||Palomar;Palomar Observatory|
FAST|4||Five-hundred-meter Aperture Spherical Telescope|
Gran Telescopio Canarias|5||GTC|
Event Horizon Telescope|4||EHT|
LIGO|4|||
Vera C. Rubin Observatory|5||Rubin Observatory|
Extremely Large Telescope|5||ELT|
Square Kilometre Array|5||SKA;Square Kilometer Array|
Parkes|5||Parkes Observatory;The Dish|
Green Bank Telescope|5||Green Bank|
Subaru|6|||
Gemini Observatory|6||Gemini|
Lick Observatory|6||Lick|
Yerkes Observatory|6||Yerkes|
IceCube|7||IceCube Neutrino Observatory|
SALT|7||Southern African Large Telescope|
Hobby–Eberly Telescope|8||Hobby-Eberly|
Effelsberg|8|||
LAMOST|10|R||A Chinese telescope that can take 4,000 spectra at once.`},
  {prompt:'Name an exoplanet or a star system with exoplanets.',a:`Proxima b|1||Proxima Centauri b|
TRAPPIST-1|1||Trappist-1|
Kepler-22b|2|||
Kepler-452b|2|||
51 Pegasi b|3||Dimidium|
Kepler-186f|3|||
K2-18b|3|||
HD 209458 b|5||Osiris|
TOI-700 d|5|||
LHS 1140 b|5|||
55 Cancri e|5||Janssen|
WASP-12b|5|||
Gliese 581|5||Gliese 581 g;Gliese 581 c|
Kepler-16b|5|||
HD 189733 b|5|||
Beta Pictoris b|6|||
HR 8799|6|||
Fomalhaut b|6|||
Kepler-10b|6|||
WASP-76b|6|||
Barnard’s Star b|6||Barnard's Star b|
Tau Boötis b|7||Tau Bootis b|
Upsilon Andromedae|7|||
TOI-270|7|||
GJ 1214 b|7|||
PSR B1257+12|10|R|Lich|A pulsar where the first exoplanets were confirmed, in 1992.`},
  {prompt:'Name something to do with black holes.',a:`Event horizon|1|||
Singularity|1|||
Supermassive black hole|2|||
Sagittarius A*|2||Sagittarius A;Sgr A*|
Hawking radiation|2|||
Spaghettification|3|||
Accretion disk|3||Accretion disc|
Wormhole|3|C||
M87*|3||M87|
Stellar black hole|4||Stellar-mass black hole|
Gravitational waves|4|||
Cygnus X-1|4|||
Quasar|4|||
Jet|4||Relativistic jet|
Photon sphere|5|||
Schwarzschild radius|5|||
Intermediate black hole|5||Intermediate-mass black hole|
Primordial black hole|6|||
Kerr black hole|6||Rotating black hole|
Ergosphere|6|||
Information paradox|6|||
White hole|6|||
No-hair theorem|7|||
TON 618|7|||
Gaia BH1|10|R||The nearest known black hole, about 1,560 light-years away, found in 2022.`},
  {prompt:'Name a unit or measurement used in astronomy.',a:`Light-year|1||Light year;Lightyear|
Astronomical unit|2||AU|
Parsec|2|||
Magnitude|3|||
Redshift|3|||
Solar mass|3|||
Kelvin|4|||
Kilometre|3||Kilometer;km|
Light-minute|4||Light minute|
Arcsecond|5||Arc second|
Apparent magnitude|5|||
Absolute magnitude|5|||
Luminosity|5|||
Solar radius|5|||
Earth mass|5|||
Jupiter mass|6|||
Kiloparsec|6||kpc|
Megaparsec|6||Mpc|
Hubble constant|6|||
Right ascension|6|||
Declination|6|||
Sidereal day|7|||
Julian date|8|||
Ångström|8||Angstrom|
Jansky|10|R|Jy|The unit of radio brightness, named after radio astronomy pioneer Karl Jansky.`}]},
 {id:'volcano', name:'Volcanoes & Earthquakes', twist:'volcano', bankCat:'Earth Science',
  blurb:'20 Earth science questions. Every 100m of rarity uncovers part of a volcano — fill it to the top and it erupts.',
  questions:[
  {prompt:'Name a type of volcano.',a:`Shield volcano|1||Shield|
Stratovolcano|1||Composite volcano;Composite|
Cinder cone|2||Scoria cone;Cinder cone volcano|
Supervolcano|2|||
Caldera|3|||
Lava dome|3||Volcanic dome|
Submarine volcano|4||Underwater volcano|
Fissure vent|4||Fissure volcano;Fissure|
Mud volcano|5|||
Active volcano|2|||
Dormant volcano|3|||
Extinct volcano|3|||
Seamount|5|||
Spatter cone|6|||
Maar|6|||
Tuff ring|7|||
Tuff cone|7|||
Cryovolcano|7|C|Ice volcano|
Guyot|7|||
Subglacial volcano|7||Tuya|
Pyroclastic cone|6|||
Monogenetic volcano|8|||
Volcanic field|6|||
Rootless cone|8||Pseudocrater|
Hornito|10|R||A small chimney of lava spatter built over an opening in a lava flow.`},
  {prompt:'Name something a volcano can erupt or release.',a:`Lava|1|||
Ash|1||Volcanic ash|
Magma|2|C||
Smoke|2|||
Steam|2||Water vapour;Water vapor|
Rocks|2||Rock|
Pyroclastic flow|3|||
Sulfur dioxide|3||SO2;Sulphur dioxide|
Carbon dioxide|3||CO2|
Lava bombs|4||Volcanic bombs;Bombs|
Pumice|4|||
Gas|3||Volcanic gas|
Lahar|5||Mudflow|
Tephra|5|||
Lapilli|6|||
Scoria|6|||
Hydrogen sulfide|6||H2S|
Volcanic lightning|6||Dirty thunderstorm|
Vog|7||Volcanic smog|
Laze|7|||
Pele’s hair|8||Pele's hair;Peles hair|
Pele’s tears|8||Pele's tears|
Accretionary lapilli|9|||
Limu o Pele|10|R|Pele's seaweed|Thin glassy flakes of lava that form when lava meets the sea.`},
  {prompt:'Name a type of volcanic (igneous) rock.',a:`Basalt|1|||
Obsidian|1||Volcanic glass|
Pumice|1|||
Granite|2|||
Andesite|3|||
Rhyolite|3|||
Scoria|3|||
Tuff|4|||
Gabbro|4|||
Diorite|5|||
Dacite|5|||
Peridotite|5|||
Ignimbrite|6|||
Trachyte|6|||
Phonolite|6|||
Komatiite|7|||
Pegmatite|6|||
Breccia|5||Volcanic breccia|
Kimberlite|7|||
Dolerite|6||Diabase|
Basanite|8|||
Tachylite|8|||
Carbonatite|10|R||Volcanic rock made of carbonate — Ol Doinyo Lengai erupts black lava of it.`},
  {prompt:'Name a country with an active volcano.',a:`Iceland|1|||
Indonesia|1|||
Japan|1|||
Italy|1|||
United States|2||USA;America|
Philippines|2|||
Chile|2|||
New Zealand|3|||
Mexico|3|||
Ecuador|3|||
Guatemala|4|||
Russia|4|||
Papua New Guinea|4|||
Costa Rica|4|||
Peru|5|||
Nicaragua|5|||
Ethiopia|5|||
Tanzania|5|||
Democratic Republic of the Congo|5||DR Congo;DRC;Congo|
Vanuatu|6|||
Tonga|6|||
Colombia|5|||
El Salvador|6|||
Cape Verde|7||Cabo Verde|
Comoros|7|||
Eritrea|7|||
Antarctica|7|C||
Montserrat|8|||
France|9|C|Réunion;Reunion|
Saint Vincent|10|R|St Vincent;Saint Vincent and the Grenadines|La Soufrière on St Vincent erupted explosively in 2021.`},
  {prompt:'Name a way scientists measure or detect earthquakes.',a:`Seismograph|1||Seismometer|
Richter scale|1||Richter|
Moment magnitude scale|3||Moment magnitude;Mw|
Mercalli scale|3||Modified Mercalli scale;Mercalli|
Seismogram|3|||
GPS|4||GPS stations|
Magnitude|2|||
Epicentre|3||Epicenter|
Accelerometer|5|||
Triangulation|5|||
Tiltmeter|6|||
Satellite radar|6||InSAR|
Strainmeter|7|||
Smartphone sensors|7||Phones;MyShake|
Fibre optic cables|8||Fiber optic cables;DAS|
Creepmeter|8|||
Shindo scale|8||Shindo|
Seafloor sensors|8||Ocean-bottom seismometer|
Zhang Heng’s seismoscope|10|R|Seismoscope;Zhang Heng seismoscope|An ancient Chinese device from 132 CE where a bronze ball dropped from a dragon’s mouth.`},
  {prompt:'Name a type of seismic wave.',a:`P-wave|1||P wave;Primary wave;P waves|
S-wave|1||S wave;Secondary wave;S waves|
Surface wave|2||Surface waves|
Body wave|3||Body waves|
Love wave|4||Love waves|
Rayleigh wave|4||Rayleigh waves|
Tsunami|4|C||
Longitudinal wave|4|||
Transverse wave|4|||
Compressional wave|5|||
Shear wave|5|||
T-wave|7||T wave;Tertiary wave|
PKP wave|8||PKP|
Microseism|8||Microseisms|
Head wave|8||Refracted wave|
Coda wave|8||Coda|
Channel wave|8||Guided wave|
Lamb wave|9|||
Stoneley wave|9|||
Scholte wave|10|R||A wave that travels along the boundary between the seafloor and the water.`},
  {prompt:'Name a tectonic plate.',a:`Pacific Plate|1||Pacific|
North American Plate|1||North American|
Eurasian Plate|2||Eurasian|
African Plate|2||African;Nubian Plate|
South American Plate|2||South American|
Indo-Australian Plate|2||Australian Plate;Indian Plate;Indo Australian|
Antarctic Plate|3||Antarctic|
Nazca Plate|3||Nazca|
Philippine Sea Plate|4||Philippine Plate|
Arabian Plate|4||Arabian|
Caribbean Plate|4||Caribbean|
Cocos Plate|4||Cocos|
Juan de Fuca Plate|5||Juan de Fuca|
Scotia Plate|5||Scotia|
Somali Plate|6||Somali|
Anatolian Plate|6||Anatolian|
Okhotsk Plate|7||Okhotsk|
Amurian Plate|7||Amur Plate|
Rivera Plate|7||Rivera|
Burma Plate|8||Burma microplate|
Sunda Plate|7||Sunda|
Aegean Sea Plate|8||Aegean Plate|
Easter Microplate|9||Easter Plate|
Tonga Plate|8|||
Explorer Plate|9|||
Galápagos Microplate|10|R|Galapagos Microplate|A tiny plate spinning at a triple junction in the eastern Pacific.`},
  {prompt:'Name a type of plate boundary or fault.',a:`Convergent boundary|1||Convergent|
Divergent boundary|1||Divergent|
Transform boundary|1||Transform;Transform fault|
Subduction zone|2||Subduction|
Normal fault|3|||
Reverse fault|3|||
Strike-slip fault|3||Strike slip fault|
Thrust fault|4|||
Rift valley|3||Rift|
Mid-ocean ridge|3||Mid ocean ridge;Ocean ridge;Spreading ridge|
Destructive boundary|3||Destructive|
Constructive boundary|3||Constructive|
Conservative boundary|4||Conservative|
Collision zone|4||Continental collision|
Oblique-slip fault|6||Oblique fault|
Megathrust|6||Megathrust fault|
Horst|7|||
Graben|7|||
Triple junction|7|||
Listric fault|8|||
Detachment fault|8|||
Blind thrust|8||Blind fault|
Back-arc basin|8||Back arc basin|
Accretionary wedge|10|R|Accretionary prism|A pile of seafloor scraped off a sinking plate and stacked up like snow before a plough.`},
  {prompt:'Name a famous fault, rift or trench.',a:`San Andreas Fault|1||San Andreas|
Mariana Trench|1||Marianas Trench|
Ring of Fire|2|C|Pacific Ring of Fire|
East African Rift|2||Great Rift Valley;East African Rift System|
Mid-Atlantic Ridge|2||Mid Atlantic Ridge|
Hayward Fault|5||Hayward|
North Anatolian Fault|5|||
Alpine Fault|5|||
New Madrid fault|6||New Madrid Seismic Zone|
Cascadia Subduction Zone|5||Cascadia|
Japan Trench|5|||
Peru–Chile Trench|5||Atacama Trench;Peru-Chile Trench|
Tonga Trench|6|||
Puerto Rico Trench|6|||
Sumatra Trench|6||Sunda Trench;Java Trench|
Dead Sea Transform|6||Dead Sea Fault|
Great Glen Fault|6|||
Rhine Graben|7||Upper Rhine Graben|
Baikal Rift|7||Lake Baikal|
Denali Fault|7|||
Kermadec Trench|7|||
Reykjanes Ridge|8|||
Thingvellir|7||Þingvellir|
East Anatolian Fault|6|||
Main Himalayan Thrust|10|R|Himalayan Thrust|The great fault under the Himalayas, where India slides beneath Asia.`},
  {prompt:'Name a hazard caused by an earthquake.',a:`Tsunami|1|||
Landslide|1||Landslides|
Building collapse|1||Collapsing buildings|
Fire|2||Fires|
Aftershock|2||Aftershocks|
Liquefaction|3||Soil liquefaction|
Avalanche|3|||
Flooding|3||Floods|
Ground rupture|4||Surface rupture|
Gas leaks|4||Gas leak|
Power cuts|4||Power outage|
Dam failure|5||Dam break|
Rockfall|5|||
Disease|5|||
Sinkhole|5||Sinkholes|
Seiche|6|||
Sand boils|7||Sand volcanoes|
Lateral spreading|7|||
Landslide dam|8||Quake lake|
Nuclear accident|7||Fukushima|
Fire tornado|10|R|Fire whirl|A fire whirl after the 1923 Tokyo earthquake killed tens of thousands in minutes.`},
  {prompt:'Name a volcanic landform or feature.',a:`Crater|1|||
Caldera|1|||
Geyser|2|||
Hot spring|2||Hot springs|
Lava tube|3||Lava cave|
Vent|2||Volcanic vent|
Magma chamber|3|||
Fumarole|4|||
Lava lake|4|||
Volcanic island|3|||
Crater lake|3|||
Mud pot|5||Mudpot;Mud pool|
Lava field|4||Lava plain|
Dyke|5||Dike|
Sill|5|||
Volcanic plug|5||Volcanic neck|
Columnar jointing|5||Basalt columns;Giant's Causeway|
Batholith|6|||
Laccolith|6|||
Solfatara|7|||
Atoll|6|C||
Tumulus|8|||
Pahoehoe|7||Pāhoehoe|
ʻAʻā|7||Aa;A'a|
Hydrothermal vent|5||Black smoker|
Lava tree|9||Lava tree mold|
Diatreme|10|R||A carrot-shaped pipe blasted through rock by a gas-rich eruption — diamonds come from them.`},
  {prompt:'Name a place hit by a famous earthquake.',a:`San Francisco|1||San Francisco 1906|
Haiti|1|||
Japan|1||Tōhoku;Tohoku;Fukushima|
Nepal|2||Kathmandu|
Turkey|2||Türkiye;Turkiye|
Chile|2||Valdivia|
Lisbon|3|||
Christchurch|3||New Zealand|
Indian Ocean|3||Sumatra;Aceh;Indonesia|
Mexico City|3||Mexico|
Kobe|4|||
Alaska|4||Anchorage|
Los Angeles|4||Northridge|
Sichuan|4||Wenchuan|
Tangshan|5|||
Kashmir|5||Pakistan|
L’Aquila|5||L'Aquila;LAquila;Italy|
Bam|6||Iran|
Shaanxi|6|||
Messina|6||Sicily|
Gujarat|6||Bhuj|
Izmit|6|||
Agadir|7||Morocco|
Lima|6||Peru|
Loma Prieta|6|||
Morocco Atlas|7||Al Haouz|
Spitak|7||Armenia|
New Madrid|8|||
Assam|8|||
Port Royal|10|R|Jamaica|A 1692 quake sank much of this Jamaican pirate town under the sea.`},
  {prompt:'Name a job or science that studies volcanoes or earthquakes.',a:`Volcanologist|1||Volcanology|
Seismologist|1||Seismology|
Geologist|1||Geology|
Geophysicist|2||Geophysics|
Geochemist|4||Geochemistry|
Petrologist|5||Petrology|
Tectonics|4||Plate tectonics|
Mineralogist|5||Mineralogy|
Earthquake engineer|5||Earthquake engineering|
Geographer|4||Geography|
Paleoseismology|7||Palaeoseismology|
Geodesist|7||Geodesy|
Tsunami scientist|6|||
Physical volcanology|7|||
Igneous petrology|8|||
Remote sensing|6|||
Hazard mapping|7|||
Volcano observatory|6|||
Tephrochronology|10|R||Dating rocks and events using layers of volcanic ash with known ages.`}]},
 {id:'microbes', name:'Microbes', twist:'dish', bankCat:'Cell Biology',
  blurb:'20 questions about the tiny living world. Every 100m of rarity grows a new colony in your petri dish.',
  questions:[
  {prompt:'Name a disease caused by bacteria.',a:`Tuberculosis|1||TB|
Strep throat|1|||
Cholera|2|||
Food poisoning|1||Salmonella|
Pneumonia|2|||
Tetanus|2|||
Whooping cough|3||Pertussis|
Plague|3||Bubonic plague;Black Death|
Leprosy|3|||
Lyme disease|3|||
Typhoid|3||Typhoid fever|
Meningitis|3|||
Syphilis|4|||
Gonorrhoea|4||Gonorrhea|
Chlamydia|4|||
Diphtheria|4|||
Anthrax|4|||
Botulism|4|||
Scarlet fever|4|||
Impetigo|5|||
Legionnaires’ disease|5||Legionnaires disease;Legionella|
MRSA|5|||
Tooth decay|5||Cavities|
Cellulitis|6|||
Leptospirosis|6|||
Typhus|6|||
Q fever|7|||
Trachoma|7|||
Buruli ulcer|8|||
Whipple’s disease|10|R|Whipple's disease|A rare infection that can strike the gut, joints and brain, caused by Tropheryma whipplei.`},
  {prompt:'Name a disease caused by a virus.',a:`Flu|1||Influenza|
Common cold|1||Cold|
COVID-19|1||COVID;Covid;Coronavirus|
Chickenpox|1|||
Measles|2|||
HIV|2||AIDS|
Mumps|2|||
Rabies|2|||
Polio|3|||
Ebola|3|||
Smallpox|3|||
Hepatitis B|3||Hepatitis|
Rubella|4||German measles|
Shingles|4|||
Dengue|4||Dengue fever|
Yellow fever|4|||
Zika|4|||
Herpes|4||Cold sores|
Glandular fever|5||Mono;Mononucleosis|
Norovirus|5|||
Rotavirus|5|||
Warts|5||HPV|
SARS|5|||
MERS|6|||
Mpox|6||Monkeypox|
Chikungunya|6|||
Lassa fever|7|||
Hantavirus|7|||
Marburg|7||Marburg virus|
Nipah|8||Nipah virus|
Kuru|9|C||
Oropouche fever|10|R|Oropouche|A virus spread by tiny midges in South America, which surged in 2024.`},
  {prompt:'Name a food or drink made with the help of microbes.',a:`Bread|1|||
Yoghurt|1||Yogurt|
Cheese|1|||
Beer|1|||
Wine|1|||
Vinegar|2|||
Soy sauce|2|||
Sauerkraut|2|||
Kimchi|2|||
Kombucha|2|||
Sourdough|2|||
Miso|3|||
Kefir|3|||
Salami|3|||
Chocolate|4||Cocoa|
Pickles|3|||
Tempeh|4|||
Quorn|4||Mycoprotein|
Coffee|5|||
Natto|5|||
Blue cheese|3|||
Sake|5|||
Cider|4|||
Marmite|5||Vegemite|
Crème fraîche|6||Creme fraiche|
Fish sauce|6|||
Vanilla|7|||
Tabasco|7|||
Injera|7|||
Garum|8|||
Surströmming|8||Surstromming|
Kvass|6|||
Doenjang|7|||
Hákarl|10|R|Hakarl|Icelandic shark meat, fermented for months to make it safe to eat.`},
  {prompt:'Name a genus of bacteria.',a:`E. coli|1||Escherichia;Escherichia coli|
Salmonella|1|||
Streptococcus|1||Strep|
Staphylococcus|1||Staph|
Lactobacillus|2|||
Bacillus|2|||
Clostridium|3|||
Listeria|3|||
Mycobacterium|3|||
Vibrio|4|||
Pseudomonas|4|||
Helicobacter|4||H. pylori|
Neisseria|5|||
Shigella|5|||
Bifidobacterium|5|||
Campylobacter|5|||
Rhizobium|5|||
Yersinia|5|||
Treponema|6|||
Borrelia|6|||
Legionella|6|||
Klebsiella|6|||
Streptomyces|6|||
Cyanobacteria|5|C||
Wolbachia|7|||
Deinococcus|7|||
Thermus|7|||
Myxococcus|8|||
Epulopiscium|8|||
Thiomargarita|10|R||A bacterium so big — up to 2cm — you can see it without a microscope.`},
  {prompt:'Name a fungus or a type of fungus.',a:`Mushroom|1||Mushrooms|
Yeast|1|||
Mould|1||Mold|
Penicillium|2|||
Toadstool|2|||
Athlete’s foot|3||Athlete's foot;Athletes foot|
Truffle|3||Truffles|
Lichen|4|C||
Bread mould|3||Bread mold;Rhizopus|
Fly agaric|4|||
Death cap|4|||
Puffball|4|||
Shiitake|4|||
Chanterelle|5|||
Candida|5||Thrush|
Ringworm|5|||
Honey fungus|5||Armillaria|
Morel|5|||
Aspergillus|6|||
Cordyceps|5|||
Ergot|6|||
Chytrid|7|||
Stinkhorn|7|||
Earthstar|7|||
Bracket fungus|6||Polypore|
Ghost fungus|8|||
Bird’s nest fungus|8||Bird's nest fungus|
Pilobolus|10|R|Hat thrower|A dung fungus that fires its spore capsule over 2m — one of the fastest launches in nature.`},
  {prompt:'Name a part of a bacterial cell.',a:`Cell wall|1|||
Cell membrane|1||Plasma membrane|
Cytoplasm|1|||
Ribosome|2||Ribosomes|
Flagellum|2||Flagella|
DNA|2||Chromosome|
Plasmid|3||Plasmids|
Capsule|3||Slime layer|
Pili|4||Pilus|
Nucleoid|4|||
Fimbriae|5||Fimbria|
Peptidoglycan|5|||
Endospore|5||Spore|
Periplasm|7||Periplasmic space|
Outer membrane|6|||
Mesosome|7|C||
Lipopolysaccharide|7||LPS|
Inclusion bodies|7|||
Gas vesicle|8|||
Carboxysome|8|||
Magnetosome|9|||
S-layer|9|||
Teichoic acid|10|R|Teichoic acids|Chains in the thick walls of Gram-positive bacteria.`},
  {prompt:'Name an antibiotic or an antifungal.',a:`Penicillin|1|||
Amoxicillin|1|||
Erythromycin|3|||
Streptomycin|3|||
Tetracycline|3|||
Ciprofloxacin|4||Cipro|
Vancomycin|4|||
Doxycycline|4|||
Azithromycin|4|||
Flucloxacillin|4|||
Clarithromycin|5|||
Metronidazole|5|||
Gentamicin|5|||
Cephalexin|5||Cefalexin|
Trimethoprim|5|||
Nitrofurantoin|6|||
Clindamycin|6|||
Rifampicin|6||Rifampin|
Chloramphenicol|6|||
Fluconazole|5|||
Nystatin|6|||
Linezolid|7|||
Colistin|7|||
Daptomycin|8|||
Teixobactin|9|||
Bacitracin|7|||
Salvarsan|10|R||The first modern antimicrobial drug, made by Paul Ehrlich in 1910.`},
  {prompt:'Name a piece of kit or technique used in microbiology.',a:`Microscope|1|||
Petri dish|1||Agar plate|
Agar|2|||
Gram stain|2||Gram staining|
Incubator|2|||
Autoclave|3|||
Inoculating loop|3||Loop|
Bunsen burner|3|||
PCR|3||Polymerase chain reaction|
Culture|3||Culturing|
Pipette|3|||
Centrifuge|4|||
Electron microscope|4|||
Streak plate|4||Streaking|
Serial dilution|5|||
Pasteurisation|4||Pasteurization|
Sterilisation|4||Sterilization|
Fume hood|5||Biosafety cabinet;Laminar flow hood|
Gel electrophoresis|5|||
DNA sequencing|5||Sequencing|
Haemocytometer|6||Hemocytometer|
Spread plate|6|||
Zone of inhibition|6||Antibiotic disc;Disk diffusion|
Turbidity|7|||
Acid-fast stain|7||Ziehl–Neelsen stain;Ziehl-Neelsen|
Winogradsky column|10|R||A tall tube of mud that grows layered communities of microbes.`},
  {prompt:'Name a place where extremophile microbes live.',a:`Hot springs|1||Hot spring|
Hydrothermal vents|1||Black smokers;Deep-sea vents|
Antarctica|2||Antarctic ice|
Salt lakes|2||Salt lake|
Deep sea|2||Ocean floor|
Volcanoes|3|||
Geysers|3||Geyser|
Dead Sea|3|||
Glaciers|3||Ice|
Deserts|4||Atacama Desert;Atacama|
Acid mine drainage|5||Acid mines|
Deep underground|4||Underground rock;Mines|
Nuclear reactors|5||Radioactive waste|
Yellowstone|4||Grand Prismatic Spring|
Permafrost|5|||
Clouds|6||Atmosphere|
Mariana Trench|5|||
Space|5||International Space Station;ISS|
Rio Tinto|7|||
Lake Vostok|7|||
Dallol|8|||
Great Salt Lake|6|||
Soda lakes|7||Alkaline lakes|
Marine sediments|7|||
Stomach|6|C||
Chernobyl|7|||
Inside rocks|10|R|Endoliths|Endoliths live inside solid rock, some growing only once in centuries.`},
  {prompt:'Name a protist.',a:`Amoeba|1|||
Paramecium|1|||
Algae|1|||
Euglena|2|||
Plasmodium|2|||
Diatom|3||Diatoms|
Slime mould|3||Slime mold|
Giardia|4|||
Kelp|4|C||
Dinoflagellate|4||Dinoflagellates|
Volvox|4|||
Trypanosoma|5||Trypanosome|
Chlamydomonas|5|||
Foraminifera|5||Forams|
Radiolarian|6||Radiolaria|
Vorticella|6|||
Stentor|6|||
Toxoplasma|5|||
Didinium|7|||
Physarum|6|||
Coccolithophore|6||Coccolithophores|
Naegleria|7|||
Noctiluca|7||Sea sparkle|
Acanthamoeba|7|||
Trichomonas|7|||
Blepharisma|8|||
Phytophthora|8|||
Xenophyophore|10|R|Xenophyophores|Giant single cells of the deep sea that can grow larger than a hand.`},
  {prompt:'Name a shape or arrangement of bacteria.',a:`Cocci|1||Coccus;Spherical;Round|
Bacilli|1||Bacillus;Rod;Rod-shaped|
Spirilla|2||Spirillum;Spiral|
Spirochaete|3||Spirochete|
Vibrio|3||Comma-shaped;Comma|
Streptococci|3||Chains|
Staphylococci|3||Clusters;Grape-like clusters|
Diplococci|4||Pairs|
Coccobacilli|5||Coccobacillus|
Tetrad|5||Tetrads|
Sarcina|6||Cubes|
Filamentous|6||Filaments|
Streptobacilli|6|||
Palisades|7|||
Pleomorphic|7|||
Star-shaped|8||Stella|
Square|9||Square bacteria;Haloquadratum|
Prosthecate|10|R|Stalked|Bacteria with stalks or arms sticking out, like Caulobacter.`},
  {prompt:'Name a scientist famous in microbiology.',a:`Louis Pasteur|1||Pasteur|
Alexander Fleming|1||Fleming|
Antonie van Leeuwenhoek|2||Leeuwenhoek;van Leeuwenhoek|
Robert Koch|2||Koch|
Edward Jenner|2||Jenner|
Jonas Salk|3||Salk|
Joseph Lister|3||Lister|
Robert Hooke|4||Hooke|
Ignaz Semmelweis|4||Semmelweis|
Hans Christian Gram|5||Gram|
Julius Petri|5||Petri|
Paul Ehrlich|5||Ehrlich|
Albert Sabin|5||Sabin|
Howard Florey|5||Florey|
Ernst Chain|6||Chain|
Lynn Margulis|6||Margulis|
Carl Woese|6||Woese|
Fanny Hesse|6||Angelina Hesse|
Martinus Beijerinck|6||Beijerinck|
Dmitri Ivanovsky|7||Ivanovsky|
Selman Waksman|7||Waksman|
Esther Lederberg|7|||
Frederick Twort|8||Twort|
Félix d’Hérelle|8||Felix d'Herelle;d'Herelle|
Sergei Winogradsky|8||Winogradsky|
Alice Ball|10|R|Ball|A chemist who in 1915 made the first effective injectable treatment for leprosy.`},
  {prompt:'Name a parasite that can infect humans.',a:`Tapeworm|1|||
Head lice|1||Lice;Louse|
Roundworm|2|||
Malaria|2||Plasmodium|
Hookworm|2|||
Threadworm|3||Pinworm|
Scabies mite|3||Scabies|
Bed bug|3||Bed bugs;Bedbug|
Fleas|3||Flea|
Ticks|3||Tick|
Giardia|4|||
Toxoplasma|4||Toxoplasmosis|
Leech|4||Leeches|
Bilharzia|5||Schistosoma;Schistosomiasis|
Guinea worm|5|||
Liver fluke|5||Fluke|
Trichinella|6|||
Whipworm|6|||
Cryptosporidium|6|||
Trypanosome|6||Sleeping sickness|
Leishmania|6|||
Filarial worm|7||Elephantiasis|
Botfly|7|||
Loa loa|7||Eye worm|
Demodex|7||Eyelash mites|
Chigoe flea|8||Jigger|
Candiru|8|C||
Naegleria fowleri|8||Brain-eating amoeba|
Tongue worm|10|R|Pentastomid|Odd worm-like parasites that are actually distant cousins of crustaceans.`}]}
];
