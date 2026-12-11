function upDate(previewPic) {
  console.log("Event triggered:", previewPic.alt, previewPic.src);
  const displayBox = document.getElementById("image");
  displayBox.innerHTML = previewPic.alt;
  displayBox.style.backgroundImage = "url('" + previewPic.src + "')";
}

function undo() {
  const displayBox = document.getElementById("image");
  displayBox.style.backgroundImage = "url('')";
  displayBox.innerHTML = "Hover over or focus on an image below to display here.";
}

function addTabFocus() {
  console.log("Page loaded: adding tabindex attributes to gallery images.");
  const images = document.querySelectorAll(".preview");
  for (let i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");
  }
}