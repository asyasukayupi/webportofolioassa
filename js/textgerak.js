
  const titleText = "TENTANG SAYA...";
  const titleElement = document.getElementById("typing-title");
  let titleIndex = 0;

  function typeTitle() {
    if (titleIndex < titleText.length) {
      titleElement.innerHTML += titleText.charAt(titleIndex);
      titleIndex++;
      setTimeout(typeTitle, 100); // kecepatan ketik (ms)
    }
  }

  window.addEventListener("load", typeTitle);