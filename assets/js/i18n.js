/**
 * BuildMath.site Client-Side Localization Engine (EN / FR / ES / AR with RTL)
 * Safely switches interface UI, forms, calculator labels, presets, hints, results, and RTL layout
 * while preserving original English text in data attributes for lossless language toggling.
 */
(function () {
  const STORAGE_KEY = "bm_lang_v1";
  const SUPPORTED = ["en", "fr", "es", "ar"];

  const DICT = {
    fr: {
          "Skip to main content": "Aller au contenu principal",
          "Measure Smarter. Build Better.": "Mesurez mieux. Construisez juste.",
          "Menu": "Menu",
          "Home": "Accueil",
          "Calculators": "Calculateurs",
          "Flooring": "Sols & Carrelage",
          "Paint & Walls": "Peinture & Murs",
          "Concrete & Outdoor": "Béton & Extérieur",
          "Flooring & Surfaces": "Sols & Surfaces",
          "Guides": "Guides",
          "About": "À propos",
          "All 12 Tools": "Les 12 Outils",
          "All 12 Calculators": "Les 12 Calculateurs",
          "Explore": "Explorer",
          "Guides & Tutorials": "Guides & Tutoriels",
          "About BuildMath.site": "À propos de BuildMath",
          "Contact Us": "Contact",
          "Legal & Privacy": "Mentions & Confidentialité",
          "Privacy Policy": "Politique de confidentialité",
          "Terms of Use": "Conditions d'utilisation",
          "Estimate Disclaimer": "Avertissement d'estimation",
          "Cookie Information": "Infos Cookies",
          "Cookie Preferences": "Préférences cookies",
          "Built for international homeowners, DIYers, and contractors.": "Conçu pour propriétaires, bricoleurs et entrepreneurs internationaux.",
          "Your Privacy & Cookie Choices": "Vos choix de confidentialité et cookies",
          "Reject Non-Essential": "Refuser non essentiels",
          "Accept All": "Tout accepter",
          "Cookie & Analytics Preferences": "Préférences Cookies & Analytique",
          "Save Preferences": "Enregistrer les choix",
          "BuildMath • Construction & DIY Calculators": "BuildMath • Calculateurs BTP & Bricolage",
          "Construction Calculators That Make": "Des calculateurs de chantier qui",
          "Every Project Easier.": "simplifient chaque projet.",
          "Calculate materials, estimate quantities and plan your construction projects with free, practical and easy-to-use tools.": "Calculez vos matériaux, estimez les quantités et planifiez vos travaux avec des outils gratuits, précis et pratiques.",
          "Explore Calculators": "Explorer les calculateurs",
          "Explore Guides": "Explorer les guides",
          "Find Tool": "Trouver",
          "Quick jump:": "Accès rapide :",
          "Tile": "Carrelage",
          "Paint": "Peinture",
          "Concrete": "Béton",
          "Cubic Yard": "Volume m³ / yd³",
          "Live Quick Takeoff Studio": "Aperçu Métré Rapide",
          "Imperial (ft)": "Impérial (pi)",
          "Metric (m)": "Métrique (m)",
          "Length": "Longueur",
          "Width": "Largeur",
          "Tile Estimator": "Calcul Carrelage",
          "Flooring Boxes": "Boîtes Parquet",
          "Concrete Slab": "Dalle Béton",
          "Wall Paint": "Peinture Murale",
          "12 Trade-Tested Calculators": "12 Calculateurs Métiers Vérifiés",
          "Real-Time SVG Blueprint Previews": "Plans SVG Cotés en Direct",
          "Imperial & Metric Dual Engine": "Double Moteur Impérial & Métrique",
          "Print, Share URL & Zero Sign-Up": "Impression, Partage URL & Sans Compte",
          "Popular Construction Calculators": "Calculateurs les plus populaires",
          "Start with the most frequently used material estimators for interior remodeling and concrete work.": "Commencez avec les estimateurs les plus utilisés pour la rénovation et le gros œuvre.",
          "Browse All 12 Tools": "Voir les 12 outils",
          "Calculator Categories": "Catégories de calculateurs",
          "Organized by trade and renovation stage so you can find every related tool and guide together.": "Classés par corps de métier pour retrouver chaque outil et guide associé.",
          "Explore Categories": "Explorer les catégories",
          "Explore Flooring & Surfaces": "Explorer Sols & Surfaces",
          "Explore Paint & Walls": "Explorer Peinture & Murs",
          "Explore Concrete & Outdoor": "Explorer Béton & Extérieur",
          "Explore All 12 Construction Tools": "Explorer les 12 outils de chantier",
          "Filter by trade category or keyword—every tool includes instant validation, Imperial/Metric units, and live SVG blueprints.": "Filtrez par métier ou mot-clé — validation instantanée, unités métriques/impériales et plan SVG en direct.",
          "Full Directory View": "Vue répertoire complète",
          "All (12)": "Tous (12)",
          "Open Calculator": "Ouvrir l'outil",
          "Read Tutorial": "Lire le guide",
          "Read Guide": "Lire le guide",
          "How BuildMath Works & Why Builders Trust It": "Comment fonctionne BuildMath & pourquoi les pros nous font confiance",
          "Engineered for field speed, formula transparency, and accurate material ordering.": "Conçu pour la rapidité sur chantier, des formules claires et des commandes exactes.",
          "STEP 01": "ÉTAPE 01",
          "Select Your Tool & Units": "Choisissez l'outil et l'unité",
          "Choose any calculator and switch seamlessly between Imperial (ft, in, yd³, gal) and Metric (m, cm, m³, L) with one tap.": "Sélectionnez un calculateur et basculez instantanément entre Impérial (pi, po, yd³, gal) et Métrique (m, cm, m³, L).",
          "STEP 02": "ÉTAPE 02",
          "Preview Live Blueprint Math": "Visualisez le plan coté en direct",
          "Adjust length, width, thickness, openings, and preset waste factors while watching the scaled SVG blueprint and totals update live.": "Ajustez dimensions, épaisseur, ouvertures et marge de perte tout en visualisant le schéma SVG en temps réel.",
          "STEP 03": "ÉTAPE 03",
          "Save, Print, or Share URL": "Sauvegardez, imprimez ou partagez",
          "Pin rooms into your multi-trade Job Takeoff List, estimate material cost, print clean reports, or copy a pre-filled link.": "Ajoutez vos pièces à la liste de chantier, estimez le coût, imprimez ou partagez un lien pré-rempli.",
          "DUAL UNITS": "DOUBLE UNITÉ",
          "Native Imperial & Metric": "Impérial & Métrique natifs",
          "No manual conversion tables needed, plus a collapsible Feet & Inches Decimal Helper right inside each workbench.": "Aucune table de conversion requise, plus un assistant pieds/pouces décimal intégré.",
          "PACKAGING MATH": "CONDITIONNEMENT",
          "Container & Waste Rounding": "Arrondi boîtes, sacs & pertes",
          "See net quantities beside cut-waste buffers and rounded retail cartons, bags, rolls, gallons, or cubic yards.": "Affiche la surface nette, la marge de découpe et le nombre entier de cartons, sacs ou bidons à acheter.",
          "TRANSPARENCY": "TRANSPARENCE",
          "Visible Formulas & Limits": "Formules visibles & limites claires",
          "Every calculator shows its exact equation, a worked example, and clear notes on field approximations.": "Chaque outil affiche l'équation exacte, un exemple chiffré et les hypothèses de chantier.",
          "Educational Construction Guides": "Guides pratiques & tutoriels de mesure",
          "Step-by-step measurement tutorials explaining waste factors, spread rates, concrete bag yield, and compaction.": "Tutoriels pas à pas expliquant taux de perte, rendement de peinture, rendement béton et compactage.",
          "All 16 Guides": "Les 16 guides",
          "Frequently Asked Questions": "Questions fréquentes",
          "Quick answers about measurement accuracy, waste percentages, and how BuildMath handles data.": "Réponses rapides sur la précision des mesures, les marges de coupe et l'usage des outils.",
          "Tile Calculator": "Calculateur de Carrelage",
          "Paint Calculator": "Calculateur de Peinture",
          "Flooring Calculator": "Calculateur de Parquet & Sol",
          "Concrete Calculator": "Calculateur de Béton",
          "Wallpaper Calculator": "Calculateur de Papier Peint",
          "Gravel Calculator": "Calculateur de Gravier",
          "Mulch Calculator": "Calculateur de Paillis",
          "Room Area Calculator": "Calculateur Surface de Pièce",
          "Square Feet to Square Meters Converter": "Convertisseur pi² vers m²",
          "Cubic Yard Calculator": "Calculateur Volume (yd³ / m³)",
          "Siding Calculator": "Calculateur de Bardage",
          "Insulation Calculator": "Calculateur d'Isolation",
          "Imperial (ft / in)": "Impérial (pi / po)",
          "Metric (m / cm)": "Métrique (m / cm)",
          "Imperial (sq ft → m²)": "Impérial (pi² → m²)",
          "Metric (m² → sq ft)": "Métrique (m² → pi²)",
          "Reset Defaults": "Réinitialiser",
          "Calculate Estimate": "Calculer l'estimation",
          "Estimated Materials": "Matériaux estimés",
          "+ Save to Job": "+ Ajouter au projet",
          "Copy Summary": "Copier le résumé",
          "Share Link": "Partager le lien",
          "Print Report": "Imprimer",
          "Recommended Quantity": "Quantité recommandée",
          "Optional Material Cost Estimator": "Estimateur de coût (optionnel)",
          "Unit Price ($ / € / £ per recommended unit)": "Prix unitaire ($ / € / £ par unité)",
          "Estimated Material Cost": "Coût estimé des matériaux",
          "Saved Job Takeoff List": "Liste de chantier enregistrée",
          "Copy All Items": "Tout copier",
          "Clear List": "Vider la liste",
          "Feet & Inches Quick Decimal Helper (ft' in\" → Decimal ft)": "Assistant Pieds & Pouces → Pieds décimaux",
          "Feet": "Pieds",
          "Inches": "Pouces",
          "Decimal Feet": "Pieds décimaux",
          "Copy ft": "Copier pi",
          "Formula & Calculation Method": "Formule & Méthode de calcul",
          "Worked Practical Example": "Exemple pratique chiffré",
          "Practical Tips Before You Buy": "Conseils pratiques avant d'acheter",
          "Related Calculators": "Calculateurs associés",
          "Related Guides": "Guides associés",
          "Recommended Calculators": "Calculateurs recommandés",
          "In This Guide": "Dans ce guide",
          "Technical Notes & References": "Notes techniques & références",
          "Area Length": "Longueur de surface",
          "Area Width": "Largeur de surface",
          "Tile Length": "Longueur du carreau",
          "Tile Width": "Largeur du carreau",
          "Grout Joint": "Largeur du joint",
          "Tiles per Box / Carton": "Carreaux par boîte",
          "Waste Margin": "Marge de coupe / perte",
          "Room Length": "Longueur de pièce",
          "Room Width": "Largeur de pièce",
          "Wall Height": "Hauteur sous plafond",
          "Number of Coats": "Nombre de couches",
          "Spread Rate per Container": "Rendement par litre / gal",
          "Standard Doors": "Portes standard",
          "Standard Windows": "Fenêtres standard",
          "Other Deduction": "Autre déduction",
          "Coverage per Carton / Box": "Surface par paquet / boîte",
          "Waste Allowance": "Marge de coupe (%)",
          "Pour Shape": "Forme de coulage",
          "Quantity": "Quantité",
          "Slab Depth / Thickness": "Épaisseur de dalle",
          "Column Diameter": "Diamètre du poteau",
          "Column Height / Depth": "Hauteur / Profondeur",
          "Pre-Mixed Bag Size": "Taille du sac pré-mélangé",
          "Spillage / Subgrade Margin": "Marge de perte / fond",
          "Total Wall Width": "Largeur totale des murs",
          "Door / Window Width Deduction": "Déduction largeur portes/fenêtres",
          "Roll Width": "Largeur du lé / rouleau",
          "Roll Length": "Longueur du rouleau",
          "Pattern Repeat": "Raccord de motif",
          "Top & Bottom Trim Allowance": "Marge coupe haut & bas",
          "Layer Depth": "Épaisseur de couche",
          "Aggregate Type (Bulk Density)": "Type de granulat (densité)",
          "Compaction & Grade Margin": "Marge de compactage",
          "Bed Length": "Longueur du massif",
          "Bed Width": "Largeur du massif",
          "Mulch Depth": "Épaisseur de paillis",
          "Bag Size (for bagged orders)": "Taille du sac",
          "Deduction Area (Islands, Hearths, Cutouts)": "Surface à déduire (îlots, trémies)",
          "Area Value to Convert": "Surface à convertir",
          "Shape": "Forme",
          "Diameter": "Diamètre",
          "Depth / Height": "Profondeur / Hauteur",
          "Depth Unit": "Unité d'épaisseur",
          "Buffer / Margin": "Marge de sécurité",
          "Total Rectangular Wall Width": "Largeur totale façades rect.",
          "Wall Height (Eave Height)": "Hauteur des murs",
          "Number of Gables": "Nombre de pignons",
          "Gable Base Width": "Largeur base pignon",
          "Gable Peak Height": "Hauteur pointe pignon",
          "Exterior Doors": "Portes extérieures",
          "Windows": "Fenêtres",
          "Coverage per Box / Carton": "Surface par paquet",
          "Cut Waste Margin": "Marge de découpe",
          "Wall or Attic Length": "Longueur mur ou comble",
          "Wall Height or Attic Width": "Hauteur mur ou largeur comble",
          "Stud / Joist Spacing": "Entraxe ossature / solives",
          "Coverage per Pack / Roll": "Surface par paquet / rouleau",
          "Openings / Framing Deduction": "Déduction ouvertures / ossature",
          "Cut & Fit Margin": "Marge d'ajustement",
          "0%": "0%",
          "10% Straight": "10% Droit",
          "15% Diagonal": "15% Diagonale",
          "20% Pattern": "20% Motif",
          "1 Coat": "1 couche",
          "2 Coats": "2 couches",
          "3 Coats": "3 couches",
          "10% Standard": "10% Standard",
          "15% Heavy Base": "15% Compactage fort",
          "4\" / 10cm Patio": "4\" / 10cm Terrasse",
          "5\" / 12.5cm Slab": "5\" / 12,5cm Dalle",
          "6\" / 15cm Drive": "6\" / 15cm Allée",
          "Net Volume": "Volume net",
          "Total With Margin": "Total avec marge",
          "Pre-Mixed Bags": "Sacs pré-mélangés",
          "Delivery Guidance": "Conseil de livraison",
          "Cubic Yards": "Verges cubes (yd³)",
          "Cubic Feet": "Pieds cubes (ft³)",
          "Cubic Meters": "Mètres cubes (m³)",
          "Volume in Liters": "Volume en litres",
          "Net Floor Area": "Surface nette au sol",
          "Area With Waste": "Surface avec perte",
          "Cartons to Order": "Paquets à commander",
          "Purchased Coverage": "Surface achetée",
          "Volume (Cubic Yards)": "Volume (yd³)",
          "Volume (Metric)": "Volume (m³)",
          "Weight (US Tons)": "Poids (tonnes US)",
          "Weight (Metric)": "Poids (tonnes métriques)",
          "Net Area": "Surface nette",
          "Packs / Rolls Needed": "Paquets / Rouleaux requis",
          "Est. Framing Bays": "Travées d'ossature est.",
          "Bulk Volume (yd³ / ft³)": "Volume en vrac (yd³ / ft³)",
          "Metric Volume": "Volume métrique",
          "Bags Required": "Sacs requis",
          "Garden Bed Area": "Surface du massif",
          "Gross Surface Area": "Surface brute totale",
          "Opening Deductions": "Déductions ouvertures",
          "Net Paintable Area": "Surface nette à peindre",
          "Total Area (All Coats)": "Surface totale (toutes couches)",
          "Total Square Feet": "Total pieds carrés",
          "Total Square Meters": "Total mètres carrés",
          "Total Square Yards": "Total verges carrées",
          "Zone Breakdown": "Détail des zones",
          "Gross Wall + Gables": "Façades + pignons bruts",
          "Net Siding Area": "Surface nette de bardage",
          "Total With Waste": "Total avec perte",
          "Square Feet": "Pieds carrés",
          "Square Meters": "Mètres carrés",
          "Square Yards": "Verges carrées",
          "Square Inches / Acres": "Pouces carrés / Acres",
          "Net Surface Area": "Surface nette",
          "Boxes Required": "Boîtes requises",
          "Extra Tiles in Cartons": "Carreaux supplémentaires",
          "Vertical Strips Needed": "Lés verticaux requis",
          "Drops Per Roll": "Lés par rouleau",
          "Net Wall Area": "Surface nette murale",
          "Recommended Extra": "Rouleau de réserve",
          "Typical: 1/8\" (0.125) or 3 mm": "Typique : 1/8\" (0,125) ou 3 mm",
          "10% grid, 15% diagonal/herringbone": "10% pose droite, 15% diagonale/chevrons",
          "Typical interior latex: 350 sq ft/gal (8.6 m²/L)": "Latex intérieur standard : ~8,6 à 10 m²/L (350 pi²/gal)",
          "Deducts 21 sq ft (1.95 m²) each": "Déduit 1,95 m² (21 pi²) par porte",
          "Deducts 15 sq ft (1.40 m²) each": "Déduit 1,40 m² (15 pi²) par fenêtre",
          "Printed on packaging (often 18–25 sq ft / 1.7–2.3 m²)": "Indiqué sur l'emballage (souvent 1,7–2,3 m²)",
          "10% standard rooms, 15% angled layouts": "10% pièces droites, 15% pose en biais",
          "5%–10% recommended for uneven grade": "5%–10% conseillé pour fond de forme irrégulier",
          "Sum of wall lengths to paper": "Somme des largeurs de murs à tapisser",
          "Standard US/Euro: 20.5 in (52 cm)": "Standard Euro/US : 52 cm ou 53 cm (20,5 po)",
          "Standard double roll: 33 ft (10.05 m)": "Rouleau standard européen : 10,05 m (33 pi)",
          "0 for solid/random match; check roll label": "0 pour raccord libre ; vérifiez l'étiquette",
          "10%–15% for plate-compacted subbases": "10%–15% pour sous-couche compactée",
          "2–3 in (5–7.5 cm) typical": "5 à 7,5 cm (2–3 po) recommandé",
          "Switch between Imperial (sq ft → m²) and Metric (m² → sq ft) above.": "Basculez entre Impérial (pi² → m²) et Métrique (m² → pi²) ci-dessus.",
          "Deducts 20 sq ft (1.86 m²) each": "Déduit 1,86 m² (20 pi²) par porte",
          "Deducts 15 sq ft (1.39 m²) each": "Déduit 1,39 m² (15 pi²) par fenêtre",
          "100 sq ft = 1 siding square (9.29 m²)": "9,29 m² = 1 carré de bardage (100 pi²)",
          "Check bag label (commonly 32–49 sq ft / 3–4.5 m²)": "Voir l'emballage (souvent 3–4,5 m²)",
          "0% for open attics; ~10%–15% for windowed walls": "0% combles ouverts ; ~10%–15% murs avec fenêtres",
          "Adjust measurements to update live.": "Modifiez les mesures pour actualiser en direct.",
          "Planning estimate only: actual quantities vary with site conditions, cut patterns, and product packaging. Verify manufacturer coverage before purchasing.": "Estimation indicative uniquement : les quantités réelles varient selon le chantier et les découpes. Vérifiez toujours l'emballage avant achat.",
          "Are BuildMath calculators free to use for commercial contractors and DIY homeowners?": "Les calculateurs BuildMath sont-ils gratuits pour les pros et les particuliers ?",
          "Yes. Every calculator and measurement guide on BuildMath.site is completely free to use with no account, login, or subscription required.": "Oui. Tous les calculateurs et guides BuildMath.site sont gratuits, sans compte ni abonnement.",
          "Can I switch between feet/inches and metric meters/centimeters?": "Puis-je passer des pieds/pouces aux mètres/centimètres ?",
          "Yes. Every tool includes an instant Imperial and Metric unit switcher at the top of the workbench, along with a collapsible feet-and-inches decimal helper for tape-measure conversions.": "Oui. Chaque outil dispose d'un sélecteur instantané Impérial / Métrique et d'un assistant pieds-pouces décimal.",
          "Why do the calculators include waste percentages and round up container counts?": "Pourquoi ajouter une marge de coupe et arrondir les contenants ?",
          "Real construction installs incur perimeter cuts, diagonal scrap, pattern repeats, and irregular subgrades. BuildMath lets you configure the waste percentage and rounds material units up to whole boxes, cans, bags, or bundles so you are less likely to run short mid-project.": "Les coupes de bordure, motifs et irrégularités génèrent des chutes. BuildMath ajoute la marge de perte et arrondit au carton, sac ou pot entier supérieur.",
          "Should I rely solely on these estimates when ordering structural materials?": "Dois-je m'appuyer uniquement sur ces estimations pour des matériaux structurels ?",
          "Use BuildMath results for practical planning and budgeting, then confirm final quantities against manufacturer coverage labels, structural drawings, and local building codes before placing bulk orders.": "Utilisez BuildMath pour chiffrer et planifier, puis validez les quantités finales selon les fiches fabricants et plans techniques.",
          "Search calculators (e.g., tile, concrete, paint, cubic yard)...": "Rechercher un outil (carrelage, béton, peinture, m³)...",
          "Filter by material or unit...": "Filtrer par matériau ou unité...",
          "Filter tools on homepage": "Filtrer les outils",
          "Search tutorials...": "Rechercher un guide...",
          "e.g. 42.50": "ex. 42.50",
          "All": "Tous",
          "Imperial & Metric": "Impérial et Métrique",
          "Bidirectional": "Bidirectionnel",
          "Math": "Maths",
          "Search calculators": "Rechercher des calculateurs",
          "All rights reserved.": "Tous droits réservés.",
          "Cookie & Privacy Preferences": "Préférences de cookies et confidentialité",
          "Manage Privacy Preferences": "Gérer les préférences de confidentialité",
          "Read our Cookie Policy": "Lire notre politique de cookies",
          "Manage Preferences": "Gérer les préférences",
          "Close": "Fermer",
          "Essential Storage": "Stockage essentiel",
          "Required to store your privacy decision and basic site usability.": "Nécessaire pour mémoriser votre choix de confidentialité et le bon fonctionnement du site.",
          "Analytics (Google Analytics 4)": "Analyse d'audience (Google Analytics 4)",
          "Helps measure aggregate page usefulness when GA4 is configured.": "Permet de mesurer l'utilité globale des pages lorsque GA4 est configuré.",
          "Advertising (Google AdSense)": "Publicité (Google AdSense)",
          "Controls personalized advertising preferences when AdSense is enabled.": "Contrôle les préférences d'annonces personnalisées lorsque AdSense est activé.",
          "Choose which optional technologies BuildMath.site may load. Calculators work identically regardless of your selection.": "Choisissez les technologies optionnelles que BuildMath.site peut charger. Les calculateurs fonctionnent de manière identique quel que soit votre choix.",
          "BuildMath.site uses essential browser storage to remember your consent choice and unit preferences. Optional analytics and advertising remain disabled unless you allow them.": "BuildMath.site utilise un stockage navigateur essentiel pour mémoriser votre consentement et vos préférences d'unités. L'analyse et la publicité optionnelles restent désactivées sans votre accord.",
          "All material calculations are planning estimates. Always verify manufacturer coverage specifications and local building codes before purchasing.": "Tous les calculs de matériaux sont des estimations de planification. Vérifiez toujours les fiches fabricants et les normes locales avant l'achat.",
          "Room Zones": "Zones de la pièce",
          "+ Add Zone": "+ Ajouter une zone",
          "Remove": "Supprimer",
          "Advertisement": "Publicité",
          "How to Measure a Room Accurately for Flooring, Tile, and Paint": "Comment mesurer une pièce avec précision pour parquet, carrelage et peinture",
          "Understanding Tile Waste Factors by Layout Pattern": "Comprendre les marges de perte de carrelage selon la pose",
          "How Much Paint Do I Need? Coverage Math, Coats, and Surface Porosity": "Quelle quantité de peinture faut-il ? Rendement, couches et porosité",
          "Calculating Concrete Bags for a Slab: Volume, Yield, and Mixing Margins": "Calculer les sacs de béton pour une dalle : volume, rendement et marge",
          "Wallpaper Pattern Repeat Explained: Straight Match vs. Drop Match Math": "Raccord du papier peint expliqué : raccord droit vs raccord sauté",
          "Gravel Depth, Compaction Ratios, and Tonnage Estimates for Driveways": "Épaisseur de gravier, compactage et calcul du tonnage pour allées",
          "Calculate tile boxes, hardwood or vinyl planks, multi-zone room square footage, and exact metric-imperial area conversions.": "Calculez boîtes de carrelage, lames de parquet ou vinyle, surfaces multi-zones et conversions métrique-impérial exactes.",
          "Estimate interior and exterior paint gallons or liters, wallpaper rolls with pattern repeats, house siding panels, and wall or attic insulation.": "Estimez litres ou gallons de peinture, rouleaux de papier peint avec raccord, bardage de façade et isolation des murs ou combles.",
          "Plan concrete slabs, footings, and bag counts alongside crushed gravel, garden mulch, and bulk cubic yard or cubic meter deliveries.": "Planifiez dalles béton, semelles et sacs, ainsi que gravier concassé, paillage et volumes en m³ ou verges cubes.",
          "Calculate total tiles, box quantities, and net area with customizable waste factors for floors and walls.": "Calculez le nombre total de carreaux, les boîtes et la surface nette avec perte personnalisable.",
          "Estimate gallons or liters of paint for walls and ceilings with multiple coats and door or window deductions.": "Estimez la peinture en litres ou gallons pour murs et plafonds avec couches multiples et déduction des ouvertures.",
          "Determine hardwood, laminate, or vinyl plank area, wastage allowance, and number of cartons needed.": "Déterminez la surface de parquet, stratifié ou vinyle, la marge de perte et le nombre de boîtes nécessaires.",
          "Calculate cubic yards, cubic meters, and pre-mixed bag counts (40, 50, 60, 80 lb or 20, 25 kg) for slabs, footings, and columns.": "Calculez le volume en m³ ou yd³ et le nombre de sacs (20, 25 kg ou 40–80 lb) pour dalles, semelles et poteaux.",
          "Estimate wallpaper rolls based on wall perimeter, ceiling height, roll dimensions, and pattern repeat.": "Estimez le nombre de rouleaux de papier peint selon le périmètre, la hauteur, la dimension du lé et le raccord.",
          "Compute crushed stone, pea gravel, and driveway base volume in cubic yards, cubic meters, tons, and metric tonnes.": "Calculez le volume et le poids (tonnes métriques et US) de gravier ou tout-venant pour allées et terrasses.",
          "Find how many cubic yards, cubic meters, or 2 cu ft / 50 L bags of mulch your garden beds need.": "Calculez combien de m³, yd³ ou sacs de 50 L / 2 pi³ de paillage vos massifs nécessitent.",
          "Calculate total square footage and square meters for rectangular, L-shaped, or multi-section rooms.": "Calculez la surface totale en m² et pi² pour des pièces rectangulaires, en L ou multi-zones.",
          "Convert accurately between square feet (sq ft) and square meters (m²), plus quick reference steps.": "Convertissez avec précision entre pieds carrés (sq ft) et mètres carrés (m²) avec repères rapides.",
          "Calculate bulk volume in cubic yards, cubic feet, and cubic meters for rectangular or circular excavations and fills.": "Calculez le volume en m³, yd³ et pi³ pour excavations ou remblais rectangulaires et circulaires.",
          "Estimate exterior wall and gable siding area in roofing/siding squares (100 sq ft) or m², with opening deductions.": "Estimez la surface de bardage extérieur avec pignons et déductions en m² ou carrés (100 pi²).",
          "Estimate fiberglass or mineral wool batts, rolls, or loose-fill bags by wall/attic area and framing spacing.": "Estimez les paquets ou rouleaux de laine minérale selon la surface et l'entraxe de l'ossature.",
          "Estimate total tiles, boxes to buy, and spare pieces with grout-joint and pattern waste allowances.": "Estimez le nombre de carreaux, boîtes à acheter et pièces de rechange selon les joints et les coupes.",
          "Estimate paint volume in US gallons and liters across multiple coats while subtracting doors and windows.": "Estimez le volume de peinture en gallons US et litres sur plusieurs couches en déduisant portes et fenêtres.",
          "Estimate net floor area, wastage margin, and total cartons needed for hardwood, laminate, or vinyl plank.": "Estimez la surface nette au sol, la marge de coupe et le total de cartons pour parquet ou vinyle.",
          "Estimate concrete volume in cubic yards or cubic meters and see exact bag counts for slabs, footings, and columns.": "Estimez le volume de béton en m³ ou yd³ et le nombre exact de sacs pour dalles, semelles et poteaux.",
          "Compute vertical drops and whole wallpaper rolls while factoring in pattern repeats and trimming margins.": "Calculez les lés verticaux et rouleaux entiers en tenant compte des raccords et marges d'arase.",
          "Calculate loose volume and approximate weight in US tons and metric tonnes for driveways, patios, and drainage trenches.": "Calculez le volume en vrac et le poids approximatif en tonnes métriques et US pour allées et tranchées.",
          "Estimate bulk cubic yards, cubic meters, and individual bags needed to refresh landscaping beds.": "Estimez le volume en vrac (m³ / yd³) et le nombre de sacs pour vos massifs de jardin.",
          "Add multiple rectangular zones for L-shaped rooms, alcoves, and hallways, plus optional area deductions.": "Ajoutez plusieurs zones rectangulaires pour pièces en L, alcôves et couloirs avec déductions optionnelles.",
          "Instant bidirectional conversion between square feet (sq ft) and square meters (m²) using the exact international standard.": "Conversion bidirectionnelle instantanée entre pieds carrés (sq ft) et mètres carrés (m²) selon la norme internationale.",
          "Convert length, width, and depth (or circular diameter) into cubic yards, cubic feet, and cubic meters.": "Convertissez longueur, largeur et profondeur (ou diamètre) en verges cubes, pieds cubes et mètres cubes.",
          "Calculate net exterior facade area including triangular gable peaks, door/window deductions, and siding squares.": "Calculez la surface nette de façade incluant pignons triangulaires et déductions d'ouvertures.",
          "Estimate fiberglass or mineral wool batts, rolls, and framing bays for walls, ceilings, and attics.": "Estimez les panneaux ou rouleaux d'isolant et l'entraxe d'ossature pour murs, plafonds et combles.",
          "Rectangular Slab / Footing": "Dalle rectangulaire / Semelle",
          "Round Column / Post Hole": "Poteau cylindrique / Trou de poteau",
          "80 lb bag (0.60 cu ft)": "Sac 80 lb (0,60 pi³)",
          "60 lb bag (0.45 cu ft)": "Sac 60 lb (0,45 pi³)",
          "50 lb bag (0.375 cu ft)": "Sac 50 lb (0,375 pi³)",
          "40 lb bag (0.30 cu ft)": "Sac 40 lb (0,30 pi³)",
          "25 kg bag (~0.0125 m³)": "Sac 25 kg (~0,0125 m³)",
          "20 kg bag (~0.010 m³)": "Sac 20 kg (~0,010 m³)",
          "Crushed Limestone / Driveway Base (~1.40 tons/yd³)": "Calcaire concassé / Grave allée (~1,40 t/yd³)",
          "Pea Gravel / River Rock (~1.35 tons/yd³)": "Gravier roulé / Galets (~1,35 t/yd³)",
          "Decomposed Granite / Dense Fines (~1.50 tons/yd³)": "Granit concassé / Fines denses (~1,50 t/yd³)",
          "2 cu ft bag (56.6 L)": "Sac 2 pi³ (56,6 L)",
          "3 cu ft bag (85.0 L)": "Sac 3 pi³ (85,0 L)",
          "50 L bag": "Sac 50 L",
          "70 L bag": "Sac 70 L",
          "Rectangular Box / Bed": "Parallélépipède / Massif",
          "Circular Area / Cylinder": "Zone circulaire / Cylindre",
          "Inches (in)": "Pouces (in)",
          "Feet (ft)": "Pieds (ft)",
          "Centimeters (cm)": "Centimètres (cm)",
          "Meters (m)": "Mètres (m)",
          "16 in on center (~400 mm)": "Entraxe 16 po (~400 mm)",
          "24 in on center (~600 mm)": "Entraxe 24 po (~600 mm)",
          "8×6 Bath": "Salle d'eau 8×6",
          "12×10 Room": "Chambre 12×10",
          "18×14 Living": "Séjour 18×14",
          "16×12 Patio": "Terrasse 16×12",
          "Zero sign-up or paywalls": "Sans inscription ni frais",
          "Real-Time SVG Blueprints": "Plans SVG en temps réel",
          "Live visual cut & pour scale": "Échelle visuelle de coupe et coulage",
          "Imperial & Metric Engine": "Moteur Impérial et Métrique",
          "Instant ft/in ↔ m/cm conversion": "Conversion instantanée ft/in ↔ m/cm",
          "Print, Share URL & Takeoff": "Imprimer, partager et métré",
          "Save multi-room project lists": "Listes multi-pièces enregistrées",
          "Saved Project List": "Liste de projet enregistrée",
          "Open Workbench": "Ouvrir l'atelier",
          "4 tools": "4 outils",
          "Room Area": "Surface pièce",
          "sq ft ↔ m²": "pi² ↔ m²",
          "Wallpaper": "Papier peint",
          "Siding": "Bardage",
          "Insulation": "Isolation",
          "Gravel": "Gravier",
          "Mulch": "Paillage",
          "Tiles · Boxes · Waste %": "Carreaux · Boîtes · Pertes %",
          "Gallons / L · Coats · Openings": "Gallons / L · Couches · Ouvertures",
          "Planks · Cartons · Allowance": "Lames · Boîtes · Marge",
          "yd³ / m³ · Pre-Mixed Bags": "yd³ / m³ · Sacs prêts",
          "Rolls · Drops · Repeat Math": "Rouleaux · Lés · Raccord",
          "yd³ / m³ · US Tons / Tonnes": "yd³ / m³ · Tonnes US / Métriques",
          "yd³ / m³ · 2 ft³ / 50 L Bags": "yd³ / m³ · Sacs 2 pi³ / 50 L",
          "Multi-Zone sq ft & m²": "Multi-zones pi² & m²",
          "Exact sq ft ↔ m² · Acres": "Exact pi² ↔ m² · Acres",
          "yd³ · ft³ · m³ · Liters": "yd³ · pi³ · m³ · Litres",
          "Wall + Gables · Squares": "Murs + Pignons · Carrés",
          "Batts / Rolls · Stud Bays": "Panneaux / Rouleaux · Ossature",
          "Quick Jobsite Conversion Reference": "Référence rapide de conversion chantier",
          "Open Unit Converter →": "Ouvrir le convertisseur →",
          "0.7646 m³ bulk volume": "0,7646 m³ volume en vrac",
          "10.764 sq ft per m²": "10,764 pi² par m²",
          "~45 bags per cubic yard": "~45 sacs par verge cube",
          "9.29 m² siding / roofing": "9,29 m² bardage / toiture",
          "How Deep Should Mulch Be? Seasonal Coverage and Bag vs. Bulk Math": "Quelle épaisseur de paillage ? Couverture et comparaison vrac/sacs",
          "Flooring Expansion Gaps, Direction, and Waste Allowance Explained": "Jeux de dilatation, sens de pose et marge de perte pour parquet",
          "Estimating Exterior Siding Including Gable Triangles and Window Openings": "Estimer le bardage extérieur avec pignons et ouvertures",
          "Home Insulation Coverage, Framing Spacing, and R-Value Basics": "Couverture d'isolant, entraxe d'ossature et résistance R",
          "Imperial vs. Metric Home Improvement Conversions: A Practical Field Reference": "Conversions Impérial vs Métrique pour travaux : guide pratique",
          "When and How to Deduct Doors and Windows in Wall Material Estimates": "Quand et comment déduire portes et fenêtres des murs",
          "Bulk Delivery vs. Bagged Materials: Cost and Volume Comparison": "Livraison en vrac vs matériaux en sacs : coût et volume",
          "Preparing Clean Material Takeoffs for Multi-Room Renovations": "Préparer un métré multi-pièces précis pour vos rénovations",
          "7 Common DIY Measurement Mistakes That Cause Material Shortages": "7 erreurs de mesure fréquentes causant un manque de matériaux",
          "Subbase and Drainage Layer Calculations for Patios and Pavers": "Calcul de sous-couche et drainage pour terrasses et pavés",
          "Currency": "Devise",
          "Unit Price per Recommended Unit": "Prix unitaire par unité recommandée",
          "Copy ft": "Copier pi",
          "Quick-Reference Material Chart": "Tableau de référence rapide",
          "Common Estimating Mistakes": "Erreurs d'estimation fréquentes",
          "Use Area In Another Calculator": "Utiliser cette surface dans un autre outil",
          "Apply to Tile": "Appliquer au Carrelage",
          "Apply to Flooring": "Appliquer au Sol / Parquet",
          "Apply to Insulation": "Appliquer à l'Isolation",
          "Export CSV": "Exporter CSV",
          "Browse All 16 Topic Guides": "Parcourir les 16 guides pratiques",
          "Popular Project Size Presets": "Formats de projets courants"
    },
    es: {
          "Skip to main content": "Ir al contenido principal",
          "Measure Smarter. Build Better.": "Mide mejor. Construye con precisión.",
          "Menu": "Menú",
          "Home": "Inicio",
          "Calculators": "Calculadoras",
          "Flooring": "Pisos y Cerámica",
          "Paint & Walls": "Pintura y Muros",
          "Concrete & Outdoor": "Hormigón y Exterior",
          "Flooring & Surfaces": "Pisos y Superficies",
          "Guides": "Guías",
          "About": "Nosotros",
          "All 12 Tools": "12 Herramientas",
          "All 12 Calculators": "Las 12 Calculadoras",
          "Explore": "Explorar",
          "Guides & Tutorials": "Guías y Tutoriales",
          "About BuildMath.site": "Sobre BuildMath",
          "Contact Us": "Contacto",
          "Legal & Privacy": "Legal y Privacidad",
          "Privacy Policy": "Política de Privacidad",
          "Terms of Use": "Términos de Uso",
          "Estimate Disclaimer": "Aviso de Estimación",
          "Cookie Information": "Info de Cookies",
          "Cookie Preferences": "Preferencias de Cookies",
          "Built for international homeowners, DIYers, and contractors.": "Diseñado para propietarios, aficionados al bricolaje y contratistas.",
          "Your Privacy & Cookie Choices": "Tus opciones de privacidad y cookies",
          "Reject Non-Essential": "Rechazar no esenciales",
          "Accept All": "Aceptar todo",
          "Cookie & Analytics Preferences": "Preferencias de Cookies y Analítica",
          "Save Preferences": "Guardar preferencias",
          "BuildMath • Construction & DIY Calculators": "BuildMath • Calculadoras de Obra y Bricolaje",
          "Construction Calculators That Make": "Calculadoras de obra que hacen",
          "Every Project Easier.": "cada proyecto más fácil.",
          "Calculate materials, estimate quantities and plan your construction projects with free, practical and easy-to-use tools.": "Calcula materiales, estima cantidades y planifica tus proyectos con herramientas gratuitas, prácticas y precisas.",
          "Explore Calculators": "Explorar Calculadoras",
          "Explore Guides": "Explorar Guías",
          "Find Tool": "Buscar",
          "Quick jump:": "Acceso rápido:",
          "Tile": "Cerámica",
          "Paint": "Pintura",
          "Concrete": "Hormigón",
          "Cubic Yard": "Volumen m³ / yd³",
          "Live Quick Takeoff Studio": "Estudio Rápido de Metrado",
          "Imperial (ft)": "Imperial (pies)",
          "Metric (m)": "Métrico (m)",
          "Length": "Largo",
          "Width": "Ancho",
          "Tile Estimator": "Calc. Cerámica",
          "Flooring Boxes": "Cajas de Piso",
          "Concrete Slab": "Losa Hormigón",
          "Wall Paint": "Pintura Muros",
          "12 Trade-Tested Calculators": "12 Calculadoras de Obra Probadas",
          "Real-Time SVG Blueprint Previews": "Planos SVG Acotados en Vivo",
          "Imperial & Metric Dual Engine": "Motor Dual Imperial y Métrico",
          "Print, Share URL & Zero Sign-Up": "Imprimir, Compartir URL y Sin Registro",
          "Popular Construction Calculators": "Calculadoras más populares",
          "Start with the most frequently used material estimators for interior remodeling and concrete work.": "Empieza con las herramientas más usadas para remodelación interior y obras de hormigón.",
          "Browse All 12 Tools": "Ver las 12 herramientas",
          "Calculator Categories": "Categorías de Calculadoras",
          "Organized by trade and renovation stage so you can find every related tool and guide together.": "Organizadas por especialidad para reunir calculadoras y guías relacionadas.",
          "Explore Categories": "Explorar Categorías",
          "Explore Flooring & Surfaces": "Explorar Pisos y Superficies",
          "Explore Paint & Walls": "Explorar Pintura y Muros",
          "Explore Concrete & Outdoor": "Explorar Hormigón y Exterior",
          "Explore All 12 Construction Tools": "Explorar las 12 Herramientas de Obra",
          "Filter by trade category or keyword—every tool includes instant validation, Imperial/Metric units, and live SVG blueprints.": "Filtra por categoría o palabra clave: validación instantánea, unidades métricas/imperiales y plano SVG en vivo.",
          "Full Directory View": "Ver directorio completo",
          "All (12)": "Todas (12)",
          "Open Calculator": "Abrir calculadora",
          "Read Tutorial": "Leer guía",
          "Read Guide": "Leer guía",
          "How BuildMath Works & Why Builders Trust It": "Cómo funciona BuildMath y por qué los profesionales confían en él",
          "Engineered for field speed, formula transparency, and accurate material ordering.": "Diseñado para rapidez en obra, transparencia de fórmulas y pedidos sin faltantes.",
          "STEP 01": "PASO 01",
          "Select Your Tool & Units": "Elige herramienta y unidades",
          "Choose any calculator and switch seamlessly between Imperial (ft, in, yd³, gal) and Metric (m, cm, m³, L) with one tap.": "Selecciona la calculadora y alterna entre Imperial (ft, in, yd³, gal) y Métrico (m, cm, m³, L) con un toque.",
          "STEP 02": "PASO 02",
          "Preview Live Blueprint Math": "Visualiza el plano acotado en vivo",
          "Adjust length, width, thickness, openings, and preset waste factors while watching the scaled SVG blueprint and totals update live.": "Ajusta dimensiones, espesor, vanos y margen de desperdicio viendo el plano SVG y los totales al instante.",
          "STEP 03": "PASO 03",
          "Save, Print, or Share URL": "Guarda, imprime o comparte enlace",
          "Pin rooms into your multi-trade Job Takeoff List, estimate material cost, print clean reports, or copy a pre-filled link.": "Guarda ambientes en tu Lista de Obra, calcula el presupuesto, imprime reportes o comparte un enlace pre-cargado.",
          "DUAL UNITS": "DOBLE SISTEMA",
          "Native Imperial & Metric": "Imperial y Métrico nativos",
          "No manual conversion tables needed, plus a collapsible Feet & Inches Decimal Helper right inside each workbench.": "Sin tablas manuales, con conversor rápido de pies y pulgadas decimales integrado.",
          "PACKAGING MATH": "EMPAQUES",
          "Container & Waste Rounding": "Redondeo de cajas, bolsas y merma",
          "See net quantities beside cut-waste buffers and rounded retail cartons, bags, rolls, gallons, or cubic yards.": "Muestra área o volumen neto junto a desperdicio y envases enteros para comprar.",
          "TRANSPARENCY": "TRANSPARENCIA",
          "Visible Formulas & Limits": "Fórmulas visibles y límites claros",
          "Every calculator shows its exact equation, a worked example, and clear notes on field approximations.": "Cada herramienta incluye su fórmula matemática exacta, un ejemplo práctico y notas de obra.",
          "Educational Construction Guides": "Guías prácticas y tutoriales de obra",
          "Step-by-step measurement tutorials explaining waste factors, spread rates, concrete bag yield, and compaction.": "Guías paso a paso sobre merma de corte, rendimiento de pintura, sacos de concreto y compactación.",
          "All 16 Guides": "Las 16 guías",
          "Frequently Asked Questions": "Preguntas frecuentes",
          "Quick answers about measurement accuracy, waste percentages, and how BuildMath handles data.": "Respuestas rápidas sobre precisión, porcentajes de desperdicio y funcionamiento.",
          "Tile Calculator": "Calculadora de Azulejos / Cerámica",
          "Paint Calculator": "Calculadora de Pintura",
          "Flooring Calculator": "Calculadora de Pisos y Tarima",
          "Concrete Calculator": "Calculadora de Hormigón / Concreto",
          "Wallpaper Calculator": "Calculadora de Papel Tapiz",
          "Gravel Calculator": "Calculadora de Grava / Áridos",
          "Mulch Calculator": "Calculadora de Mantillo / Mulch",
          "Room Area Calculator": "Calculadora de Área de Habitación",
          "Square Feet to Square Meters Converter": "Conversor pies² a m²",
          "Cubic Yard Calculator": "Calculadora de Volumen (yd³ / m³)",
          "Siding Calculator": "Calculadora de Revestimiento Exterior",
          "Insulation Calculator": "Calculadora de Aislamiento Térmico",
          "Imperial (ft / in)": "Imperial (pies / pulg)",
          "Metric (m / cm)": "Métrico (m / cm)",
          "Imperial (sq ft → m²)": "Imperial (pies² → m²)",
          "Metric (m² → sq ft)": "Métrico (m² → pies²)",
          "Reset Defaults": "Restablecer",
          "Calculate Estimate": "Calcular estimación",
          "Estimated Materials": "Materiales estimados",
          "+ Save to Job": "+ Guardar en obra",
          "Copy Summary": "Copiar resumen",
          "Share Link": "Compartir enlace",
          "Print Report": "Imprimir",
          "Recommended Quantity": "Cantidad recomendada",
          "Optional Material Cost Estimator": "Estimador de costo (opcional)",
          "Unit Price ($ / € / £ per recommended unit)": "Precio unitario ($ / € / £ por unidad)",
          "Estimated Material Cost": "Costo estimado del material",
          "Saved Job Takeoff List": "Lista de Obra Guardada",
          "Copy All Items": "Copiar todo",
          "Clear List": "Vaciar lista",
          "Feet & Inches Quick Decimal Helper (ft' in\" → Decimal ft)": "Asistente Rápido Pies y Pulgadas → Pies decimales",
          "Feet": "Pies",
          "Inches": "Pulgadas",
          "Decimal Feet": "Pies decimales",
          "Copy ft": "Copiar ft",
          "Formula & Calculation Method": "Fórmula y Método de Cálculo",
          "Worked Practical Example": "Ejemplo Práctico Resuelto",
          "Practical Tips Before You Buy": "Consejos Prácticos Antes de Comprar",
          "Related Calculators": "Calculadoras Relacionadas",
          "Related Guides": "Guías Relacionadas",
          "Recommended Calculators": "Calculadoras Recomendadas",
          "In This Guide": "En esta guía",
          "Technical Notes & References": "Notas Técnicas y Referencias",
          "Area Length": "Largo del área",
          "Area Width": "Ancho del área",
          "Tile Length": "Largo del azulejo",
          "Tile Width": "Ancho del azulejo",
          "Grout Joint": "Junta / Boquilla",
          "Tiles per Box / Carton": "Piezas por caja",
          "Waste Margin": "Margen de desperdicio",
          "Room Length": "Largo de habitación",
          "Room Width": "Ancho de habitación",
          "Wall Height": "Altura del muro",
          "Number of Coats": "Número de manos",
          "Spread Rate per Container": "Rendimiento por envase",
          "Standard Doors": "Puertas estándar",
          "Standard Windows": "Ventanas estándar",
          "Other Deduction": "Otra deducción",
          "Coverage per Carton / Box": "Cobertura por caja",
          "Waste Allowance": "Desperdicio / Merma (%)",
          "Pour Shape": "Geometría de vaciado",
          "Quantity": "Cantidad",
          "Slab Depth / Thickness": "Espesor de losa",
          "Column Diameter": "Diámetro de columna",
          "Column Height / Depth": "Altura / Profundidad",
          "Pre-Mixed Bag Size": "Peso del saco / bolsa",
          "Spillage / Subgrade Margin": "Margen de pérdida / base",
          "Total Wall Width": "Ancho total de paredes",
          "Door / Window Width Deduction": "Deducción ancho puertas/ventanas",
          "Roll Width": "Ancho del rollo",
          "Roll Length": "Largo del rollo",
          "Pattern Repeat": "Case / Repetición de diseño",
          "Top & Bottom Trim Allowance": "Margen superior e inferior",
          "Layer Depth": "Espesor de capa",
          "Aggregate Type (Bulk Density)": "Tipo de árido (densidad)",
          "Compaction & Grade Margin": "Margen de compactación",
          "Bed Length": "Largo del cantero / área",
          "Bed Width": "Ancho del cantero / área",
          "Mulch Depth": "Espesor de mantillo",
          "Bag Size (for bagged orders)": "Tamaño del saco",
          "Deduction Area (Islands, Hearths, Cutouts)": "Área a descontar (islas, huecos)",
          "Area Value to Convert": "Superficie a convertir",
          "Shape": "Forma",
          "Diameter": "Diámetro",
          "Depth / Height": "Profundidad / Altura",
          "Depth Unit": "Unidad de espesor",
          "Buffer / Margin": "Margen adicional",
          "Total Rectangular Wall Width": "Ancho total fachadas rect.",
          "Wall Height (Eave Height)": "Altura de fachada",
          "Number of Gables": "Número de hastiales / frontones",
          "Gable Base Width": "Ancho base del hastial",
          "Gable Peak Height": "Altura pico del hastial",
          "Exterior Doors": "Puertas exteriores",
          "Windows": "Ventanas",
          "Coverage per Box / Carton": "Cobertura por caja",
          "Cut Waste Margin": "Desperdicio de corte",
          "Wall or Attic Length": "Largo de muro o ático",
          "Wall Height or Attic Width": "Alto de muro o ancho ático",
          "Stud / Joist Spacing": "Separación entre montantes",
          "Coverage per Pack / Roll": "Cobertura por paquete / rollo",
          "Openings / Framing Deduction": "Deducción vanos / estructura",
          "Cut & Fit Margin": "Margen de ajuste",
          "0%": "0%",
          "10% Straight": "10% Recto",
          "15% Diagonal": "15% Diagonal",
          "20% Pattern": "20% Diseño",
          "1 Coat": "1 mano",
          "2 Coats": "2 manos",
          "3 Coats": "3 manos",
          "10% Standard": "10% Estándar",
          "15% Heavy Base": "15% Base compacta",
          "4\" / 10cm Patio": "4\" / 10cm Patio",
          "5\" / 12.5cm Slab": "5\" / 12.5cm Losa",
          "6\" / 15cm Drive": "6\" / 15cm Entrada",
          "Net Volume": "Volumen neto",
          "Total With Margin": "Total con margen",
          "Pre-Mixed Bags": "Sacos premezclados",
          "Delivery Guidance": "Guía de entrega",
          "Cubic Yards": "Yardas cúbicas (yd³)",
          "Cubic Feet": "Pies cúbicos (ft³)",
          "Cubic Meters": "Metros cúbicos (m³)",
          "Volume in Liters": "Volumen en litros",
          "Net Floor Area": "Área neta de piso",
          "Area With Waste": "Área con desperdicio",
          "Cartons to Order": "Cajas a pedir",
          "Purchased Coverage": "Cobertura comprada",
          "Volume (Cubic Yards)": "Volumen (yd³)",
          "Volume (Metric)": "Volumen (m³)",
          "Weight (US Tons)": "Peso (toneladas US)",
          "Weight (Metric)": "Peso (toneladas métricas)",
          "Net Area": "Área neta",
          "Packs / Rolls Needed": "Paquetes / Rollos",
          "Est. Framing Bays": "Espacios entre vigas est.",
          "Bulk Volume (yd³ / ft³)": "Volumen a granel (yd³ / ft³)",
          "Metric Volume": "Volumen métrico",
          "Bags Required": "Bolsas requeridas",
          "Garden Bed Area": "Área de jardín",
          "Gross Surface Area": "Área bruta total",
          "Opening Deductions": "Deducción de aberturas",
          "Net Paintable Area": "Área neta a pintar",
          "Total Area (All Coats)": "Área total (todas manos)",
          "Total Square Feet": "Total pies cuadrados",
          "Total Square Meters": "Total metros cuadrados",
          "Total Square Yards": "Total yardas cuadradas",
          "Zone Breakdown": "Desglose por zonas",
          "Gross Wall + Gables": "Muros + hastiales brutos",
          "Net Siding Area": "Área neta de revestimiento",
          "Total With Waste": "Total con merma",
          "Square Feet": "Pies cuadrados",
          "Square Meters": "Metros cuadrados",
          "Square Yards": "Yardas cuadradas",
          "Square Inches / Acres": "Pulgadas² / Acres",
          "Net Surface Area": "Área neta de superficie",
          "Boxes Required": "Cajas requeridas",
          "Extra Tiles in Cartons": "Piezas extra en cajas",
          "Vertical Strips Needed": "Tiras verticales",
          "Drops Per Roll": "Tiras por rollo",
          "Net Wall Area": "Área neta de pared",
          "Recommended Extra": "Reserva recomendada",
          "Typical: 1/8\" (0.125) or 3 mm": "Típico: 1/8\" (0,125) o 3 mm",
          "10% grid, 15% diagonal/herringbone": "10% recto, 15% diagonal o espiga",
          "Typical interior latex: 350 sq ft/gal (8.6 m²/L)": "Látex interior típico: ~8.6–10 m²/L (350 pies²/gal)",
          "Deducts 21 sq ft (1.95 m²) each": "Descuenta 1.95 m² (21 pies²) por puerta",
          "Deducts 15 sq ft (1.40 m²) each": "Descuenta 1.40 m² (15 pies²) por ventana",
          "Printed on packaging (often 18–25 sq ft / 1.7–2.3 m²)": "Impreso en caja (usualmente 1.7–2.3 m²)",
          "10% standard rooms, 15% angled layouts": "10% habitaciones rectas, 15% diagonales",
          "5%–10% recommended for uneven grade": "5%–10% recomendado por desnivel",
          "Sum of wall lengths to paper": "Suma del ancho de muros a empapelar",
          "Standard US/Euro: 20.5 in (52 cm)": "Estándar Euro/US: 52–53 cm (20.5 pulg)",
          "Standard double roll: 33 ft (10.05 m)": "Rollo doble estándar: 10.05 m (33 pies)",
          "0 for solid/random match; check roll label": "0 para diseño liso/libre; revisar etiqueta",
          "10%–15% for plate-compacted subbases": "10%–15% para sub-base compactada",
          "2–3 in (5–7.5 cm) typical": "5 a 7.5 cm (2–3 pulg) recomendado",
          "Switch between Imperial (sq ft → m²) and Metric (m² → sq ft) above.": "Cambia entre Imperial (pies² → m²) y Métrico (m² → pies²) arriba.",
          "Deducts 20 sq ft (1.86 m²) each": "Descuenta 1.86 m² (20 pies²) por puerta",
          "Deducts 15 sq ft (1.39 m²) each": "Descuenta 1.39 m² (15 pies²) por ventana",
          "100 sq ft = 1 siding square (9.29 m²)": "9.29 m² = 1 cuadrado de siding (100 pies²)",
          "Check bag label (commonly 32–49 sq ft / 3–4.5 m²)": "Revisa etiqueta del paquete (3–4.5 m²)",
          "0% for open attics; ~10%–15% for windowed walls": "0% áticos abiertos; ~10%–15% muros con ventanas",
          "Adjust measurements to update live.": "Ajusta las medidas para actualizar en vivo.",
          "Planning estimate only: actual quantities vary with site conditions, cut patterns, and product packaging. Verify manufacturer coverage before purchasing.": "Solo estimación de planificación: las cantidades reales varían según cortes y condiciones de obra. Verifica el rendimiento del fabricante antes de comprar.",
          "Are BuildMath calculators free to use for commercial contractors and DIY homeowners?": "¿Las calculadoras de BuildMath son gratuitas para contratistas y propietarios?",
          "Yes. Every calculator and measurement guide on BuildMath.site is completely free to use with no account, login, or subscription required.": "Sí. Todas las calculadoras y guías de BuildMath.site son totalmente gratuitas, sin cuenta ni suscripción.",
          "Can I switch between feet/inches and metric meters/centimeters?": "¿Puedo alternar entre pies/pulgadas y metros/centímetros?",
          "Yes. Every tool includes an instant Imperial and Metric unit switcher at the top of the workbench, along with a collapsible feet-and-inches decimal helper for tape-measure conversions.": "Sí. Cada herramienta incluye un selector instantáneo Imperial/Métrico y un conversor decimal de pies y pulgadas.",
          "Why do the calculators include waste percentages and round up container counts?": "¿Por qué se incluye desperdicio y se redondean los envases?",
          "Real construction installs incur perimeter cuts, diagonal scrap, pattern repeats, and irregular subgrades. BuildMath lets you configure the waste percentage and rounds material units up to whole boxes, cans, bags, or bundles so you are less likely to run short mid-project.": "Los cortes perimetrales, diseños y desniveles generan merma. BuildMath añade el desperdicio y redondea a cajas, sacos o botes enteros.",
          "Should I rely solely on these estimates when ordering structural materials?": "¿Debo basarme solo en estas estimaciones para pedidos estructurales?",
          "Use BuildMath results for practical planning and budgeting, then confirm final quantities against manufacturer coverage labels, structural drawings, and local building codes before placing bulk orders.": "Usa BuildMath para planificar y presupuestar, y confirma las cantidades finales con fichas técnicas, planos y normativa local.",
          "Search calculators (e.g., tile, concrete, paint, cubic yard)...": "Buscar calculadora (cerámica, concreto, pintura, m³)...",
          "Filter by material or unit...": "Filtrar por material o unidad...",
          "Filter tools on homepage": "Filtrar herramientas",
          "Search tutorials...": "Buscar guías...",
          "e.g. 42.50": "ej. 42.50",
          "All": "Todos",
          "Imperial & Metric": "Imperial y Métrico",
          "Bidirectional": "Bidireccional",
          "Math": "Cálculo",
          "Search calculators": "Buscar calculadoras",
          "All rights reserved.": "Todos los derechos reservados.",
          "Cookie & Privacy Preferences": "Preferencias de cookies y privacidad",
          "Manage Privacy Preferences": "Gestionar preferencias de privacidad",
          "Read our Cookie Policy": "Leer nuestra Política de Cookies",
          "Manage Preferences": "Gestionar preferencias",
          "Close": "Cerrar",
          "Essential Storage": "Almacenamiento esencial",
          "Required to store your privacy decision and basic site usability.": "Necesario para guardar su elección de privacidad y el uso básico del sitio.",
          "Analytics (Google Analytics 4)": "Analítica (Google Analytics 4)",
          "Helps measure aggregate page usefulness when GA4 is configured.": "Ayuda a medir la utilidad agregada cuando GA4 está configurado.",
          "Advertising (Google AdSense)": "Publicidad (Google AdSense)",
          "Controls personalized advertising preferences when AdSense is enabled.": "Controla las preferencias de anuncios personalizados cuando AdSense está activo.",
          "Choose which optional technologies BuildMath.site may load. Calculators work identically regardless of your selection.": "Elija qué tecnologías opcionales puede cargar BuildMath.site. Las calculadoras funcionan igual sin importar su selección.",
          "BuildMath.site uses essential browser storage to remember your consent choice and unit preferences. Optional analytics and advertising remain disabled unless you allow them.": "BuildMath.site utiliza almacenamiento esencial del navegador para recordar su consentimiento y unidades. La analítica y publicidad opcionales permanecen desactivadas salvo autorización.",
          "All material calculations are planning estimates. Always verify manufacturer coverage specifications and local building codes before purchasing.": "Todos los cálculos de materiales son estimaciones de planificación. Verifique siempre las fichas del fabricante y la normativa local antes de comprar.",
          "Room Zones": "Zonas de la habitación",
          "+ Add Zone": "+ Añadir zona",
          "Remove": "Eliminar",
          "Advertisement": "Publicidad",
          "How to Measure a Room Accurately for Flooring, Tile, and Paint": "Cómo medir una habitación con precisión para pisos, cerámica y pintura",
          "Understanding Tile Waste Factors by Layout Pattern": "Factores de desperdicio en cerámica según el patrón de colocación",
          "How Much Paint Do I Need? Coverage Math, Coats, and Surface Porosity": "¿Cuánta pintura necesito? Rendimiento, manos y porosidad",
          "Calculating Concrete Bags for a Slab: Volume, Yield, and Mixing Margins": "Calcular bolsas de hormigón para una losa: volumen, rendimiento y margen",
          "Wallpaper Pattern Repeat Explained: Straight Match vs. Drop Match Math": "Case del papel pintado explicado: case recto vs. case salteado",
          "Gravel Depth, Compaction Ratios, and Tonnage Estimates for Driveways": "Espesor de grava, compactación y tonelaje para accesos y caminos",
          "Calculate tile boxes, hardwood or vinyl planks, multi-zone room square footage, and exact metric-imperial area conversions.": "Calcule cajas de cerámica, tarima o vinilo, áreas multi-zona y conversiones métricas e imperiales exactas.",
          "Estimate interior and exterior paint gallons or liters, wallpaper rolls with pattern repeats, house siding panels, and wall or attic insulation.": "Estime litros o galones de pintura, rollos de papel pintado con case, revestimiento exterior y aislamiento.",
          "Plan concrete slabs, footings, and bag counts alongside crushed gravel, garden mulch, and bulk cubic yard or cubic meter deliveries.": "Planifique losas de concreto, zapatas y sacos junto con grava triturada, mantillo y entregas en m³ o yd³.",
          "Calculate total tiles, box quantities, and net area with customizable waste factors for floors and walls.": "Calcule el total de azulejos, cajas necesarias y área neta con factores de desperdicio configurables.",
          "Estimate gallons or liters of paint for walls and ceilings with multiple coats and door or window deductions.": "Estime litros o galones de pintura para paredes y techos con múltiples manos y descuento de aberturas.",
          "Determine hardwood, laminate, or vinyl plank area, wastage allowance, and number of cartons needed.": "Determine el área de madera, laminado o vinilo, el margen de corte y las cajas necesarias.",
          "Calculate cubic yards, cubic meters, and pre-mixed bag counts (40, 50, 60, 80 lb or 20, 25 kg) for slabs, footings, and columns.": "Calcule metros cúbicos, yardas cúbicas y sacos premezclados (20, 25 kg o 40–80 lb) para losas y columnas.",
          "Estimate wallpaper rolls based on wall perimeter, ceiling height, roll dimensions, and pattern repeat.": "Estime rollos de papel pintado según perímetro, altura, tamaño del rollo y repetición del dibujo.",
          "Compute crushed stone, pea gravel, and driveway base volume in cubic yards, cubic meters, tons, and metric tonnes.": "Calcule volumen y peso en toneladas métricas y estadounidenses para grava y bases de acceso.",
          "Find how many cubic yards, cubic meters, or 2 cu ft / 50 L bags of mulch your garden beds need.": "Calcule cuántas yardas cúbicas, metros cúbicos o bolsas de 50 L / 2 pi³ de mantillo necesita su jardín.",
          "Calculate total square footage and square meters for rectangular, L-shaped, or multi-section rooms.": "Calcule el área total en pies cuadrados y metros cuadrados para habitaciones en L o multi-zona.",
          "Convert accurately between square feet (sq ft) and square meters (m²), plus quick reference steps.": "Convierta con precisión entre pies cuadrados (sq ft) y metros cuadrados (m²) con referencias rápidas.",
          "Calculate bulk volume in cubic yards, cubic feet, and cubic meters for rectangular or circular excavations and fills.": "Calcule volumen a granel en yardas cúbicas, pies cúbicos y metros cúbicos para excavaciones o rellenos.",
          "Estimate exterior wall and gable siding area in roofing/siding squares (100 sq ft) or m², with opening deductions.": "Estime el área exterior de revestimiento con hastiales y deducciones en m² o cuadrados (100 pies²).",
          "Estimate fiberglass or mineral wool batts, rolls, or loose-fill bags by wall/attic area and framing spacing.": "Estime paquetes o rollos de aislante y bolsas según el área y separación de montantes.",
          "Estimate total tiles, boxes to buy, and spare pieces with grout-joint and pattern waste allowances.": "Estime azulejos totales, cajas a comprar y piezas extra con juntas y desperdicio por patrón.",
          "Estimate paint volume in US gallons and liters across multiple coats while subtracting doors and windows.": "Estime volumen de pintura en galones EE. UU. y litros en varias manos descontando puertas y ventanas.",
          "Estimate net floor area, wastage margin, and total cartons needed for hardwood, laminate, or vinyl plank.": "Estime área neta de piso, margen de desperdicio y cajas totales para madera, laminado o vinilo.",
          "Estimate concrete volume in cubic yards or cubic meters and see exact bag counts for slabs, footings, and columns.": "Estime volumen de hormigón en m³ o yd³ y vea el conteo exacto de sacos para losas y columnas.",
          "Compute vertical drops and whole wallpaper rolls while factoring in pattern repeats and trimming margins.": "Calcule tiras verticales y rollos enteros incluyendo repeticiones de patrón y margen de recorte.",
          "Calculate loose volume and approximate weight in US tons and metric tonnes for driveways, patios, and drainage trenches.": "Calcule volumen suelto y peso aproximado en toneladas métricas y estadounidenses para accesos y drenajes.",
          "Estimate bulk cubic yards, cubic meters, and individual bags needed to refresh landscaping beds.": "Estime yardas cúbicas, metros cúbicos y sacos necesarios para renovar canteros y jardines.",
          "Add multiple rectangular zones for L-shaped rooms, alcoves, and hallways, plus optional area deductions.": "Agregue múltiples zonas rectangulares para habitaciones en L, nichos y pasillos con deducciones.",
          "Instant bidirectional conversion between square feet (sq ft) and square meters (m²) using the exact international standard.": "Conversión bidireccional instantánea entre pies cuadrados (sq ft) y metros cuadrados (m²) con el estándar internacional exacto.",
          "Convert length, width, and depth (or circular diameter) into cubic yards, cubic feet, and cubic meters.": "Convierta largo, ancho y profundidad (o diámetro circular) a yardas cúbicas, pies cúbicos y metros cúbicos.",
          "Calculate net exterior facade area including triangular gable peaks, door/window deductions, and siding squares.": "Calcule el área neta de fachada exterior incluyendo hastiales triangulares y descuento de aberturas.",
          "Estimate fiberglass or mineral wool batts, rolls, and framing bays for walls, ceilings, and attics.": "Estime paneles o rollos aislantes y espacios entre vigas para muros, techos y áticos.",
          "Rectangular Slab / Footing": "Losa rectangular / Zapata",
          "Round Column / Post Hole": "Columna circular / Hoyo para poste",
          "80 lb bag (0.60 cu ft)": "Saco de 80 lb (0,60 pies³)",
          "60 lb bag (0.45 cu ft)": "Saco de 60 lb (0,45 pies³)",
          "50 lb bag (0.375 cu ft)": "Saco de 50 lb (0,375 pies³)",
          "40 lb bag (0.30 cu ft)": "Saco de 40 lb (0,30 pies³)",
          "25 kg bag (~0.0125 m³)": "Saco de 25 kg (~0,0125 m³)",
          "20 kg bag (~0.010 m³)": "Saco de 20 kg (~0,010 m³)",
          "Crushed Limestone / Driveway Base (~1.40 tons/yd³)": "Caliza triturada / Base vial (~1,40 t/yd³)",
          "Pea Gravel / River Rock (~1.35 tons/yd³)": "Gravilla de río / Canto rodado (~1,35 t/yd³)",
          "Decomposed Granite / Dense Fines (~1.50 tons/yd³)": "Granito descompuesto / Finos densos (~1,50 t/yd³)",
          "2 cu ft bag (56.6 L)": "Saco de 2 pies³ (56,6 L)",
          "3 cu ft bag (85.0 L)": "Saco de 3 pies³ (85,0 L)",
          "50 L bag": "Saco de 50 L",
          "70 L bag": "Saco de 70 L",
          "Rectangular Box / Bed": "Caja rectangular / Cantero",
          "Circular Area / Cylinder": "Área circular / Cilindro",
          "Inches (in)": "Pulgadas (in)",
          "Feet (ft)": "Pies (ft)",
          "Centimeters (cm)": "Centímetros (cm)",
          "Meters (m)": "Metros (m)",
          "16 in on center (~400 mm)": "16 pulg entre centros (~400 mm)",
          "24 in on center (~600 mm)": "24 pulg entre centros (~600 mm)",
          "8×6 Bath": "Baño 8×6",
          "12×10 Room": "Habitación 12×10",
          "18×14 Living": "Salón 18×14",
          "16×12 Patio": "Patio 16×12",
          "Zero sign-up or paywalls": "Sin registro ni suscripción",
          "Real-Time SVG Blueprints": "Planos SVG en tiempo real",
          "Live visual cut & pour scale": "Escala visual de corte y vertido",
          "Imperial & Metric Engine": "Motor Imperial y Métrico",
          "Instant ft/in ↔ m/cm conversion": "Conversión instantánea ft/in ↔ m/cm",
          "Print, Share URL & Takeoff": "Imprimir, compartir y lista",
          "Save multi-room project lists": "Guarde listas multi-estancia",
          "Saved Project List": "Lista de proyecto guardada",
          "Open Workbench": "Abrir calculadora",
          "4 tools": "4 herramientas",
          "Room Area": "Área de sala",
          "sq ft ↔ m²": "pies² ↔ m²",
          "Wallpaper": "Papel pintado",
          "Siding": "Revestimiento",
          "Insulation": "Aislamiento",
          "Gravel": "Grava",
          "Mulch": "Mantillo",
          "Tiles · Boxes · Waste %": "Azulejos · Cajas · Desperdicio %",
          "Gallons / L · Coats · Openings": "Galones / L · Manos · Aberturas",
          "Planks · Cartons · Allowance": "Tablas · Cajas · Margen",
          "yd³ / m³ · Pre-Mixed Bags": "yd³ / m³ · Sacos premezclados",
          "Rolls · Drops · Repeat Math": "Rollos · Tiras · Case",
          "yd³ / m³ · US Tons / Tonnes": "yd³ / m³ · Toneladas EE. UU./t",
          "yd³ / m³ · 2 ft³ / 50 L Bags": "yd³ / m³ · Sacos 2 pi³ / 50 L",
          "Multi-Zone sq ft & m²": "Multi-zona pies² y m²",
          "Exact sq ft ↔ m² · Acres": "Exacto pies² ↔ m² · Acres",
          "yd³ · ft³ · m³ · Liters": "yd³ · pies³ · m³ · Litros",
          "Wall + Gables · Squares": "Muros + Hastiales · Cuadrados",
          "Batts / Rolls · Stud Bays": "Paneles / Rollos · Montantes",
          "Quick Jobsite Conversion Reference": "Referencia rápida de conversión en obra",
          "Open Unit Converter →": "Abrir conversor →",
          "0.7646 m³ bulk volume": "0,7646 m³ volumen a granel",
          "10.764 sq ft per m²": "10,764 pies² por m²",
          "~45 bags per cubic yard": "~45 sacos por yarda cúbica",
          "9.29 m² siding / roofing": "9,29 m² revestimiento / techo",
          "How Deep Should Mulch Be? Seasonal Coverage and Bag vs. Bulk Math": "¿Qué espesor debe tener el mantillo? Rendimiento en sacos vs granel",
          "Flooring Expansion Gaps, Direction, and Waste Allowance Explained": "Juntas de dilatación, sentido de tablas y margen de desperdicio",
          "Estimating Exterior Siding Including Gable Triangles and Window Openings": "Estimar revestimiento exterior con hastiales y aberturas",
          "Home Insulation Coverage, Framing Spacing, and R-Value Basics": "Cobertura de aislamiento, distancia entre montantes y valor R",
          "Imperial vs. Metric Home Improvement Conversions: A Practical Field Reference": "Conversiones Imperial vs Métrico para obra: referencia práctica",
          "When and How to Deduct Doors and Windows in Wall Material Estimates": "Cuándo y cómo descontar puertas y ventanas en muros",
          "Bulk Delivery vs. Bagged Materials: Cost and Volume Comparison": "Entrega a granel vs sacos: comparación de costo y volumen",
          "Preparing Clean Material Takeoffs for Multi-Room Renovations": "Preparar listas de materiales multi-estancia sin errores",
          "7 Common DIY Measurement Mistakes That Cause Material Shortages": "7 errores comunes de medición que causan falta de material",
          "Subbase and Drainage Layer Calculations for Patios and Pavers": "Cálculo de subbase y drenaje para patios y adoquines",
          "Currency": "Moneda",
          "Unit Price per Recommended Unit": "Precio por unidad recomendada",
          "Copy ft": "Copiar ft",
          "Quick-Reference Material Chart": "Tabla rápida de referencia",
          "Common Estimating Mistakes": "Errores comunes de cálculo",
          "Use Area In Another Calculator": "Usar esta área en otra calculadora",
          "Apply to Tile": "Aplicar a Cerámica",
          "Apply to Flooring": "Aplicar a Pisos",
          "Apply to Insulation": "Aplicar a Aislamiento",
          "Export CSV": "Exportar CSV",
          "Browse All 16 Topic Guides": "Explorar las 16 guías prácticas",
          "Popular Project Size Presets": "Tamaños de proyecto populares"
    },
    ar: {
          "Skip to main content": "تخطَّ إلى المحتوى الرئيسي",
          "Measure Smarter. Build Better.": "قِس بذكاء. ابنِ بإتقان.",
          "Menu": "القائمة",
          "Home": "الرئيسية",
          "Calculators": "الحاسبات",
          "Flooring": "الأرضيات",
          "Paint & Walls": "الدهان والجدران",
          "Concrete & Outdoor": "الخرسانة والخارجي",
          "Flooring & Surfaces": "الأرضيات والأسطح",
          "Guides": "الأدلة",
          "About": "حول",
          "All 12 Tools": "جميع الأدوات (12)",
          "All 12 Calculators": "جميع الحاسبات الـ 12",
          "Explore": "استكشاف",
          "Guides & Tutorials": "الأدلة والشروحات",
          "About BuildMath.site": "عن BuildMath.site",
          "Contact Us": "اتصل بنا",
          "Legal & Privacy": "الشروط والخصوصية",
          "Privacy Policy": "سياسة الخصوصية",
          "Terms of Use": "شروط الاستخدام",
          "Estimate Disclaimer": "إخلاء مسؤولية التقديرات",
          "Cookie Information": "معلومات ملفات الارتباط",
          "Cookie Preferences": "تفضيلات الخصوصية",
          "Built for international homeowners, DIYers, and contractors.": "مصمم لأصحاب المنازل والهواة والمقاولين حول العالم.",
          "Your Privacy & Cookie Choices": "خيارات الخصوصية وملفات الارتباط",
          "Reject Non-Essential": "رفض غير الضروري",
          "Accept All": "قبول الكل",
          "Cookie & Analytics Preferences": "تفضيلات ملفات الارتباط والتحليلات",
          "Save Preferences": "حفظ التفضيلات",
          "BuildMath • Construction & DIY Calculators": "BuildMath • حاسبات البناء والترميم",
          "Construction Calculators That Make": "حاسبات البناء التي تجعل",
          "Every Project Easier.": "كل مشروع أسهل.",
          "Calculate materials, estimate quantities and plan your construction projects with free, practical and easy-to-use tools.": "احسب المواد وقدّر الكميات وخطط لمشاريع البناء والترميم بأدوات مجانية وعملية وسهلة الاستخدام.",
          "Explore Calculators": "استكشف الحاسبات",
          "Explore Guides": "تصفح الأدلة",
          "Find Tool": "ابحث عن أداة",
          "Quick jump:": "وصول سريع:",
          "Tile": "البلاط",
          "Paint": "الدهان",
          "Concrete": "الخرسانة",
          "Cubic Yard": "ياردة مكعبة",
          "Live Quick Takeoff Studio": "استوديو القياس السريع المباشر",
          "Imperial (ft)": "إمبراطوري (قدم)",
          "Metric (m)": "متري (متر)",
          "Length": "الطول",
          "Width": "العرض",
          "Tile Estimator": "تقدير البلاط",
          "Flooring Boxes": "صناديق الأرضيات",
          "Concrete Slab": "بلاطة خرسانية",
          "Wall Paint": "دهان الجدران",
          "12 Trade-Tested Calculators": "12 حاسبة هندسية مجرّبة",
          "Real-Time SVG Blueprint Previews": "معاينة مخطط SVG فورية",
          "Imperial & Metric Dual Engine": "محرك وحدات متري وإمبراطوري",
          "Print, Share URL & Zero Sign-Up": "طباعة ومشاركة رابط بدون تسجيل",
          "Popular Construction Calculators": "أشهر حاسبات البناء",
          "Start with the most frequently used material estimators for interior remodeling and concrete work.": "ابدأ بأكثر أدوات تقدير المواد استخداماً لأعمال التجديد الداخلي والخرسانة.",
          "Browse All 12 Tools": "عرض جميع الأدوات الـ 12",
          "Calculator Categories": "فئات الحاسبات",
          "Organized by trade and renovation stage so you can find every related tool and guide together.": "منظمة حسب التخصص ومرحلة البناء للوصول السريع إلى كل أداة وشرح مرتبط بها.",
          "Explore Categories": "استكشف الفئات",
          "Explore Flooring & Surfaces": "استكشف الأرضيات والأسطح",
          "Explore Paint & Walls": "استكشف الدهان والجدران",
          "Explore Concrete & Outdoor": "استكشف الخرسانة والأعمال الخارجية",
          "Explore All 12 Construction Tools": "استكشف جميع أدوات البناء الـ 12",
          "Filter by trade category or keyword—every tool includes instant validation, Imperial/Metric units, and live SVG blueprints.": "صفِّ حسب الفئة أو الكلمة المفتاحية — كل أداة تدعم التحقق الفوري والوحدات المترية والإمبراطورية ومخطط SVG المباشر.",
          "Full Directory View": "عرض الدليل الكامل",
          "All (12)": "الكل (12)",
          "All": "الكل",
          "Open Calculator": "افتح الحاسبة",
          "Read Tutorial": "اقرأ الشرح",
          "Read Guide": "اقرأ الدليل",
          "How BuildMath Works & Why Builders Trust It": "كيف يعمل BuildMath ولماذا يثق به المحترفون",
          "Engineered for field speed, formula transparency, and accurate material ordering.": "مصمم لسرعة التنفيذ في الموقع وشفافية المعادلات ودقة طلب المواد.",
          "STEP 01": "الخطوة 01",
          "Select Your Tool & Units": "اختر الأداة ونظام الوحدات",
          "Choose any calculator and switch seamlessly between Imperial (ft, in, yd³, gal) and Metric (m, cm, m³, L) with one tap.": "اختر أي حاسبة وبدّل بسلاسة بين النظام الإمبراطوري (ft, in, yd³, gal) والمتري (m, cm, m³, L) بنقرة واحدة.",
          "STEP 02": "الخطوة 02",
          "Preview Live Blueprint Math": "معاينة المخطط والحساب المباشر",
          "Adjust length, width, thickness, openings, and preset waste factors while watching the scaled SVG blueprint and totals update live.": "عدّل الطول والعرض والسماكة والفتحات ونسبة الهدر وشاهد المخطط الهندسي والكميات تتحدّث فوراً.",
          "STEP 03": "الخطوة 03",
          "Save, Print, or Share URL": "احفظ أو اطبع أو شارك الرابط",
          "Pin rooms into your multi-trade Job Takeoff List, estimate material cost, print clean reports, or copy a pre-filled link.": "أضف الغرف إلى قائمة حصر الكميات، قدّر التكلفة، اطبع تقريراً منظماً أو انسخ رابطاً بالقياسات.",
          "DUAL UNITS": "وحدات مزدوجة",
          "Native Imperial & Metric": "دعم متكامل للمتري والإمبراطوري",
          "No manual conversion tables needed, plus a collapsible Feet & Inches Decimal Helper right inside each workbench.": "لا حاجة لجداول التحويل اليدوية، مع محول مدمج للقدم والبوصة العشرية داخل كل حاسبة.",
          "PACKAGING MATH": "حساب العبوات",
          "Container & Waste Rounding": "تقريب العبوات ونسبة الهدر",
          "See net quantities beside cut-waste buffers and rounded retail cartons, bags, rolls, gallons, or cubic yards.": "شاهد الكمية الصافية إلى جانب هامش القص والهدر وعدد الصناديق أو الأكياس أو اللفات الكاملة.",
          "TRANSPARENCY": "الشفافية الهندسية",
          "Visible Formulas & Limits": "معادلات وحدود واضحة",
          "Every calculator shows its exact equation, a worked example, and clear notes on field approximations.": "تعرض كل حاسبة المعادلة الدقيقة ومثالاً تطبيقياً وملاحظات واضحة حول التقديرات الميدانية.",
          "Educational Construction Guides": "أدلة البناء والقياس التعليمية",
          "Step-by-step measurement tutorials explaining waste factors, spread rates, concrete bag yield, and compaction.": "شروحات خطوة بخطوة تشرح نسب الهدر ومعدلات التغطية وإنتاجية أكياس الخرسانة والدمك.",
          "All 16 Guides": "جميع الأدلة الـ 16",
          "Frequently Asked Questions": "الأسئلة الشائعة",
          "Quick answers about measurement accuracy, waste percentages, and how BuildMath handles data.": "إجابات سريعة حول دقة القياس ونسب الهدر وكيفية تعامل BuildMath مع البيانات.",
          "Tile Calculator": "حاسبة البلاط",
          "Paint Calculator": "حاسبة الدهان",
          "Flooring Calculator": "حاسبة الأرضيات",
          "Concrete Calculator": "حاسبة الخرسانة",
          "Wallpaper Calculator": "حاسبة ورق الجدران",
          "Gravel Calculator": "حاسبة الحصى والبحص",
          "Mulch Calculator": "حاسبة النشارة والتربة",
          "Room Area Calculator": "حاسبة مساحة الغرف",
          "Square Feet to Square Meters Converter": "محول القدم المربع إلى المتر المربع",
          "Cubic Yard Calculator": "حاسبة الحجم والمتر المكعب",
          "Siding Calculator": "حاسبة تكسية الواجهات",
          "Insulation Calculator": "حاسبة العزل الحراري",
          "Imperial (ft / in)": "إمبراطوري (ft / in)",
          "Metric (m / cm)": "متري (m / cm)",
          "Imperial (sq ft → m²)": "إمبراطوري (sq ft → m²)",
          "Metric (m² → sq ft)": "متري (m² → sq ft)",
          "Imperial & Metric": "متري وإمبراطوري",
          "Bidirectional": "ثنائي الاتجاه",
          "Math": "حسابات",
          "Search calculators": "ابحث عن حاسبة",
          "Reset Defaults": "إعادة التعيين",
          "Calculate Estimate": "احسب التقدير",
          "Estimated Materials": "الكميات المقدّرة",
          "+ Save to Job": "+ أضف للمشروع",
          "Copy Summary": "نسخ الملخص",
          "Share Link": "مشاركة الرابط",
          "Print Report": "طباعة التقرير",
          "Recommended Quantity": "الكمية الموصى بطلبها",
          "Optional Material Cost Estimator": "حاسبة التكلفة التقديرية (اختياري)",
          "Unit Price ($ / € / £ per recommended unit)": "سعر الوحدة (لكل عبوة أو وحدة موصى بها)",
          "Estimated Material Cost": "التكلفة التقديرية للمواد",
          "Saved Job Takeoff List": "قائمة حصر كميات المشروع",
          "Copy All Items": "نسخ جميع العناصر",
          "Clear List": "مسح القائمة",
          "Feet": "قدم (ft)",
          "Inches": "بوصة (in)",
          "Decimal Feet": "قدم عشري",
          "Copy ft": "نسخ ft",
          "Feet & Inches Quick Decimal Helper (ft' in\" → Decimal ft)": "محول القدم والبوصة العشري السريع (ft' in\" → Decimal ft)",
          "4\" / 10cm Patio": "بلاطة 4 بوصة / 10 سم",
          "5\" / 12.5cm Slab": "بلاطة 5 بوصة / 12.5 سم",
          "6\" / 15cm Drive": "ممر 6 بوصة / 15 سم",
          "Formula & Calculation Method": "المعادلة وطريقة الحساب",
          "Worked Practical Example": "مثال تطبيقي محلول",
          "Practical Tips Before You Buy": "نصائح عملية قبل الشراء",
          "Related Calculators": "حاسبات ذات صلة",
          "Related Guides": "أدلة ذات صلة",
          "Recommended Calculators": "الحاسبات الموصى بها",
          "In This Guide": "في هذا الدليل",
          "Technical Notes & References": "ملاحظات تقنية ومراجع",
          "Area Length": "طول المساحة",
          "Area Width": "عرض المساحة",
          "Tile Length": "طول البلاطة",
          "Tile Width": "عرض البلاطة",
          "Grout Joint": "عرض فواصل البلاط",
          "Tiles per Box / Carton": "عدد البلاطات في الصندوق",
          "Waste Margin": "هامش الهدر",
          "Room Length": "طول الغرفة",
          "Room Width": "عرض الغرفة",
          "Wall Height": "ارتفاع الجدار",
          "Number of Coats": "عدد الأوجه (الطبقات)",
          "Spread Rate per Container": "معدل التغطية لكل عبوة",
          "Standard Doors": "الأبواب القياسية",
          "Standard Windows": "النوافذ القياسية",
          "Other Deduction": "خصم مساحات أخرى",
          "Coverage per Carton / Box": "التغطية لكل صندوق",
          "Waste Allowance": "نسبة الهدر والقص",
          "Pour Shape": "شكل الصبّة",
          "Quantity": "العدد / الكمية",
          "Slab Depth / Thickness": "سماكة البلاطة",
          "Column Diameter": "قطر العمود",
          "Column Height / Depth": "ارتفاع / عمق العمود",
          "Pre-Mixed Bag Size": "حجم الكيس الجاهز",
          "Spillage / Subgrade Margin": "هامش الفاقد وتسوية الأرضية",
          "Total Wall Width": "مجموع عرض الجدران",
          "Door / Window Width Deduction": "خصم عرض الأبواب والنوافذ",
          "Roll Width": "عرض اللفة",
          "Roll Length": "طول اللفة",
          "Pattern Repeat": "تكرار النقشة",
          "Top & Bottom Trim Allowance": "هامش التشذيب العلوي والسفلي",
          "Layer Depth": "سماكة الطبقة",
          "Aggregate Type (Bulk Density)": "نوع الركام (الكثافة الظاهرية)",
          "Compaction & Grade Margin": "هامش الدمك والتسوية",
          "Bed Length": "طول الحوض",
          "Bed Width": "عرض الحوض",
          "Mulch Depth": "سماكة النشارة",
          "Bag Size (for bagged orders)": "حجم الكيس (للطلب بالأكياس)",
          "Deduction Area (Islands, Hearths, Cutouts)": "المساحات المستبعدة (أعمدة أو بروزات)",
          "Area Value to Convert": "قيمة المساحة للتحويل",
          "Shape": "الشكل",
          "Diameter": "القطر",
          "Depth / Height": "العمق / الارتفاع",
          "Depth Unit": "وحدة العمق",
          "Buffer / Margin": "هامش احتياطي",
          "Total Rectangular Wall Width": "العرض الإجمالي للجدار المستطيل",
          "Wall Height (Eave Height)": "ارتفاع الجدار",
          "Number of Gables": "عدد الواجهات المثلثية (الجملونات)",
          "Gable Base Width": "عرض قاعدة المثلث",
          "Gable Peak Height": "ارتفاع قمة المثلث",
          "Exterior Doors": "الأبواب الخارجية",
          "Windows": "النوافذ",
          "Coverage per Box / Carton": "التغطية لكل صندوق",
          "Cut Waste Margin": "هامش هدر القص",
          "Wall or Attic Length": "طول الجدار أو العلية",
          "Wall Height or Attic Width": "ارتفاع الجدار أو عرض العلية",
          "Stud / Joist Spacing": "تباعد القوائم أو الروافد",
          "Coverage per Pack / Roll": "التغطية لكل حزمة / لفة",
          "Openings / Framing Deduction": "خصم الفتحات والهيكل",
          "Cut & Fit Margin": "هامش القص والتركيب",
          "0%": "0%",
          "10% Straight": "10% تركيب مستقيم",
          "15% Diagonal": "15% تركيب مائل",
          "20% Pattern": "20% بنقشة",
          "1 Coat": "طبقة واحدة",
          "2 Coats": "طبقتان",
          "3 Coats": "3 طبقات",
          "10% Standard": "10% قياسي",
          "15% Heavy Base": "15% قاعدة سميكة",
          "Net Volume": "الحجم الصافي",
          "Total With Margin": "الإجمالي مع الهامش",
          "Pre-Mixed Bags": "الأكياس الجاهزة",
          "Delivery Guidance": "إرشادات التوريد",
          "Cubic Yards": "ياردة مكعبة",
          "Cubic Feet": "قدم مكعب",
          "Cubic Meters": "متر مكعب",
          "Volume in Liters": "الحجم باللتر",
          "Net Floor Area": "صافي مساحة الأرضية",
          "Area With Waste": "المساحة مع الهدر",
          "Cartons to Order": "الصناديق المطلوب طلبها",
          "Purchased Coverage": "التغطية الإجمالية المشتراة",
          "Volume (Cubic Yards)": "الحجم (ياردة مكعبة)",
          "Volume (Metric)": "الحجم (متري)",
          "Weight (US Tons)": "الوزن (طن أمريكي)",
          "Weight (Metric)": "الوزن (طن متري)",
          "Net Area": "المساحة الصافية",
          "Packs / Rolls Needed": "الحزم / اللفات المطلوبة",
          "Est. Framing Bays": "عدد الفراغات الهيكلية التقديري",
          "Bulk Volume (yd³ / ft³)": "الحجم السائب (yd³ / ft³)",
          "Metric Volume": "الحجم المتري",
          "Bags Required": "الأكياس المطلوبة",
          "Garden Bed Area": "مساحة الحوض",
          "Gross Surface Area": "المساحة الإجمالية للأسطح",
          "Opening Deductions": "خصم الفتحات",
          "Net Paintable Area": "المساحة الصافية للدهان",
          "Total Area (All Coats)": "المساحة الكلية (لكل الطبقات)",
          "Total Square Feet": "المجموع بالقدم المربع",
          "Total Square Meters": "المجموع بالمتر المربع",
          "Total Square Yards": "المجموع بالياردة المربعة",
          "Zone Breakdown": "تفصيل المناطق",
          "Gross Wall + Gables": "الجدار + المثلثات الإجمالي",
          "Net Siding Area": "صافي مساحة التكسية",
          "Total With Waste": "الإجمالي مع الهدر",
          "Square Feet": "قدم مربع",
          "Square Meters": "متر مربع",
          "Square Yards": "ياردة مربعة",
          "Square Inches / Acres": "بوصة مربعة / فدان",
          "Net Surface Area": "صافي مساحة السطح",
          "Boxes Required": "الصناديق المطلوبة",
          "Extra Tiles in Cartons": "بلاطات إضافية ضمن الصناديق",
          "Vertical Strips Needed": "الأشرطة العمودية المطلوبة",
          "Drops Per Roll": "الأطوال لكل لفة",
          "Net Wall Area": "صافي مساحة الجدار",
          "Recommended Extra": "الإضافي الموصى به",
          "10% grid, 15% diagonal/herringbone": "10% للمستقيم، 15% للمائل أو المتعرج",
          "Typical: 1/8\" (0.125) or 3 mm": "الشائع: 1/8 بوصة (0.125) أو 3 مم",
          "Typical interior latex: 350 sq ft/gal (8.6 m²/L)": "دهان داخلي معتاد: 8.6 م²/لتر (350 قدم²/غالون)",
          "Deducts 21 sq ft (1.95 m²) each": "يخصم 1.95 م² (21 قدم²) لكل باب",
          "Deducts 15 sq ft (1.40 m²) each": "يخصم 1.40 م² (15 قدم²) لكل نافذة",
          "Printed on packaging (often 18–25 sq ft / 1.7–2.3 m²)": "مدوّن على العبوة (غالباً 1.7–2.3 م²)",
          "10% standard rooms, 15% angled layouts": "10% للغرف العادية، 15% للزوايا المائلة",
          "5%–10% recommended for uneven grade": "يوصى بـ 5%–10% للأسطح غير المستوية",
          "Sum of wall lengths to paper": "مجموع أطوال الجدران المراد تكسيتها",
          "Standard US/Euro: 20.5 in (52 cm)": "القياس القياسي: 52 سم (20.5 بوصة)",
          "Standard double roll: 33 ft (10.05 m)": "القياس القياسي للفة المزدوجة: 10.05 م",
          "0 for solid/random match; check roll label": "0 للون الموحد أو العشوائي؛ راجع ملصق اللفة",
          "10%–15% for plate-compacted subbases": "10%–15% للطبقات المدموكة",
          "2–3 in (5–7.5 cm) typical": "السماكة المعتادة 5–7.5 سم (2–3 بوصة)",
          "Switch between Imperial (sq ft → m²) and Metric (m² → sq ft) above.": "بدّل بين النظام الإمبراطوري (sq ft → m²) والمتري (m² → sq ft) أعلاه.",
          "Deducts 20 sq ft (1.86 m²) each": "يخصم 1.86 م² (20 قدم²) لكل باب",
          "Deducts 15 sq ft (1.39 m²) each": "يخصم 1.39 م² (15 قدم²) لكل نافذة",
          "100 sq ft = 1 siding square (9.29 m²)": "100 قدم² = مربع تكسية واحد (9.29 م²)",
          "Check bag label (commonly 32–49 sq ft / 3–4.5 m²)": "راجع ملصق العبوة (غالباً 3–4.5 م²)",
          "0% for open attics; ~10%–15% for windowed walls": "0% للأسقف المفتوحة؛ ~10%–15% للجدران ذات النوافذ",
          "Adjust measurements to update live.": "عدّل القياسات للتحديث الفوري.",
          "Planning estimate only: actual quantities vary with site conditions, cut patterns, and product packaging. Verify manufacturer coverage before purchasing.": "تقدير تخطيطي فقط: تختلف الكميات الفعلية حسب ظروف الموقع وطريقة القص وتغليف المنتج. تأكد من مواصفات الشركة المصنعة قبل الشراء.",
          "All material calculations are planning estimates. Always verify manufacturer coverage specifications and local building codes before purchasing.": "جميع الحسابات تقديرات تخطيطية. تحقق دائماً من مواصفات الشركة المصنعة وأكواد البناء المحلية قبل الشراء.",
          "Are BuildMath calculators free to use for commercial contractors and DIY homeowners?": "هل حاسبات BuildMath مجانية للمقاولين وأصحاب المنازل؟",
          "Yes. Every calculator and measurement guide on BuildMath.site is completely free to use with no account, login, or subscription required.": "نعم. كل حاسبة ودليل قياس على BuildMath.site مجاني تماماً دون الحاجة إلى حساب أو تسجيل دخول أو اشتراك.",
          "Can I switch between feet/inches and metric meters/centimeters?": "هل يمكنني التبديل بين القدم/البوصة والنظام المتري؟",
          "Yes. Every tool includes an instant Imperial and Metric unit switcher at the top of the workbench, along with a collapsible feet-and-inches decimal helper for tape-measure conversions.": "نعم. تتضمن كل أداة محول وحدات فوري أعلى مساحة العمل، بالإضافة إلى أداة مساعدة لتحويل القدم والبوصة إلى قيم عشرية.",
          "Why do the calculators include waste percentages and round up container counts?": "لماذا تضيف الحاسبات نسب الهدر وتقرّب عدد العبوات للأعلى؟",
          "Real construction installs incur perimeter cuts, diagonal scrap, pattern repeats, and irregular subgrades. BuildMath lets you configure the waste percentage and rounds material units up to whole boxes, cans, bags, or bundles so you are less likely to run short mid-project.": "يتضمن التنفيذ الفعلي قصّاً عند الحواف وهدر زوايا وتكرار نقوش. يتيح لك BuildMath ضبط نسبة الهدر وتقريب الكميات لأقرب عبوة كاملة لتفادي النقص أثناء العمل.",
          "Should I rely solely on these estimates when ordering structural materials?": "هل أعتمد على هذه التقديرات وحدها عند طلب المواد الإنشائية؟",
          "Use BuildMath results for practical planning and budgeting, then confirm final quantities against manufacturer coverage labels, structural drawings, and local building codes before placing bulk orders.": "استخدم نتائج BuildMath للتخطيط المبدئي والميزانية، ثم تأكد من الكميات النهائية مع المخططات الإنشائية ومواصفات المصنّع قبل الطلب بالجملة.",
          "Search calculators (e.g., tile, concrete, paint, cubic yard)...": "ابحث عن حاسبة (مثل: بلاط، خرسانة، دهان، متر مكعب)...",
          "Filter by material or unit...": "صفِّ حسب المادة أو الوحدة...",
          "Filter tools on homepage": "تصفية الأدوات في الصفحة الرئيسية",
          "Search tutorials...": "ابحث في الشروحات...",
          "e.g. 42.50": "مثال: 42.50",
          "All rights reserved.": "جميع الحقوق محفوظة.",
          "Cookie & Privacy Preferences": "تفضيلات ملفات الارتباط والخصوصية",
          "Manage Privacy Preferences": "إدارة تفضيلات الخصوصية",
          "Read our Cookie Policy": "اقرأ سياسة ملفات الارتباط",
          "Manage Preferences": "إدارة التفضيلات",
          "Close": "إغلاق",
          "Essential Storage": "التخزين الأساسي",
          "Required to store your privacy decision and basic site usability.": "مطلوب لحفظ قرار الخصوصية وضمان عمل الموقع بشكل سليم.",
          "Analytics (Google Analytics 4)": "التحليلات (Google Analytics 4)",
          "Helps measure aggregate page usefulness when GA4 is configured.": "يساعد في قياس فائدة الصفحات بشكل إجمالي عند تفعيل GA4.",
          "Advertising (Google AdSense)": "الإعلانات (Google AdSense)",
          "Controls personalized advertising preferences when AdSense is enabled.": "يتحكم في تفضيلات الإعلانات المخصصة عند تفعيل AdSense.",
          "Choose which optional technologies BuildMath.site may load. Calculators work identically regardless of your selection.": "اختر التقنيات الاختيارية التي يسمح لـ BuildMath.site بتحميلها. تعمل الحاسبات بنفس الكفاءة بغض النظر عن اختيارك.",
          "BuildMath.site uses essential browser storage to remember your consent choice and unit preferences. Optional analytics and advertising remain disabled unless you allow them.": "يستخدم BuildMath.site تخزين المتصفح الأساسي لحفظ تفضيلات الخصوصية والوحدات. وتبقى التحليلات والإعلانات الاختيارية معطلة حتى تسمح بها.",
          "Room Zones": "مناطق الغرفة",
          "+ Add Zone": "+ إضافة منطقة",
          "Remove": "حذف",
          "Advertisement": "إعلان",
          "How to Measure a Room Accurately for Flooring, Tile, and Paint": "كيفية قياس الغرفة بدقة للأرضيات والبلاط والدهان",
          "Understanding Tile Waste Factors by Layout Pattern": "فهم نسب هدر البلاط حسب نمط التبليط",
          "How Much Paint Do I Need? Coverage Math, Coats, and Surface Porosity": "كم كمية الدهان التي أحتاجها؟ حساب التغطية والطبقات والمسامية",
          "Calculating Concrete Bags for a Slab: Volume, Yield, and Mixing Margins": "حساب أكياس الخرسانة للبلاطة: الحجم والإنتاجية وهوامش الخلط",
          "Wallpaper Pattern Repeat Explained: Straight Match vs. Drop Match Math": "شرح تكرار نقشة ورق الجدران: التطابق المستقيم مقابل المتدرج",
          "Gravel Depth, Compaction Ratios, and Tonnage Estimates for Driveways": "سماكة الحصى ونسب الدمك وتقدير الوزن بالطن للممرات",
          "Calculate tile boxes, hardwood or vinyl planks, multi-zone room square footage, and exact metric-imperial area conversions.": "احسب صناديق البلاط وألواح الباركيه أو الفينيل ومساحة الغرف متعددة المناطق والتحويل المتري الدقيق.",
          "Estimate interior and exterior paint gallons or liters, wallpaper rolls with pattern repeats, house siding panels, and wall or attic insulation.": "قدّر لترات أو غالونات الدهان الداخلي والخارجي ولفات ورق الجدران وألواح الواجهات وعزل الجدران والأسقف.",
          "Plan concrete slabs, footings, and bag counts alongside crushed gravel, garden mulch, and bulk cubic yard or cubic meter deliveries.": "خطط لبلاطات الخرسانة والقواعد وعدد الأكياس إلى جانب الحصى المكسّر والنشارة وتوريدات المتر المكعب.",
          "Calculate total tiles, box quantities, and net area with customizable waste factors for floors and walls.": "احسب إجمالي البلاط وعدد الصناديق والمساحة الصافية مع نسب هدر قابلة للتخصيص للأرضيات والجدران.",
          "Estimate gallons or liters of paint for walls and ceilings with multiple coats and door or window deductions.": "قدّر كمية الدهان باللتر أو الغالون للجدران والأسقف مع تعدد الطبقات وخصم الأبواب والنوافذ.",
          "Determine hardwood, laminate, or vinyl plank area, wastage allowance, and number of cartons needed.": "احسب مساحة الباركيه أو اللامينيت أو الفينيل ونسبة الهدر وعدد الصناديق المطلوبة.",
          "Calculate cubic yards, cubic meters, and pre-mixed bag counts (40, 50, 60, 80 lb or 20, 25 kg) for slabs, footings, and columns.": "احسب الأمتار والياردات المكعبة وعدد الأكياس الجاهزة (20 أو 25 كجم / 40–80 رطل) للبلاطات والأعمدة.",
          "Estimate wallpaper rolls based on wall perimeter, ceiling height, roll dimensions, and pattern repeat.": "قدّر عدد لفات ورق الجدران بناءً على محيط الغرفة وارتفاع السقف وأبعاد اللفة وتكرار النقشة.",
          "Compute crushed stone, pea gravel, and driveway base volume in cubic yards, cubic meters, tons, and metric tonnes.": "احسب حجم ووزن الحصى والبحص بالطن المتري والأمريكي وبالمتر المكعب والياردة المكعبة.",
          "Find how many cubic yards, cubic meters, or 2 cu ft / 50 L bags of mulch your garden beds need.": "احسب عدد الأمتار المكعبة أو أكياس 50 لتر من النشارة التي تحتاجها أحواض حديقتك.",
          "Calculate total square footage and square meters for rectangular, L-shaped, or multi-section rooms.": "احسب المساحة الكلية بالمتر المربع والقدم المربع للغرف المستطيلة أو على شكل حرف L.",
          "Convert accurately between square feet (sq ft) and square meters (m²), plus quick reference steps.": "حوّل بدقة بين القدم المربع (sq ft) والمتر المربع (m²) مع خطوات وجدول مرجعي سريع.",
          "Calculate bulk volume in cubic yards, cubic feet, and cubic meters for rectangular or circular excavations and fills.": "احسب الحجم الكلي بالمتر المكعب والياردة المكعبة والقدم المكعب للحفر والردم المستطيل أو الدائري.",
          "Estimate exterior wall and gable siding area in roofing/siding squares (100 sq ft) or m², with opening deductions.": "قدّر مساحة تكسية الواجهات الخارجية والواجهات المثلثية بالمتر المربع أو وحدات 100 قدم² مع خصم الفتحات.",
          "Estimate fiberglass or mineral wool batts, rolls, or loose-fill bags by wall/attic area and framing spacing.": "قدّر ألواح أو لفات الصوف الصخري والزجاجي حسب المساحة وتباعد القوائم.",
          "Estimate total tiles, boxes to buy, and spare pieces with grout-joint and pattern waste allowances.": "قدّر إجمالي البلاط والصناديق والقطع الإضافية مع احتساب عرض الفواصل وهدر النمط.",
          "Estimate paint volume in US gallons and liters across multiple coats while subtracting doors and windows.": "قدّر حجم الدهان بالغالون واللتر عبر طبقات متعددة مع خصم الأبواب والنوافذ.",
          "Estimate net floor area, wastage margin, and total cartons needed for hardwood, laminate, or vinyl plank.": "قدّر صافي مساحة الأرضية وهامش الهدر وإجمالي الصناديق للأرضيات الخشبية والفينيل.",
          "Estimate concrete volume in cubic yards or cubic meters and see exact bag counts for slabs, footings, and columns.": "قدّر حجم الخرسانة بالمتر أو الياردة المكعبة واعرف عدد الأكياس بدقة للبلاطات والأعمدة.",
          "Compute vertical drops and whole wallpaper rolls while factoring in pattern repeats and trimming margins.": "احسب عدد الأشرطة العمودية واللفات الكاملة مع مراعاة تكرار النقشة وهوامش القص.",
          "Calculate loose volume and approximate weight in US tons and metric tonnes for driveways, patios, and drainage trenches.": "احسب الحجم السائب والوزن التقديري بالطن المتري والأمريكي للممرات والباحات والخنادق.",
          "Estimate bulk cubic yards, cubic meters, and individual bags needed to refresh landscaping beds.": "قدّر الحجم السائب وعدد الأكياس اللازمة لتجديد أحواض الزراعة والحدائق.",
          "Add multiple rectangular zones for L-shaped rooms, alcoves, and hallways, plus optional area deductions.": "أضف مناطق مستطيلة متعددة للغرف المركبة والممرات مع خصم المساحات الاختياري.",
          "Instant bidirectional conversion between square feet (sq ft) and square meters (m²) using the exact international standard.": "تحويل فوري بالاتجاهين بين القدم المربع (sq ft) والمتر المربع (m²) وفق المعيار الدولي الدقيق.",
          "Convert length, width, and depth (or circular diameter) into cubic yards, cubic feet, and cubic meters.": "حوّل الطول والعرض والعمق (أو القطر الدائري) إلى ياردات مكعبة وأقدام مكعبة وأمتار مكعبة.",
          "Calculate net exterior facade area including triangular gable peaks, door/window deductions, and siding squares.": "احسب صافي مساحة الواجهة الخارجية شاملاً الأجزاء المثلثية وخصم الأبواب والنوافذ.",
          "Estimate fiberglass or mineral wool batts, rolls, and framing bays for walls, ceilings, and attics.": "قدّر حزم أو لفات العزل الحراري والفراغات الهيكلية للجدران والأسقف والعلّيات.",
          "Rectangular Slab / Footing": "بلاطة مستطيلة / قاعدة خرسانية",
          "Round Column / Post Hole": "عمود دائري / حفرة تثبيت",
          "80 lb bag (0.60 cu ft)": "كيس 80 رطل (0.60 قدم³)",
          "60 lb bag (0.45 cu ft)": "كيس 60 رطل (0.45 قدم³)",
          "50 lb bag (0.375 cu ft)": "كيس 50 رطل (0.375 قدم³)",
          "40 lb bag (0.30 cu ft)": "كيس 40 رطل (0.30 قدم³)",
          "25 kg bag (~0.0125 m³)": "كيس 25 كجم (~0.0125 م³)",
          "20 kg bag (~0.010 m³)": "كيس 20 كجم (~0.010 م³)",
          "Crushed Limestone / Driveway Base (~1.40 tons/yd³)": "حجر جيري مكسر / أساس ممرات (~1.40 طن/yd³)",
          "Pea Gravel / River Rock (~1.35 tons/yd³)": "حصى نهري ناعم (~1.35 طن/yd³)",
          "Decomposed Granite / Dense Fines (~1.50 tons/yd³)": "جرانيت مفتت / ركام كثيف (~1.50 طن/yd³)",
          "2 cu ft bag (56.6 L)": "كيس 2 قدم³ (56.6 لتر)",
          "3 cu ft bag (85.0 L)": "كيس 3 قدم³ (85.0 لتر)",
          "50 L bag": "كيس 50 لتر",
          "70 L bag": "كيس 70 لتر",
          "Rectangular Box / Bed": "متوازي مستطيلات / حوض",
          "Circular Area / Cylinder": "مساحة دائرية / أسطوانة",
          "Inches (in)": "بوصة (in)",
          "Feet (ft)": "قدم (ft)",
          "Centimeters (cm)": "سنتيمتر (cm)",
          "Meters (m)": "متر (m)",
          "16 in on center (~400 mm)": "كل 16 بوصة (~400 مم)",
          "24 in on center (~600 mm)": "كل 24 بوصة (~600 مم)",
          "8×6 Bath": "حمام 8×6",
          "12×10 Room": "غرفة 12×10",
          "18×14 Living": "صالة 18×14",
          "16×12 Patio": "فناء 16×12",
          "Zero sign-up or paywalls": "بدون تسجيل أو اشتراك",
          "Real-Time SVG Blueprints": "مخططات SVG فورية",
          "Live visual cut & pour scale": "مقياس بصري حي للقص والصب",
          "Imperial & Metric Engine": "محرك متري وإمبراطوري",
          "Instant ft/in ↔ m/cm conversion": "تحويل فوري ft/in ↔ m/cm",
          "Print, Share URL & Takeoff": "طباعة ومشاركة وقائمة كميات",
          "Save multi-room project lists": "احفظ قوائم غرف متعددة",
          "Saved Project List": "قائمة المشروع المحفوظة",
          "Open Workbench": "افتح مساحة العمل",
          "4 tools": "4 أدوات",
          "Room Area": "مساحة الغرفة",
          "sq ft ↔ m²": "قدم² ↔ م²",
          "Wallpaper": "ورق الجدران",
          "Siding": "تكسية الواجهات",
          "Insulation": "العزل الحراري",
          "Gravel": "الحصى",
          "Mulch": "النشارة",
          "Tiles · Boxes · Waste %": "بلاط · صناديق · نسبة هدر",
          "Gallons / L · Coats · Openings": "غالون / لتر · طبقات · فتحات",
          "Planks · Cartons · Allowance": "ألواح · كراتين · هامش",
          "yd³ / m³ · Pre-Mixed Bags": "yd³ / m³ · أكياس جاهزة",
          "Rolls · Drops · Repeat Math": "لفات · أشرطة · تكرار النقشة",
          "yd³ / m³ · US Tons / Tonnes": "yd³ / m³ · طن أمريكي / متري",
          "yd³ / m³ · 2 ft³ / 50 L Bags": "yd³ / m³ · أكياس 50 لتر",
          "Multi-Zone sq ft & m²": "غرف متعددة قدم² و م²",
          "Exact sq ft ↔ m² · Acres": "تحويل دقيق قدم² ↔ م²",
          "yd³ · ft³ · m³ · Liters": "yd³ · ft³ · m³ · لتر",
          "Wall + Gables · Squares": "جدران + مثلثات · وحدات",
          "Batts / Rolls · Stud Bays": "ألواح / لفات · فراغات هيكلية",
          "Quick Jobsite Conversion Reference": "مرجع التحويل السريع للموقع",
          "Open Unit Converter →": "افتح محول الوحدات ←",
          "0.7646 m³ bulk volume": "0.7646 م³ حجم سائب",
          "10.764 sq ft per m²": "10.764 قدم² لكل متر مربع",
          "~45 bags per cubic yard": "~45 كيساً لكل ياردة مكعبة",
          "9.29 m² siding / roofing": "9.29 م² تكسية / أسقف",
          "How Deep Should Mulch Be? Seasonal Coverage and Bag vs. Bulk Math": "ما العمق المثالي للنشارة؟ التغطية الموسمية والمقارنة بين الأكياس والسائب",
          "Flooring Expansion Gaps, Direction, and Waste Allowance Explained": "فواصل التمدد في الأرضيات واتجاه التركيب ونسبة الهدر",
          "Estimating Exterior Siding Including Gable Triangles and Window Openings": "حساب تكسية الواجهات الخارجية مع المثلثات العلوية وخصم النوافذ",
          "Home Insulation Coverage, Framing Spacing, and R-Value Basics": "تغطية العزل الحراري ومسافات القوائم الإنشائية وقيمة العزل R",
          "Imperial vs. Metric Home Improvement Conversions: A Practical Field Reference": "دليل التحويل بين النظام الإمبراطوري والمتري في أعمال البناء",
          "When and How to Deduct Doors and Windows in Wall Material Estimates": "متى وكيف تخصم مساحة الأبواب والنوافذ عند حساب مواد الجدران",
          "Bulk Delivery vs. Bagged Materials: Cost and Volume Comparison": "التوريد السائب مقابل الأكياس الجاهزة: مقارنة التكلفة والحجم",
          "Preparing Clean Material Takeoffs for Multi-Room Renovations": "إعداد قوائم كميات دقيقة للمشاريع والغرف المتعددة",
          "7 Common DIY Measurement Mistakes That Cause Material Shortages": "7 أخطاء قياس شائعة تسبب نقص المواد أثناء التنفيذ",
          "Subbase and Drainage Layer Calculations for Patios and Pavers": "حسابات طبقة الأساس والتصريف للأفنية والممرات الحجرية",
          "Currency": "العملة",
          "Unit Price per Recommended Unit": "سعر الوحدة الموصى بها",
          "Copy ft": "نسخ قدم",
          "Quick-Reference Material Chart": "جدول مرجعي سريع للمواد",
          "Common Estimating Mistakes": "أخطاء التقدير الشائعة",
          "Use Area In Another Calculator": "استخدم المساحة في حاسبة أخرى",
          "Apply to Tile": "تطبيق على البلاط",
          "Apply to Flooring": "تطبيق على الأرضيات",
          "Apply to Insulation": "تطبيق على العزل",
          "Export CSV": "تصدير CSV",
          "Browse All 16 Topic Guides": "تصفح جميع الأدلة العملية (16)",
          "Popular Project Size Presets": "أحجام مشاريع شائعة"
    }
  };

  function getStoredLang() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED.includes(saved)) return saved;
    } catch {
      // Ignore storage access errors
    }
    return "en";
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }

  function normalizeText(value) {
    return String(value || "").replace(/\s+/g, " ").trim();
  }

  function t(key, lang) {
    const active = lang || getStoredLang();
    if (active === "en") return key;
    const dict = DICT[active];
    if (!dict) return key;
    const norm = normalizeText(key);
    return dict[norm] || translateDynamicText(norm, active);
  }

  function translateDynamicText(text, lang) {
    const active = lang || getStoredLang();
    if (!text || active === "en") return text;

    let out = String(text);
    const dict = DICT[active];
    const norm = normalizeText(out);
    if (dict && dict[norm]) return dict[norm];

    // Zone labels (Room Area Calculator)
    let zoneMatch = norm.match(/^Zone (\d+) Length$/i);
    if (zoneMatch) {
      const n = zoneMatch[1];
      if (active === "fr") return "Longueur zone " + n;
      if (active === "es") return "Largo zona " + n;
      if (active === "ar") return "طول المنطقة " + n;
    }
    zoneMatch = norm.match(/^Zone (\d+) Width$/i);
    if (zoneMatch) {
      const n = zoneMatch[1];
      if (active === "fr") return "Largeur zone " + n;
      if (active === "es") return "Ancho zona " + n;
      if (active === "ar") return "عرض المنطقة " + n;
    }
    zoneMatch = norm.match(/^Remove Zone (\d+)$/i);
    if (zoneMatch) {
      const n = zoneMatch[1];
      if (active === "fr") return "Supprimer zone " + n;
      if (active === "es") return "Eliminar zona " + n;
      if (active === "ar") return "حذف المنطقة " + n;
    }

    // Directory filter counts
    if (/^(\d+)\s+results?\s+shown$/i.test(norm)) {
      return norm.replace(/^(\d+)\s+results?\s+shown$/i, (_, n) => {
        if (active === "fr") return `${n} résultat${Number(n) > 1 ? "s" : ""} affiché${Number(n) > 1 ? "s" : ""}`;
        if (active === "es") return `${n} resultado${Number(n) > 1 ? "s" : ""} mostrado${Number(n) > 1 ? "s" : ""}`;
        if (active === "ar") return `${n} نتيجة معروضة`;
        return `${n} result${Number(n) === 1 ? "" : "s"} shown`;
      });
    }
    if (/^Showing (\d+) of (\d+) calculators$/i.test(norm)) {
      return norm.replace(/^Showing (\d+) of (\d+) calculators$/i, (_, a, b) => {
        if (active === "fr") return a + " sur " + b + " calculateurs affichés";
        if (active === "es") return "Mostrando " + a + " de " + b + " calculadoras";
        return "عرض " + a + " من أصل " + b + " حاسبة";
      });
    }
    if (/^Showing (\d+) calculator(s)?$/i.test(norm)) {
      return norm.replace(/^Showing (\d+) calculator(s)?$/i, (_, a) => {
        if (active === "fr") return a + " calculateur(s) affiché(s)";
        if (active === "es") return "Mostrando " + a + " calculadora(s)";
        return "عرض " + a + " حاسبة";
      });
    }

    // Job Takeoff dynamic UI phrases
    if (/^Result$/i.test(norm)) {
      if (active === "fr") return "Résultat";
      if (active === "es") return "Resultado";
      if (active === "ar") return "النتيجة";
    }
    if (/^Estimate$/i.test(norm)) {
      if (active === "fr") return "Estimation";
      if (active === "es") return "Estimación";
      if (active === "ar") return "التقدير";
    }
    if (/^imperial$/i.test(norm)) {
      if (active === "fr") return "impérial";
      if (active === "es") return "imperial";
      if (active === "ar") return "إمبراطوري";
    }
    if (/^metric$/i.test(norm)) {
      if (active === "fr") return "métrique";
      if (active === "es") return "métrico";
      if (active === "ar") return "متري";
    }
    if (/^\+ Save to Job$/i.test(norm)) {
      if (active === "fr") return "+ Enregistrer";
      if (active === "es") return "+ Guardar";
      if (active === "ar") return "+ حفظ للمشروع";
    }
    if (/^Saved!$/i.test(norm)) {
      if (active === "fr") return "Enregistré !";
      if (active === "es") return "¡Guardado!";
      if (active === "ar") return "تم الحفظ!";
    }
    if (/^Copy All Items$/i.test(norm)) {
      if (active === "fr") return "Copier tous les éléments";
      if (active === "es") return "Copiar todos";
      if (active === "ar") return "نسخ جميع العناصر";
    }
    if (/^Copied All!$/i.test(norm)) {
      if (active === "fr") return "Tous copiés !";
      if (active === "es") return "¡Todos copiados!";
      if (active === "ar") return "تم نسخ الكل!";
    }
    if (/^Clear List$/i.test(norm)) {
      if (active === "fr") return "Effacer la liste";
      if (active === "es") return "Borrar lista";
      if (active === "ar") return "مسح القائمة";
    }
    if (/^Export CSV$/i.test(norm)) {
      if (active === "fr") return "Exporter CSV";
      if (active === "es") return "Exportar CSV";
      if (active === "ar") return "تصدير CSV";
    }
    if (/^Exported!$/i.test(norm)) {
      if (active === "fr") return "Exporté !";
      if (active === "es") return "¡Exportado!";
      if (active === "ar") return "تم التصدير!";
    }
    if (/^Remove saved item$/i.test(norm)) {
      if (active === "fr") return "Supprimer l'élément";
      if (active === "es") return "Eliminar elemento";
      if (active === "ar") return "حذف العنصر";
    }
    if (/^BuildMath\.site Job Takeoff List$/i.test(norm)) {
      if (active === "fr") return "Liste de projet BuildMath.site";
      if (active === "es") return "Lista de proyecto BuildMath.site";
      if (active === "ar") return "قائمة كميات المشروع BuildMath.site";
    }
    if (norm.startsWith("No pinned items yet")) {
      if (active === "fr") return "Aucun élément enregistré. Cliquez sur « + Enregistrer » sur une calculatrice pour créer une liste multi-pièces.";
      if (active === "es") return "Sin elementos aún. Haga clic en « + Guardar » en cualquier calculadora para crear una lista multihabitación.";
      if (active === "ar") return "لا توجد عناصر محفوظة بعد. انقر على « + حفظ للمشروع » في أي حاسبة لإنشاء قائمة كميات متعددة.";
    }

    // Contact form dynamic feedback
    if (norm.startsWith("Please enter your name, a valid email address")) {
      if (active === "fr") return "Veuillez saisir votre nom, une adresse e-mail valide et votre message avant d'envoyer.";
      if (active === "es") return "Por favor ingrese su nombre, un correo electrónico válido y su mensaje antes de enviar.";
      if (active === "ar") return "يرجى إدخال اسمك وبريد إلكتروني صالح ورسالتك قبل الإرسال.";
    }
    if (norm.startsWith("Thank you. Your message has been submitted")) {
      if (active === "fr") return "Merci. Votre message a bien été transmis à l'équipe BuildMath.site.";
      if (active === "es") return "Gracias. Su mensaje ha sido enviado al equipo de BuildMath.site.";
      if (active === "ar") return "شكراً لك. تم إرسال رسالتك إلى فريق BuildMath.site بنجاح.";
    }
    if (norm.startsWith("We could not reach the configured form endpoint")) {
      if (active === "fr") return "Impossible de joindre le serveur du formulaire. Veuillez écrire à";
      if (active === "es") return "No se pudo conectar con el servidor del formulario. Por favor escriba a";
      if (active === "ar") return "تعذر الوصول إلى نقطة نهاية النموذج. يرجى مراسلة";
    }
    if (/^directly\.$/i.test(norm)) {
      if (active === "fr") return "directement.";
      if (active === "es") return "directamente.";
      if (active === "ar") return "مباشرة.";
    }
    if (norm.startsWith("Your message is ready to send")) {
      if (active === "fr") return "Votre message est prêt à être envoyé via votre messagerie.";
      if (active === "es") return "Su mensaje está listo para enviarse a través de su cliente de correo.";
      if (active === "ar") return "رسالتك جاهزة للإرسال عبر برنامج البريد الإلكتروني الخاص بك.";
    }
    if (/^Click here to open your email draft$/i.test(norm)) {
      if (active === "fr") return "Cliquez ici pour ouvrir le brouillon d'e-mail";
      if (active === "es") return "Haga clic aquí para abrir el borrador de correo";
      if (active === "ar") return "انقر هنا لفتح مسودة البريد الإلكتروني";
    }
    if (/^or write directly to$/i.test(norm)) {
      if (active === "fr") return "ou écrivez directement à";
      if (active === "es") return "o escriba directamente a";
      if (active === "ar") return "أو راسلنا مباشرة على";
    }

    // Consent status message
    if (norm.startsWith("No non-essential cookies are active yet.")) {
      if (active === "fr") return "Aucun cookie non essentiel n'est encore actif. Choisissez vos préférences ci-dessous.";
      if (active === "es") return "Aún no hay cookies no esenciales activas. Elija sus preferencias abajo.";
      if (active === "ar") return "لم يتم تفعيل أي ملفات ارتباط غير أساسية بعد. اختر تفضيلاتك أدناه.";
    }
    const consentSaved = norm.match(/^Saved preferences — Essential: Active \| Analytics: (Enabled|Disabled) \| Advertising: (Enabled|Disabled)$/i);
    if (consentSaved) {
      const an = consentSaved[1] === "Enabled";
      const ad = consentSaved[2] === "Enabled";
      if (active === "fr") {
        return "Préférences enregistrées — Essentiels : Actifs | Analyse : " + (an ? "Activée" : "Désactivée") + " | Publicité : " + (ad ? "Activée" : "Désactivée");
      }
      if (active === "es") {
        return "Preferencias guardadas — Esenciales: Activas | Analítica: " + (an ? "Activada" : "Desactivada") + " | Publicidad: " + (ad ? "Activada" : "Desactivada");
      }
      if (active === "ar") {
        return "تم حفظ التفضيلات — الأساسية: مفعّلة | التحليلات: " + (an ? "مفعّلة" : "معطّلة") + " | الإعلانات: " + (ad ? "مفعّلة" : "معطّلة");
      }
    }

    // HeroSub & Calculator validation messages
    if (active === "fr") {
      const pairs = [
        [/^Equal to (.+?) or (.+?) including ([\d.,]+)% margin$/i, "Équivalent à $1 ou $2 avec marge de $3 %"],
        [/^Equal to (.+?) cubic feet or (.+?) liters$/i, "Équivalent à $1 pieds cubes ou $2 litres"],
        [/^Need (.+?) including waste allowance$/i, "Nécessite $1 avec marge de perte incluse"],
        [/^Covers (.+?) including waste margin$/i, "Couvre $1 avec marge de perte incluse"],
        [/^Covers (.+?) with waste allowance$/i, "Couvre $1 avec marge de perte"],
        [/^Covers (.+?) at chosen depth$/i, "Couvre $1 à la profondeur choisie"],
        [/^Equivalent to (.+?) across all coats$/i, "Équivalent à $1 pour toutes les couches"],
        [/^Combined total across (\d+) zone\(s\)|Combined total across (\d+) zones? minus any deductions$/i, "Total combiné sur $1$2 zone(s) après déductions"],
        [/^Total (.+?) including waste margin$/i, "Total $1 avec marge de coupe incluse"],
        [/^(\d+) vertical strips needed \((\d+) usable drops per roll\)$/i, "$1 lés verticaux nécessaires ($2 lés exploitables par rouleau)"],
        [/^\+([\d.,]+)% cut buffer$/i, "+$1 % marge de coupe"],
        [/^Diameter:\s*(.+)$/i, "Diamètre : $1"],
        [/^Height:\s*(.+)$/i, "Hauteur : $1"],
        [/^×\s*(\d+)\s*columns$/i, "× $1 poteaux"],
        [/^×\s*(\d+)\s*sections$/i, "× $1 sections"],
        [/^(.+?)\s+span$/i, "Portée $1"],
        [/^(\d+)\s+gable\(s\)$/i, "$1 pignon(s)"],
        [/\btiles\b/gi, "carreaux"],
        [/\bbox(es)?\b/gi, "boîtes"],
        [/\bcartons \/ boxes\b/gi, "boîtes / cartons"],
        [/\bpacks \/ rolls\b/gi, "paquets / rouleaux"],
        [/\bbags\b/gi, "sacs"],
        [/\brolls?\b/gi, "rouleau(x)"],
        [/\bsquares\b/gi, "carrés (squares)"],
        [/\btons\b/gi, "tonnes US"],
        [/\bmetric tonnes\b/gi, "tonnes métriques"],
        [/\bgallons\b/gi, "gallons"],
        [/\bliters\b/gi, "litres"],
        [/\bbays\b/gi, "espaces"],
        [/Ready-mix concrete recommended for large pours\./gi, "Béton prêt à l'emploi recommandé pour ce volume."],
        [/Pre-mixed bags are practical for this pour\./gi, "Les sacs prêts à gâcher conviennent à ce volume."],
        [/Small patch: consider 40–60 lb bags\./gi, "Petit ragréage : sacs de 20–25 kg suffisants."],
        [/must both be greater than 0\./gi, "doivent être supérieurs à 0."],
        [/must all be greater than 0\./gi, "doivent tous être supérieurs à 0."],
        [/must be greater than 0\./gi, "doit être supérieur à 0."],
        [/cannot be negative\./gi, "ne peuvent pas être négatifs."],
        [/Saved!/g, "Ajouté !"],
        [/Copied!/g, "Copié !"],
        [/Copied/g, "Copié"],
        [/No items saved yet\. Click "\+ Save to Job" on any calculator to build a multi-trade material checklist\./g, "Aucun élément enregistré. Cliquez sur « + Ajouter au projet » pour créer votre liste."]
      ];
      pairs.forEach(([pat, rep]) => { out = out.replace(pat, rep); });
      return out;
    }

    if (active === "es") {
      const pairs = [
        [/^Equal to (.+?) or (.+?) including ([\d.,]+)% margin$/i, "Equivalente a $1 o $2 con un $3 % de margen"],
        [/^Equal to (.+?) cubic feet or (.+?) liters$/i, "Equivalente a $1 pies cúbicos o $2 litros"],
        [/^Need (.+?) including waste allowance$/i, "Necesita $1 incluyendo margen de desperdicio"],
        [/^Covers (.+?) including waste margin$/i, "Cubre $1 con margen de desperdicio"],
        [/^Covers (.+?) with waste allowance$/i, "Cubre $1 con margen de desperdicio"],
        [/^Covers (.+?) at chosen depth$/i, "Cubre $1 al espesor elegido"],
        [/^Equivalent to (.+?) across all coats$/i, "Equivalente a $1 entre todas las manos"],
        [/^Combined total across (\d+) zones? minus any deductions$/i, "Total combinado en $1 zona(s) menos deducciones"],
        [/^Total (.+?) including waste margin$/i, "Total $1 incluyendo margen de recorte"],
        [/^(\d+) vertical strips needed \((\d+) usable drops per roll\)$/i, "Se necesitan $1 tiras verticales ($2 tiras útiles por rollo)"],
        [/^\+([\d.,]+)% cut buffer$/i, "+$1 % margen de corte"],
        [/^Diameter:\s*(.+)$/i, "Diámetro: $1"],
        [/^Height:\s*(.+)$/i, "Altura: $1"],
        [/^×\s*(\d+)\s*columns$/i, "× $1 columnas"],
        [/^×\s*(\d+)\s*sections$/i, "× $1 secciones"],
        [/^(.+?)\s+span$/i, "Tramo $1"],
        [/^(\d+)\s+gable\(s\)$/i, "$1 hastial(es)"],
        [/\btiles\b/gi, "azulejos"],
        [/\bbox(es)?\b/gi, "cajas"],
        [/\bcartons \/ boxes\b/gi, "cajas / cartones"],
        [/\bpacks \/ rolls\b/gi, "paquetes / rollos"],
        [/\bbags\b/gi, "sacos"],
        [/\brolls?\b/gi, "rollo(s)"],
        [/\bsquares\b/gi, "cuadrados (squares)"],
        [/\btons\b/gi, "toneladas EE. UU."],
        [/\bmetric tonnes\b/gi, "toneladas métricas"],
        [/\bgallons\b/gi, "galones"],
        [/\bliters\b/gi, "litros"],
        [/\bbays\b/gi, "espacios"],
        [/Ready-mix concrete recommended for large pours\./gi, "Se recomienda hormigón premezclado de camión."],
        [/Pre-mixed bags are practical for this pour\./gi, "Los sacos premezclados son prácticos para este volumen."],
        [/Small patch: consider 40–60 lb bags\./gi, "Reparación pequeña: considere sacos de 20–25 kg."],
        [/must both be greater than 0\./gi, "deben ser mayores que 0."],
        [/must all be greater than 0\./gi, "deben ser mayores que 0."],
        [/must be greater than 0\./gi, "debe ser mayor que 0."],
        [/cannot be negative\./gi, "no pueden ser negativos."],
        [/Saved!/g, "¡Guardado!"],
        [/Copied!/g, "¡Copiado!"],
        [/Copied/g, "Copiado"],
        [/No items saved yet\. Click "\+ Save to Job" on any calculator to build a multi-trade material checklist\./g, "Sin elementos guardados. Haga clic en «+ Guardar en proyecto» para crear su lista."]
      ];
      pairs.forEach(([pat, rep]) => { out = out.replace(pat, rep); });
      return out;
    }

    if (active === "ar") {
      const pairs = [
        [/^Equal to (.+?) or (.+?) including ([\d.,]+)% margin$/i, "يعادل $1 أو $2 مع هامش $3%"],
        [/^Equal to (.+?) cubic feet or (.+?) liters$/i, "يعادل $1 قدم مكعب أو $2 لتر"],
        [/^Need (.+?) including waste allowance$/i, "يحتاج إلى $1 مع احتساب نسبة الهدر"],
        [/^Covers (.+?) including waste margin$/i, "يغطي $1 مع هامش الهدر"],
        [/^Covers (.+?) with waste allowance$/i, "يغطي $1 مع نسبة الهدر"],
        [/^Covers (.+?) at chosen depth$/i, "يغطي $1 بالسماكة المختارة"],
        [/^Equivalent to (.+?) across all coats$/i, "يعادل $1 لجميع الطبقات"],
        [/^Combined total across (\d+) zones? minus any deductions$/i, "المجموع الكلي عبر $1 منطقة بعد خصم الاستثناءات"],
        [/^Total (.+?) including waste margin$/i, "الإجمالي $1 شاملاً هامش القص"],
        [/^(\d+) vertical strips needed \((\d+) usable drops per roll\)$/i, "يلزم $1 شريطاً عمودياً ($2 شريط صالح لكل لفة)"],
        [/^(.+?) including compaction margin$/i, "$1 مع هامش الدمك"],
        [/^\+([\d.,]+)% cut buffer$/i, "+$1% هامش قص"],
        [/^Diameter:\s*(.+)$/i, "القطر: $1"],
        [/^Height:\s*(.+)$/i, "الارتفاع: $1"],
        [/^×\s*(\d+)\s*columns$/i, "× $1 عمود"],
        [/^×\s*(\d+)\s*sections$/i, "× $1 جزء"],
        [/^(.+?)\s+span$/i, "عرض $1"],
        [/^(\d+)\s+gable\(s\)$/i, "$1 مثلث(ات)"],
        [/\btiles\b/gi, "بلاطة"],
        [/\bbox(es)?\b/gi, "صندوق"],
        [/\bcartons \/ boxes\b/gi, "صندوق / كرتون"],
        [/\bpacks \/ rolls\b/gi, "حزمة / لفة"],
        [/\bbags\b/gi, "كيس"],
        [/\brolls?\b/gi, "لفة"],
        [/\bsquares\b/gi, "مربع تكسية"],
        [/\btons\b/gi, "طن أمريكي"],
        [/\bmetric tonnes\b/gi, "طن متري"],
        [/\bgallons\b/gi, "غالون"],
        [/\bliters\b/gi, "لتر"],
        [/\bbays\b/gi, "فراغ"],
        [/Ready-mix concrete recommended for large pours\./gi, "يوصى بخلاطة خرسانة جاهزة لهذه الكمية."],
        [/Pre-mixed bags are practical for this pour\./gi, "الأكياس الجاهزة عملية ومناسبة لهذا الحجم."],
        [/Small patch: consider 40–60 lb bags\./gi, "عملية صب صغيرة: الأكياس الجاهزة 20–25 كجم مناسبة."],
        [/must both be greater than 0\./gi, "يجب أن يكونا أكبر من 0."],
        [/must all be greater than 0\./gi, "يجب أن تكون جميعها أكبر من 0."],
        [/must be greater than 0\./gi, "يجب أن يكون أكبر من 0."],
        [/cannot be negative\./gi, "لا يمكن أن تكون قيماً سالبة."],
        [/Saved!/g, "تمت الإضافة!"],
        [/Copied!/g, "تم النسخ!"],
        [/Copied/g, "تم النسخ"],
        [/No items saved yet\. Click "\+ Save to Job" on any calculator to build a multi-trade material checklist\./g, "لا توجد عناصر محفوظة بعد. اضغط على «+ أضف للمشروع» لبناء قائمة المواد."]
      ];
      pairs.forEach(([pat, rep]) => { out = out.replace(pat, rep); });
      return out;
    }

    return out;
  }

  function translateElement(el, lang) {
    if (!el) return;
    // Handle <option> cleanly via textContent
    if (el.tagName === "OPTION") {
      if (!el.hasAttribute("data-i18n-en")) {
        el.setAttribute("data-i18n-en", normalizeText(el.textContent));
      }
      const orig = el.getAttribute("data-i18n-en");
      el.textContent = lang === "en" ? orig : t(orig, lang);
      return;
    }

    // Leaf element (no child elements)
    if (el.children.length === 0) {
      const current = normalizeText(el.textContent);
      if (!current) return;
      if (!el.hasAttribute("data-i18n-en")) {
        el.setAttribute("data-i18n-en", current);
      }
      const orig = el.getAttribute("data-i18n-en");
      el.textContent = lang === "en" ? orig : t(orig, lang);
      return;
    }

    // Mixed element (e.g. h1 + span.hero-accent, button + svg, p + a): translate non-empty direct text nodes safely
    const textNodes = Array.from(el.childNodes).filter(
      (n) => n.nodeType === Node.TEXT_NODE && normalizeText(n.nodeValue).length > 0
    );
    if (textNodes.length > 0) {
      const targetNode = textNodes[0];
      if (!el.hasAttribute("data-i18n-node-en")) {
        el.setAttribute("data-i18n-node-en", normalizeText(targetNode.nodeValue));
      }
      const origNode = el.getAttribute("data-i18n-node-en");
      const hasLeadingSpace = /^\s/.test(targetNode.nodeValue);
      const hasTrailingSpace = /\s$/.test(targetNode.nodeValue);
      const nextVal = lang === "en" ? origNode : t(origNode, lang);
      targetNode.nodeValue = (hasLeadingSpace ? " " : "") + nextVal + (hasTrailingSpace ? " " : "");
    }
  }

  function translateSubtree(root, lang) {
    const active = lang || getStoredLang();
    const scope = root || document;
    const selectors = [
      "label",
      "option",
      "button",
      ".field-hint",
      ".sublist-head strong",
      ".unit-switch button",
      ".preset-chip"
    ].join(", ");
    scope.querySelectorAll(selectors).forEach((el) => translateElement(el, active));
    scope.querySelectorAll("[data-remove-zone]").forEach((btn) => {
      if (!btn.hasAttribute("data-i18n-aria-en") && btn.hasAttribute("aria-label")) {
        btn.setAttribute("data-i18n-aria-en", btn.getAttribute("aria-label"));
      }
      const origAria = btn.getAttribute("data-i18n-aria-en");
      if (origAria) {
        btn.setAttribute("aria-label", active === "en" ? origAria : t(origAria, active));
      }
    });
  }

  function translateTextNodes(lang) {
    const selectors = [
      "header nav a",
      "header .header-cta",
      "header .brand-tagline",
      "header .nav-toggle",
      "main h1",
      "main .hero-accent",
      "main h2",
      "main h3",
      "main h4",
      "main .hero-lead",
      "main .eyebrow",
      "main .section-head p",
      "main .card p",
      "main .card-output-line",
      "main .card-footer a",
      "main .badge",
      "main .pill",
      "main .feature-pill",
      "main .hero-sub-badge",
      "main .hero-quick-eyebrow",
      "main .trust-bar-item strong",
      "main .trust-bar-item span:not(.trust-bar-icon)",
      "main .hero-preset-btn",
      "main .cat-chip",
      "main .tool-tile-title",
      "main .tool-tile-sub",
      "main .home-takeoff-meta .pill",
      "main .home-takeoff-actions a",
      "main .ref-strip-head h3",
      "main .ref-strip-head a",
      "main .ref-cell span",
      "main .faq-intro p",
      "main .faq-intro-actions a",
      "main .step-card p",
      "main .bento-card strong",
      "main .bento-card p",
      "main .faq-list summary",
      "main .faq-list p",
      ".breadcrumbs a",
      ".breadcrumbs li[aria-current='page']",
      "main .hero-eyebrow",
      "main .hero-estimator-badge",
      "main label",
      "main option",
      "main button",
      "main .field-hint",
      "main .sublist-head strong",
      "main .unit-switch button",
      "main .preset-chip",
      "main .ft-in-helper summary",
      "main .room-handoff-title",
      "main .room-handoff-links a",
      "main .result-hero-label",
      "main .result-budget summary",
      "main .result-budget-total span",
      "main .job-takeoff-title",
      "main .result-note",
      "main .calc-panel h2",
      "main .calc-results h2",
      "main .toc-box h2",
      "main .sidebar-panel h2",
      "main .sidebar-panel h3",
      "main .home-guides-index-title",
      "main .scenario-box-title",
      "main .prose h2",
      "main .prose h3",
      "#mn-consent-banner h2",
      "#mn-consent-banner p",
      "#mn-consent-banner a",
      "#mn-consent-banner button",
      "#mn-consent-modal h2",
      "#mn-consent-modal p",
      "#mn-consent-modal strong",
      "#mn-consent-modal button",
      "footer .footer-col h3",
      "footer .footer-col a",
      "footer .footer-col button",
      "footer .footer-bottom > span",
      ".ad-label"
    ].join(", ");

    document.querySelectorAll(selectors).forEach((el) => translateElement(el, lang));

    // Special handling for copyright suffix in .footer-bottom > span when year node sits before text
    document.querySelectorAll("footer .footer-bottom > span").forEach((spanEl) => {
      const curYear = spanEl.querySelector("[data-current-year]");
      if (!curYear) return;
      const lastText = Array.from(spanEl.childNodes).filter((n) => n.nodeType === Node.TEXT_NODE).pop();
      if (!lastText) return;
      if (!spanEl.hasAttribute("data-i18n-copy-en")) {
        spanEl.setAttribute("data-i18n-copy-en", lastText.nodeValue);
      }
      const origCopy = spanEl.getAttribute("data-i18n-copy-en");
      if (lang === "en") {
        lastText.nodeValue = origCopy;
      } else {
        lastText.nodeValue = " BuildMath.site. " + t("All rights reserved.", lang);
      }
    });

    // Inputs placeholders
    const placeholderInputs = document.querySelectorAll(
      "#mn-hero-search-input, #home-calc-search, #calc-dir-search, #guide-dir-search, #mn-unit-price, [data-filter-search]"
    );
    placeholderInputs.forEach((input) => {
      if (!input.hasAttribute("data-i18n-ph-en") && input.placeholder) {
        input.setAttribute("data-i18n-ph-en", input.placeholder);
      }
      const origPh = input.getAttribute("data-i18n-ph-en");
      if (origPh) input.placeholder = lang === "en" ? origPh : t(origPh, lang);
    });

    translateSubtree(document, lang);
  }

  function updateLanguageButtons(lang) {
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      const btnLang = btn.getAttribute("data-lang-btn");
      btn.setAttribute("aria-pressed", btnLang === lang ? "true" : "false");
    });
  }

  function applyLanguage(lang) {
    const safeLang = SUPPORTED.includes(lang) ? lang : "en";
    document.documentElement.lang = safeLang;
    document.documentElement.dir = safeLang === "ar" ? "rtl" : "ltr";
    updateLanguageButtons(safeLang);
    translateTextNodes(safeLang);
    saveLang(safeLang);
    window.dispatchEvent(new CustomEvent("bm:lang-changed", { detail: { lang: safeLang } }));
  }

  function getInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlLang = params.get("lang");
      if (urlLang && SUPPORTED.includes(urlLang.toLowerCase())) {
        return urlLang.toLowerCase();
      }
    } catch {}
    return getStoredLang();
  }

  document.addEventListener("DOMContentLoaded", () => {
    const initial = getInitialLang();
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLanguage(btn.getAttribute("data-lang-btn"));
      });
    });
    if (initial !== "en") {
      applyLanguage(initial);
    } else {
      document.documentElement.dir = "ltr";
      updateLanguageButtons("en");
    }
  });

  window.BuildMathI18n = {
    getLang: getStoredLang,
    setLang: applyLanguage,
    t,
    translateDynamic: translateDynamicText,
    translateSubtree
  };
})();
