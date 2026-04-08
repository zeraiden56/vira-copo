(function () {
  var PDF_FILE = "cardapio.pdf";

  var frame = document.getElementById("pdf-frame");
  var link = document.getElementById("pdf-link");
  var fallback = document.getElementById("fallback");
  var nativeOpen = document.getElementById("open-pdf-native");

  if (!frame) return;

  frame.src = PDF_FILE;
  if (link) link.href = PDF_FILE;
  if (nativeOpen) nativeOpen.href = PDF_FILE;

  frame.addEventListener("error", function () {
    if (fallback) fallback.hidden = false;
  });
})();
