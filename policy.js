// The page and section links remain usable without JavaScript.
const contents = document.querySelector("nav details");
const links = [...contents.querySelectorAll("a")];
const sections = links.map(link => document.getElementById(link.hash.slice(1)));
const mobile = matchMedia("(max-width: 760px)");
const language = document.querySelector(".language");
const printButton = document.querySelector(".print");

function sizeContents() {
  contents.open = !mobile.matches;
}

function highlight() {
  const nearEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 3;
  const marker = Math.min(170, innerHeight / 3);
  let active = 0;
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= marker) active = i;
  });
  if (nearEnd) active = links.length - 1;
  links.forEach((link, i) => {
    if (i === active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
  language.hash = scrollY > 200 ? links[active].hash : "";
}

sizeContents();
mobile.addEventListener("change", sizeContents);
contents.addEventListener("click", event => {
  if (mobile.matches && event.target.closest("a")) contents.open = false;
});
printButton.hidden = false;
printButton.addEventListener("click", () => window.print());
window.addEventListener("scroll", highlight, { passive:true });
window.addEventListener("resize", highlight);
window.addEventListener("pageshow", highlight);
highlight();
