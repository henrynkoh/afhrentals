const heroImages = Array.from(document.querySelectorAll(".hero-bg img"));
let heroIndex = 0;

setInterval(() => {
  heroImages[heroIndex].classList.remove("active");
  heroIndex = (heroIndex + 1) % heroImages.length;
  heroImages[heroIndex].classList.add("active");
}, 4200);

const listings = [
  {
    id: "1713-winterwood-drive",
    title: "1713 Winterwood Drive",
    city: "Centralia",
    region: "lewis",
    address: "1713 Winterwood Drive, Centralia, WA 98531",
    rent: 2585,
    beds: 3,
    baths: 2,
    availability: "Source listing reviewed",
    squareFeet: "2,100 sq ft",
    verified: false,
    featured: true,
    tour: false,
    contact: "source@zillow.example",
    phone: "(206) 555-0100",
    description: "Beautifully maintained 2,100+ sqft Centralia home on a desirable hilltop cul-de-sac in Winterwood. The property includes 3 oversized bedrooms, 2 updated bathrooms, open concept living and dining areas, a huge 3-car garage, storage shed, private hot tub, fully fenced backyard, territorial views, RV parking, and an automatic gas backup generator.",
    tags: ["Lewis County", "Centralia", "Zillow source", "3 beds", "3-car garage", "Hot tub", "RV parking"],
    image: "https://photos.zillowstatic.com/fp/961ffb4b6cb18f17d55a0547f370555b-cc_ft_960.jpg",
    sourceUrl: "https://www.zillow.com/homedetails/1713-Winterwood-Dr-Centralia-WA-98531/79777645_zpid/",
    details: [
      ["Status", "Sold"],
      ["Sale price", "$545,000"],
      ["Zestimate", "$538,100"],
      ["Estimated sales range", "$474,000 - $613,000"],
      ["Rent Zestimate", "$2,585/mo"],
      ["Price per sqft", "$260/sqft"],
      ["Home type", "Single Family Residence"],
      ["Year built", "2005"],
      ["Lot size", "0.32 acres"],
      ["Garage", "3 attached spaces"],
      ["Parking", "Driveway, attached garage, RV parking"],
      ["Stories", "1"],
      ["Heating", "90%+ high efficiency, forced air, electric, natural gas"],
      ["Cooling", "Central air, forced air"],
      ["Flooring", "Laminate, carpet"],
      ["Appliances", "Dishwasher, disposal, dryer, microwave, refrigerator, stove/range, washer"],
      ["Interior features", "Bath off primary, ceiling fans, dining room, skylights, vaulted ceilings, walk-in closets, wired for generator"],
      ["Exterior / site", "Cul-de-sac, dead end street, paved sidewalk, partially fenced, garden space, patio, outbuilding, hot tub/spa"],
      ["View", "Territorial"],
      ["Utilities", "Public water, sewer connected, City of Centralia electric/water/sewer"],
      ["Parcel number", "020951004014"],
      ["Subdivision", "Winterwood"],
      ["Nearby schools", "Oakview Elementary, Centralia Middle, Centralia High"],
      ["Listed by", "Donald L. Stark, Keller Williams South Sound"],
      ["MLS source", "NWMLS as distributed by MLS GRID, MLS #2417790"],
      ["Zillow checked", "7 hours before source fetch"],
      ["Listing updated", "December 15, 2025 at 04:02am"],
      ["Price history", "Sold Nov. 14, 2025 for $545,000"]
    ]
  },
  {
    id: "3571-cassie-drive-sw",
    title: "3571 Cassie Drive SW",
    city: "Tumwater",
    region: "thurston",
    address: "3571 Cassie Drive SW, Tumwater, WA 98512",
    rent: 3445,
    beds: 4,
    baths: 3,
    availability: "Source listing reviewed",
    squareFeet: "2,621 sq ft",
    verified: false,
    featured: true,
    tour: false,
    contact: "source@zillow.example",
    phone: "(206) 555-0100",
    description: "Tumwater single family residence backed by protected Percival Creek greenspace. The 4BR/2.5BA layout includes light-filled living and dining areas, granite kitchen, walk-in pantry, backyard patio, upstairs primary suite, three additional bedrooms, laundry, and a 3-car garage with finished bonus room.",
    tags: ["Thurston County", "Tumwater", "Zillow source", "4 beds", "3-car garage", "Built 2016"],
    image: "https://images.homes.com/listings/102/4672909044-399893002/3571-cassie-dr-sw-tumwater-wa-primaryphoto.jpg",
    sourceUrl: "https://www.zillow.com/homedetails/3571-Cassie-Dr-SW-Tumwater-WA-98512/157433994_zpid/",
    details: [
      ["Status", "Sold"],
      ["Sale price", "$750,000"],
      ["Zestimate", "$763,300"],
      ["Rent Zestimate", "$3,445/mo"],
      ["Price per sqft", "$286/sqft"],
      ["Home type", "Single Family Residence"],
      ["Year built", "2016"],
      ["Lot size", "9,408 sqft"],
      ["Garage", "3 attached covered spaces"],
      ["Stories", "2"],
      ["Heating", "Fireplace, heat pump, electric, natural gas"],
      ["Cooling", "Heat pump"],
      ["Flooring", "Engineered hardwood, carpet"],
      ["Appliances", "Dishwasher, disposal, double oven, dryer, microwave, refrigerator, stove/range, washer"],
      ["Interior features", "Bath off primary, French doors, double-pane/storm windows, gas fireplace, walk-in pantry"],
      ["Exterior / site", "Backyard patio, protected Percival Creek greenspace, sprinkler system"],
      ["Utilities", "Public water, sewer available, Puget Sound Energy electric"],
      ["HOA", "$900 annually"],
      ["Parcel number", "40380000700"],
      ["Nearby schools", "Tumwater Hill Elementary, Tumwater Middle, A G West Black Hills High"],
      ["Listed by", "Felix Rodriguez, Quorum Real Estate Prop. Mgmt."],
      ["MLS source", "NWMLS as distributed by MLS GRID, MLS #2404943"],
      ["Zillow checked", "7 hours before source fetch"],
      ["Listing updated", "February 13, 2026 at 04:03am"]
    ]
  },
  {
    id: "evergreen-care-home",
    title: "Evergreen Care Home",
    city: "Seattle",
    region: "king",
    address: "North Seattle, WA",
    rent: 6800,
    beds: 6,
    baths: 3,
    availability: "Available now",
    squareFeet: "2,980 sq ft",
    verified: true,
    featured: false,
    tour: false,
    contact: "owner@evergreencare.example",
    phone: "(206) 555-0134",
    description: "A verified owner-posted AFH rental with private rooms, flexible common areas, and quick access to Seattle hospitals and transit.",
    tags: ["Verified owner", "Move-in ready", "Private rooms"],
    image: "https://images.unsplash.com/photo-1605146769289-440113cc3d00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "lakeview-adult-family-home",
    title: "Lakeview Adult Family Home",
    city: "Renton",
    region: "king",
    address: "Renton Highlands, WA",
    rent: 7200,
    beds: 5,
    baths: 3,
    availability: "Available in 30 days",
    squareFeet: "3,120 sq ft",
    verified: false,
    featured: false,
    tour: false,
    contact: "leasing@lakeviewafh.example",
    phone: "(425) 555-0188",
    description: "Updated Renton home with a large yard, practical caregiver workflow, and comfortable resident spaces close to local services.",
    tags: ["Updated kitchen", "Near transit", "Large yard"],
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "harbor-ridge-afh",
    title: "Harbor Ridge AFH",
    city: "Tacoma",
    region: "pierce",
    address: "North Tacoma, WA",
    rent: 5950,
    beds: 6,
    baths: 2,
    availability: "Available now",
    squareFeet: "2,640 sq ft",
    verified: false,
    featured: false,
    tour: false,
    contact: "info@harborridge.example",
    phone: "(253) 555-0161",
    description: "Accessible Pierce County rental on a quiet street with a functional layout for adult family home operations.",
    tags: ["Owner listed", "Accessible", "Quiet street"],
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "cascade-view-residence",
    title: "Cascade View Residence",
    city: "Everett",
    region: "snohomish",
    address: "Everett, WA",
    rent: 6400,
    beds: 4,
    baths: 2,
    availability: "Available next month",
    squareFeet: "2,350 sq ft",
    verified: true,
    featured: false,
    tour: false,
    contact: "owner@cascadeview.example",
    phone: "(425) 555-0117",
    description: "Recently updated Snohomish County home with an open layout, verified owner details, and a calm residential setting.",
    tags: ["Verified", "Recently updated", "Open layout"],
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "northgate-afh-rental",
    title: "Northgate AFH Rental",
    city: "Seattle",
    region: "king",
    address: "Northgate, Seattle, WA",
    rent: 7500,
    beds: 6,
    baths: 3,
    availability: "Tour available",
    squareFeet: "3,400 sq ft",
    verified: true,
    featured: true,
    tour: true,
    contact: "leasing@northgateafh.example",
    phone: "(206) 555-0199",
    description: "Featured Seattle listing with high visibility, verified owner information, strong transit access, and tours available.",
    tags: ["Featured", "High visibility", "Tour available"],
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "puyallup-garden-home",
    title: "Puyallup Garden Home",
    city: "Puyallup",
    region: "pierce",
    address: "South Hill, Puyallup, WA",
    rent: 5700,
    beds: 5,
    baths: 2,
    availability: "Available now",
    squareFeet: "2,520 sq ft",
    verified: false,
    featured: false,
    tour: false,
    contact: "hello@puyallupgarden.example",
    phone: "(253) 555-0128",
    description: "Garden-access AFH rental with straightforward owner contact, flexible rooms, and a residential South Hill location.",
    tags: ["Garden access", "Owner contact", "Saved often"],
    image: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
  }
];

const listingGrid = document.querySelector("#listingGrid");
const searchInput = document.querySelector("#searchInput");
const regionSelect = document.querySelector("#regionSelect");
const bedSelect = document.querySelector("#bedSelect");
const priceSelect = document.querySelector("#priceSelect");
const verifiedOnly = document.querySelector("#verifiedOnly");
const featuredOnly = document.querySelector("#featuredOnly");
const tourOnly = document.querySelector("#tourOnly");
const clearFilters = document.querySelector("#clearFilters");
const resultCount = document.querySelector("#resultCount");
const listingModal = document.querySelector("#listingModal");
const listingDetailContent = document.querySelector("#listingDetailContent");
const newListingForm = document.querySelector("#newListingForm");
const resetListingForm = document.querySelector("#resetListingForm");
const listingFormMessage = document.querySelector("#listingFormMessage");
const listingSourceInput = document.querySelector("#listingSourceInput");
const listingSourceText = document.querySelector("#listingSourceText");
const analyzeListingSource = document.querySelector("#analyzeListingSource");
const clearListingImport = document.querySelector("#clearListingImport");
const importMessage = document.querySelector("#importMessage");
const onboardingForm = document.querySelector("#onboardingForm");
const onboardingBack = document.querySelector("#onboardingBack");
const onboardingNext = document.querySelector("#onboardingNext");
const onboardingFinish = document.querySelector("#onboardingFinish");
const onboardingMessage = document.querySelector("#onboardingMessage");
const onboardingSummary = document.querySelector("#onboardingSummary");
const onboardingResult = document.querySelector("#onboardingResult");
const onboardingSteps = Array.from(document.querySelectorAll("[data-onboarding-step]"));
const onboardingDots = Array.from(document.querySelectorAll("[data-step-dot]"));
const ownerOnboardingFields = Array.from(document.querySelectorAll(".owner-onboarding"));
const renterOnboardingFields = Array.from(document.querySelectorAll(".renter-onboarding"));
const defaultListingImage = "https://images.unsplash.com/photo-1605146769289-440113cc3d00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80";

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0
});

function createListingId(title) {
  const slug = title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `${slug || "listing"}-${Date.now()}`;
}

function resetMarketplaceFilters() {
  searchInput.value = "";
  regionSelect.value = "all";
  bedSelect.value = "all";
  priceSelect.value = "all";
  verifiedOnly.checked = false;
  featuredOnly.checked = false;
  tourOnly.checked = false;
}

function parseSquareFeet(value) {
  if (typeof value === "number") return value;
  return Number(String(value || "").replace(/[^0-9]/g, ""));
}

function inferRegionFromText(text) {
  const normalized = text.toLowerCase();
  if (normalized.includes("centralia") || normalized.includes("chehalis") || normalized.includes("98531")) return "lewis";
  if (normalized.includes("tumwater") || normalized.includes("olympia") || normalized.includes("lacey") || normalized.includes("98512")) return "thurston";
  if (normalized.includes("tacoma") || normalized.includes("puyallup")) return "pierce";
  if (normalized.includes("everett") || normalized.includes("snohomish")) return "snohomish";
  return "king";
}

function titleFromSourceUrl(url) {
  const match = url.match(/homedetails\/([^/]+)/i) || url.match(/\/property\/([^/]+)/i);
  if (!match) return "";
  return match[1]
    .replace(/-\d{5}(?:-\d+)?(?:_zpid)?$/i, "")
    .replace(/-/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function knownListingFromSource(source) {
  const normalized = source.toLowerCase();
  if (normalized.includes("79777645_zpid") || normalized.includes("1713-winterwood")) {
    return listings.find((listing) => listing.id === "1713-winterwood-drive");
  }
  if (normalized.includes("157433994_zpid") || normalized.includes("3571-cassie")) {
    return listings.find((listing) => listing.id === "3571-cassie-drive-sw");
  }
  return null;
}

function parseListingSource(url, pastedText) {
  const source = `${url}\n${pastedText}`.trim();
  const knownListing = knownListingFromSource(source);
  if (knownListing) return { ...knownListing, importConfidence: "Matched a known source listing." };

  const inferredTitle = titleFromSourceUrl(url);
  const addressMatch = pastedText.match(/\d{2,6}\s+[A-Za-z0-9 .'-]+,\s*[A-Za-z .'-]+,\s*WA\s*\d{5}/);
  const rentMatch = source.match(/(?:rent zestimate|rent|\/mo)[^$]{0,30}\$([\d,]+)/i) || source.match(/\$([\d,]+)\s*\/mo/i);
  const bedsMatch = source.match(/(\d+(?:\.\d+)?)\s*(?:bd|beds?|bedrooms?)/i);
  const bathsMatch = source.match(/(\d+(?:\.\d+)?)\s*(?:ba|baths?|bathrooms?)/i);
  const sqftMatch = source.match(/([\d,]+)\s*(?:sq\.?\s*ft\.?|sqft)/i);
  const builtMatch = source.match(/(?:built|year built)\D{0,20}(\d{4})/i);
  const lotMatch = source.match(/(?:lot size|lot)\D{0,20}([\d,.]+\s*(?:acres?|sqft|sq ft))/i);
  const garageMatch = source.match(/(\d+)[-\s]*(?:car|attached)?\s*garage/i);
  const cityMatch = source.match(/\b(Centralia|Tumwater|Olympia|Lacey|Seattle|Tacoma|Puyallup|Everett|Renton)\b/i);
  const title = inferredTitle || addressMatch?.[0]?.split(",")[0] || "";
  const details = [
    builtMatch && ["Year built", builtMatch[1]],
    lotMatch && ["Lot size", lotMatch[1]],
    garageMatch && ["Garage", `${garageMatch[1]} spaces`],
    url && ["Source URL", url]
  ].filter(Boolean);

  return {
    id: createListingId(title || "imported-listing"),
    title,
    city: cityMatch?.[1] || "",
    region: inferRegionFromText(source),
    address: addressMatch?.[0] || title,
    rent: rentMatch ? Number(rentMatch[1].replace(/,/g, "")) : "",
    beds: bedsMatch ? Number(bedsMatch[1]) : "",
    baths: bathsMatch ? Number(bathsMatch[1]) : "",
    availability: "Source listing reviewed",
    squareFeet: sqftMatch ? `${Number(sqftMatch[1].replace(/,/g, "")).toLocaleString()} sq ft` : "",
    verified: false,
    featured: false,
    tour: false,
    contact: "",
    phone: "",
    description: pastedText.trim() || `Imported from ${url || "pasted listing data"}. Review and complete any missing details before publishing.`,
    tags: ["Imported", url.includes("zillow") ? "Zillow source" : url.includes("redfin") ? "Redfin source" : "External source"],
    image: "",
    sourceUrl: url,
    details,
    importConfidence: "Parsed available URL/text. Review missing fields before publishing."
  };
}

function setListingField(name, value) {
  const field = newListingForm.elements.namedItem(name);
  if (!field) return;
  field.value = value ?? "";
}

function setListingCheckbox(name, checked) {
  const field = newListingForm.elements.namedItem(name);
  if (!field) return;
  field.checked = Boolean(checked);
}

function fillListingForm(listing) {
  setListingField("title", listing.title || "");
  setListingField("city", listing.city || "");
  setListingField("region", listing.region || "");
  setListingField("address", listing.address || "");
  setListingField("rent", listing.rent || "");
  setListingField("beds", listing.beds || "");
  setListingField("baths", listing.baths || "");
  setListingField("squareFeet", parseSquareFeet(listing.squareFeet) || "");
  setListingField("availability", listing.availability || "Source listing reviewed");
  setListingField("contact", listing.contact || "");
  setListingField("phone", listing.phone || "");
  setListingField("image", listing.image || "");
  setListingField("description", listing.description || "");
  setListingField("tags", listing.tags?.join(", ") || "");
  setListingCheckbox("verified", listing.verified);
  setListingCheckbox("featured", listing.featured);
  setListingCheckbox("tour", listing.tour);
  setListingField("sourceUrl", listing.sourceUrl || listingSourceInput.value.trim());
  setListingField("detailsJson", JSON.stringify(listing.details || []));
}

let onboardingStep = 1;

function getOnboardingRole() {
  return new FormData(onboardingForm).get("onboardingRole") || "renter";
}

function setFieldRequired(fields, required) {
  fields.forEach((field) => {
    const input = field.querySelector("input, select, textarea");
    if (input) input.required = required;
  });
}

function updateOnboarding() {
  const role = getOnboardingRole();
  onboardingSteps.forEach((step) => {
    const isActive = Number(step.dataset.onboardingStep) === onboardingStep;
    step.hidden = !isActive;
    step.classList.toggle("active", isActive);
  });
  onboardingDots.forEach((dot) => {
    dot.classList.toggle("active", Number(dot.dataset.stepDot) <= onboardingStep);
  });
  ownerOnboardingFields.forEach((field) => {
    field.hidden = role !== "owner";
  });
  renterOnboardingFields.forEach((field) => {
    field.hidden = role !== "renter";
  });
  setFieldRequired(ownerOnboardingFields, role === "owner");
  setFieldRequired(renterOnboardingFields, role === "renter");
  onboardingBack.hidden = onboardingStep === 1;
  onboardingNext.hidden = onboardingStep === 3;
  onboardingFinish.hidden = onboardingStep !== 3;
  onboardingMessage.textContent = "";
  onboardingSummary.textContent = role === "owner"
    ? "Finish setup to continue into the AFH listing intake form."
    : "Finish setup to continue into the marketplace with your renter preferences ready.";
}

function validateCurrentOnboardingStep() {
  const activeStep = onboardingSteps.find((step) => Number(step.dataset.onboardingStep) === onboardingStep);
  const controls = Array.from(activeStep.querySelectorAll("input, select, textarea"));
  return controls.every((control) => control.checkValidity() || control.reportValidity());
}

function nearestPriceFilterValue(targetRent) {
  const options = Array.from(priceSelect.options)
    .map((option) => Number(option.value))
    .filter(Boolean)
    .sort((a, b) => a - b);
  return options.find((value) => targetRent <= value) || "all";
}

function saveOnboardingProfile(profile) {
  localStorage.setItem("afh_onboarding_profile", JSON.stringify(profile));
}

function applyOnboardingProfile(profile) {
  if (profile.role === "owner") {
    newListingForm.elements.city.value = profile.businessCity || "";
    newListingForm.elements.contact.value = profile.email;
    newListingForm.elements.phone.value = profile.phone;
    listingFormMessage.textContent = "Owner profile applied. Add property details to publish your listing.";
    return;
  }

  resetMarketplaceFilters();
  searchInput.value = profile.preferredCity || "";
  if (profile.targetRent) priceSelect.value = String(nearestPriceFilterValue(Number(profile.targetRent)));
  renderListings();
}

function renderOnboardingResult(profile) {
  const destination = profile.role === "owner" ? "#list-afh" : "#marketplace";
  const cta = profile.role === "owner" ? "Continue to Listing Form" : "View Matching Listings";
  onboardingResult.hidden = false;
  onboardingResult.innerHTML = `
    <h4>${profile.role === "owner" ? "Owner setup complete" : "Renter setup complete"}</h4>
    <p>${profile.name}, your ${profile.role} profile was saved locally. ${profile.role === "owner" ? "Your contact details were applied to the listing form." : "Your city and rent preferences were applied to marketplace filters."}</p>
    <a class="button primary" href="${destination}">${cta}</a>
  `;
}

function renderListings() {
  const query = searchInput.value.trim().toLowerCase();
  const region = regionSelect.value;
  const minBeds = bedSelect.value === "all" ? 0 : Number(bedSelect.value);
  const maxRent = priceSelect.value === "all" ? Infinity : Number(priceSelect.value);
  const filtered = listings.filter((listing) => {
    const searchable = `${listing.title} ${listing.city} ${listing.rent} ${listing.beds} ${listing.tags.join(" ")}`.toLowerCase();
    return (
      searchable.includes(query) &&
      (region === "all" || listing.region === region) &&
      listing.beds >= minBeds &&
      listing.rent <= maxRent &&
      (!verifiedOnly.checked || listing.verified) &&
      (!featuredOnly.checked || listing.featured) &&
      (!tourOnly.checked || listing.tour)
    );
  });

  resultCount.textContent = `${filtered.length} of ${listings.length} listings`;
  listingGrid.innerHTML = filtered.map((listing) => `
    <article class="listing-card">
      <img src="${listing.image}" alt="${listing.title}" />
      <div class="listing-body">
        <h3>${listing.title}</h3>
        <p>${listing.city}, Washington</p>
        <strong>${currencyFormatter.format(listing.rent)}/mo · ${listing.beds} beds</strong>
        <div class="listing-meta">
          ${listing.tags.map((tag) => `<span class="pill">${tag}</span>`).join("")}
        </div>
        <button class="button outline listing-open" type="button" data-listing-id="${listing.id}">View listing</button>
      </div>
    </article>
  `).join("") || `<p class="empty-state">No listings match those filters. Clear filters or broaden your search.</p>`;
}

function openListingDetail(listingId) {
  const listing = listings.find((item) => item.id === listingId);
  if (!listing) return;
  const detailRows = listing.details?.length
    ? `
      <section class="detail-panel">
        <h4>Property Facts</h4>
        <dl class="property-facts">
          ${listing.details.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join("")}
        </dl>
      </section>
    `
    : "";

  listingDetailContent.innerHTML = `
    <div class="detail-hero">
      <img src="${listing.image}" alt="${listing.title}" />
      <div class="detail-summary">
        <p class="eyebrow">${listing.city}, Washington</p>
        <h3 id="listingDetailTitle">${listing.title}</h3>
        <p>${listing.address}</p>
        <div class="detail-price">${currencyFormatter.format(listing.rent)}/mo</div>
      </div>
    </div>
    <div class="detail-content">
      <div>
        <div class="detail-facts">
          <div class="detail-fact"><strong>${listing.beds}</strong><span>Beds</span></div>
          <div class="detail-fact"><strong>${listing.baths}</strong><span>Baths</span></div>
          <div class="detail-fact"><strong>${listing.squareFeet}</strong><span>Size</span></div>
        </div>
        <section class="detail-panel">
          <h4>Listing Details</h4>
          <p>${listing.description}</p>
          <div class="listing-meta">
            ${listing.tags.map((tag) => `<span class="pill">${tag}</span>`).join("")}
          </div>
        </section>
        ${detailRows}
      </div>
      <aside class="detail-panel">
        <h4>Owner Contact</h4>
        <p><strong>${listing.availability}</strong></p>
        <p>${listing.contact}<br />${listing.phone}</p>
        <div class="detail-actions">
          <a class="button primary" href="mailto:${listing.contact}?subject=${encodeURIComponent(`AFH rental inquiry: ${listing.title}`)}">Email owner</a>
          <a class="button outline" href="tel:${listing.phone.replace(/[^0-9]/g, "")}">Call owner</a>
          ${listing.sourceUrl ? `<a class="button outline" href="${listing.sourceUrl}" target="_blank" rel="noreferrer">View source</a>` : ""}
          <button class="button outline" type="button" data-save-listing>Save listing</button>
          ${listing.tour ? `<button class="button outline" type="button" data-tour-listing>Request tour</button>` : ""}
        </div>
        <p class="detail-note" id="detailActionMessage">Demo listing detail. Actions are wired locally for review.</p>
      </aside>
    </div>
  `;

  listingModal.classList.add("open");
  listingModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  listingModal.querySelector(".detail-close").focus();
}

function closeListingDetail() {
  listingModal.classList.remove("open");
  listingModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

[searchInput, regionSelect, bedSelect, priceSelect, verifiedOnly, featuredOnly, tourOnly].forEach((control) => {
  control.addEventListener("input", renderListings);
  control.addEventListener("change", renderListings);
});

clearFilters.addEventListener("click", () => {
  resetMarketplaceFilters();
  renderListings();
});

renderListings();

listingGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-listing-id]");
  if (!button) return;
  openListingDetail(button.dataset.listingId);
});

listingModal.addEventListener("click", (event) => {
  if (event.target.closest("[data-close-listing]")) {
    closeListingDetail();
    return;
  }

  if (event.target.closest("[data-save-listing]")) {
    listingModal.querySelector("#detailActionMessage").textContent = "Listing saved in this local demo.";
  }

  if (event.target.closest("[data-tour-listing]")) {
    listingModal.querySelector("#detailActionMessage").textContent = "Tour request drafted in this local demo.";
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && listingModal.classList.contains("open")) {
    closeListingDetail();
  }
});

newListingForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!newListingForm.reportValidity()) return;

  const formData = new FormData(newListingForm);
  const title = formData.get("title").trim();
  const tags = formData
    .get("tags")
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);

  const newListing = {
    id: createListingId(title),
    title,
    city: formData.get("city").trim(),
    region: formData.get("region"),
    address: formData.get("address").trim(),
    rent: Number(formData.get("rent")),
    beds: Number(formData.get("beds")),
    baths: Number(formData.get("baths")),
    availability: formData.get("availability"),
    squareFeet: `${Number(formData.get("squareFeet")).toLocaleString()} sq ft`,
    verified: formData.has("verified"),
    featured: formData.has("featured"),
    tour: formData.has("tour") || formData.get("availability") === "Tour available",
    contact: formData.get("contact").trim(),
    phone: formData.get("phone").trim(),
    description: formData.get("description").trim(),
    tags: tags.length ? tags : ["Owner listed"],
    image: formData.get("image").trim() || defaultListingImage,
    sourceUrl: formData.get("sourceUrl") || "",
    details: JSON.parse(formData.get("detailsJson") || "[]")
  };

  listings.unshift(newListing);
  resetMarketplaceFilters();
  renderListings();
  newListingForm.reset();
  listingFormMessage.textContent = `"${newListing.title}" was published to the marketplace.`;
  document.querySelector("#marketplace").scrollIntoView({ behavior: "smooth" });
});

resetListingForm.addEventListener("click", () => {
  newListingForm.reset();
  listingFormMessage.textContent = "";
});

analyzeListingSource.addEventListener("click", () => {
  const sourceUrl = listingSourceInput.value.trim();
  const pastedText = listingSourceText.value.trim();
  if (!sourceUrl && !pastedText) {
    importMessage.textContent = "Paste a listing link or copied listing text first.";
    return;
  }

  analyzeListingSource.textContent = "Analyzing...";
  importMessage.textContent = "Reading the link and preparing the form...";

  try {
    const importedListing = parseListingSource(sourceUrl, pastedText);
    fillListingForm(importedListing);
    importMessage.textContent = `${importedListing.importConfidence} Review contact details, then publish.`;
    listingFormMessage.textContent = "Form autofilled from import. Required owner email and phone may still need your real contact details.";
    newListingForm.scrollIntoView({ behavior: "smooth", block: "start" });
    newListingForm.elements.namedItem("contact")?.focus();
  } catch (error) {
    importMessage.textContent = `Import could not complete: ${error.message}`;
  } finally {
    analyzeListingSource.textContent = "Analyze & Autofill";
  }
});

clearListingImport.addEventListener("click", () => {
  listingSourceInput.value = "";
  listingSourceText.value = "";
  setListingField("sourceUrl", "");
  setListingField("detailsJson", "");
  importMessage.textContent = "";
});

onboardingForm.addEventListener("change", (event) => {
  if (event.target.name === "onboardingRole") updateOnboarding();
});

onboardingNext.addEventListener("click", () => {
  if (!validateCurrentOnboardingStep()) return;
  onboardingStep = Math.min(3, onboardingStep + 1);
  updateOnboarding();
});

onboardingBack.addEventListener("click", () => {
  onboardingStep = Math.max(1, onboardingStep - 1);
  updateOnboarding();
});

onboardingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!validateCurrentOnboardingStep()) return;
  const role = getOnboardingRole();
  const formData = new FormData(onboardingForm);
  const profile = {
    role,
    name: formData.get("onboardingName").trim(),
    email: formData.get("onboardingEmail").trim(),
    phone: formData.get("onboardingPhone").trim(),
    businessName: formData.get("businessName")?.trim() || "",
    businessCity: formData.get("businessCity")?.trim() || "",
    preferredCity: formData.get("preferredCity")?.trim() || "",
    targetRent: formData.get("targetRent") || "",
    alerts: formData.has("alerts"),
    savedSearch: formData.has("savedSearch"),
    ownerGuide: formData.has("ownerGuide")
  };
  saveOnboardingProfile(profile);
  applyOnboardingProfile(profile);
  renderOnboardingResult(profile);
  onboardingMessage.textContent = role === "owner"
    ? "Owner onboarding complete. Opening listing intake."
    : "Renter onboarding complete. Opening marketplace.";
  document.querySelector(role === "owner" ? "#list-afh" : "#marketplace").scrollIntoView({ behavior: "smooth" });
});

updateOnboarding();
