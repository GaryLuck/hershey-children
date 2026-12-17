const gallery = document.querySelector("#gallery");

function setView(card, person, view) {
  if (view === "adult" && (!person.adult || person.ambiguous)) {
    view = "childhood";
  }

  const image = card.querySelector(".portrait-button img");
  const button = card.querySelector(".portrait-button");
  const label = card.querySelector(".view-label");
  const adultButton = card.querySelector("[data-action='adult']");
  const childhoodButton = card.querySelector("[data-action='childhood']");

  const isChildhood = view === "childhood";
  const source = isChildhood ? person.childhood : person.adult;
  image.src = source;
  image.alt = isChildhood
    ? `${person.name}: childhood view from the 1901 Sunnyside School class photograph`
    : `Adult portrait of ${person.name} from the source PDF`;
  button.dataset.view = view;
  button.setAttribute("aria-label", isChildhood
    ? `Showing childhood view for ${person.name}. Show adult portrait`
    : `Showing adult view for ${person.name}. Show childhood view`);
  label.textContent = isChildhood ? "Childhood view" : "Adult view";
  adultButton.setAttribute("aria-pressed", String(!isChildhood));
  childhoodButton.setAttribute("aria-pressed", String(isChildhood));
  button.dataset.nextView = isChildhood ? "adult" : "childhood";
}

function createCard(person) {
  const article = document.createElement("article");
  article.className = "person-card";

  const knownPair = Boolean(person.adult) && !person.ambiguous;
  const sourceWarning = person.ambiguous
    ? "The PDF identifies this person as unknown. No confirmed adult portrait or identity is available."
    : "The individual childhood image could not be confirmed in the PDF. The childhood view shows the original 1901 class photograph.";

  article.innerHTML = `
    <button class="portrait-button" type="button" data-view="childhood" data-next-view="${knownPair ? "adult" : "childhood"}">
      <img src="${person.childhood}" alt="${person.name}: childhood view from the 1901 Sunnyside School class photograph" loading="lazy" width="900" height="1100">
    </button>
    <div class="person-content">
      <h3>${person.name}</h3>
      <p class="view-label">Childhood view</p>
      <p class="caption">${person.caption}</p>
      ${person.ambiguous || !person.adult ? `<p class="ambiguity">${sourceWarning}</p>` : ""}
      <p class="ambiguity">Childhood pair status: individual placement in the 1901 class photograph is not labeled in the PDF.</p>
      <div class="person-actions" aria-label="Change photograph view">
        <button class="view-button" type="button" data-action="adult" aria-pressed="false" ${knownPair ? "" : "disabled"}>Show adult</button>
        <button class="view-button secondary" type="button" data-action="childhood" aria-pressed="true">Show childhood</button>
      </div>
    </div>
  `;

  article.dataset.person = person.name;

  const portraitButton = article.querySelector(".portrait-button");
  portraitButton.addEventListener("click", () => {
    const nextView = portraitButton.dataset.nextView;
    setView(article, person, nextView);
  });

  article.querySelector("[data-action='adult']").addEventListener("click", () => setView(article, person, "adult"));
  article.querySelector("[data-action='childhood']").addEventListener("click", () => setView(article, person, "childhood"));

  setView(article, person, "childhood");
  return article;
}

window.PEOPLE.forEach((person) => gallery.append(createCard(person)));
