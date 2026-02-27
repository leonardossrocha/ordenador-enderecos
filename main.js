// Initialize Lucide Icons
lucide.createIcons();

function processAddresses() {
  const inputText = document.getElementById("addressInput").value;
  const startLocation = document.getElementById("startLocation").value.trim();
  const resultsArea = document.getElementById("resultsArea");
  const linksContainer = document.getElementById("linksContainer");

  // Clear previous results
  linksContainer.innerHTML = "";

  // Split text into array by new line, remove empty lines and trim spaces
  let addresses = inputText
    .split("\n")
    .map((addr) => addr.trim())
    .filter((addr) => addr !== "");

  if (addresses.length === 0) {
    alert("Por favor, cole pelo menos um endereço.");
    return;
  }

  // Google maps URL structure: https://www.google.com/maps/dir/Origem/Destino1/Destino2/...
  const baseUrl = "https://www.google.com/maps/dir/";

  // We need to chunk the addresses into groups of 9 (or 10) because of Google's URL limits.
  // If there's a start location, we can only add 9 destinations per link.
  const chunkSize = startLocation ? 9 : 10;
  const chunks = [];

  for (let i = 0; i < addresses.length; i += chunkSize) {
    chunks.push(addresses.slice(i, i + chunkSize));
  }

  chunks.forEach((chunk, index) => {
    let routeUrl = baseUrl;

    // Add start location to the first chunk, or to all chunks if you want her to always start from home
    if (startLocation) {
      routeUrl += encodeURIComponent(startLocation) + "/";
    }

    // Add destinations
    const encodedAddresses = chunk
      .map((addr) => encodeURIComponent(addr))
      .join("/");
    routeUrl += encodedAddresses;

    // Create the UI element for the link
    const linkCard = document.createElement("div");
    linkCard.className =
      "bg-white border border-slate-200 p-4 rounded-lg flex items-center justify-between hover:border-blue-300 transition-colors shadow-sm";

    const linkInfo = document.createElement("div");
    linkInfo.innerHTML = `
                    <h3 class="font-semibold text-slate-800">Lote ${index + 1} (${chunk.length} visitas)</h3>
                    <p class="text-xs text-slate-500 truncate max-w-[200px] sm:max-w-sm md:max-w-md">
                        Inclui: ${chunk[0]} ...
                    </p>
                `;

    const linkAction = document.createElement("a");
    linkAction.href = routeUrl;
    linkAction.target = "_blank"; // Opens in new tab
    linkAction.className =
      "shrink-0 bg-blue-50 text-blue-600 hover:bg-blue-100 font-medium py-2 px-4 rounded-md text-sm flex items-center gap-2 transition-colors";
    linkAction.innerHTML = `Abrir no Maps <i data-lucide="external-link" class="w-4 h-4"></i>`;

    linkCard.appendChild(linkInfo);
    linkCard.appendChild(linkAction);
    linksContainer.appendChild(linkCard);
  });

  // Re-initialize icons for newly added elements
  lucide.createIcons();

  // Show results
  resultsArea.classList.remove("hidden");
}
