document.getElementById('tileForm').addEventListener('submit', function(e) {
    e.preventDefault();
    calculateTiles();
});

// Sample backend data embedded as JSON. You can extend this array or load it from a server later.
const tileData = [
    { id: '30x30', name: '30X30', length: 0.30, width: 0.30, sqmPerTile: 0.09, tilesPerBox: 9 },
    { id: '30x45-8mm', name: '30X45 8MM', length: 0.30, width: 0.45, sqmPerTile: 0.135, tilesPerBox: 6 },
    { id: '30x60-9mm', name: '30X60 9MM', length: 0.30, width: 0.60, sqmPerTile: 0.18, tilesPerBox: 5 },
    { id: '40x40-12mm', name: '40X40 12MM', length: 0.40, width: 0.40, sqmPerTile: 0.16, tilesPerBox: 5 },
    { id: '20x120-9mm', name: '20X120 9MM', length: 0.20, width: 1.20, sqmPerTile: 0.24, tilesPerBox: 5 },
    { id: '60x60-9mm', name: '60X60 9MM', length: 0.60, width: 0.60, sqmPerTile: 0.36, tilesPerBox: 4 },
    { id: '60x120-9mm', name: '60X120 9MM', length: 0.60, width: 1.20, sqmPerTile: 0.72, tilesPerBox: 2 },
    { id: '60x120-20mm', name: '60X120 20MM', length: 0.60, width: 1.20, sqmPerTile: 0.72, tilesPerBox: 1 },
    { id: '60x120-9mm-3pcs', name: '60X120 9MM (3PCS)', length: 0.60, width: 1.20, sqmPerTile: 0.72, tilesPerBox: 3 },
    { id: '80x80-9mm', name: '80X80 9MM', length: 0.80, width: 0.80, sqmPerTile: 0.64, tilesPerBox: 3 },
    { id: '80x120-9mm', name: '80X120 9MM', length: 0.80, width: 1.20, sqmPerTile: 0.96, tilesPerBox: 2 },
    { id: '80x160-9mm', name: '80X160 9MM', length: 0.80, width: 1.60, sqmPerTile: 1.28, tilesPerBox: 2 },
    { id: '100x200-9mm', name: '100X200 9MM', length: 1.00, width: 2.00, sqmPerTile: 2.00, tilesPerBox: 2 },
    { id: '120x180-9mm', name: '120X180 9MM', length: 1.20, width: 1.80, sqmPerTile: 2.16, tilesPerBox: 2 },
    { id: '120x240-9mm', name: '120X240 9MM', length: 1.20, width: 2.40, sqmPerTile: 2.88, tilesPerBox: 1 },
    { id: '80x240-15mm', name: '80X240 15MM', length: 0.80, width: 2.40, sqmPerTile: 1.92, tilesPerBox: 1 },
    { id: '80x300-12mm', name: '80X300 12MM', length: 0.80, width: 3.00, sqmPerTile: 2.40, tilesPerBox: 1 },
    { id: '120x280-6mm', name: '120X280 6MM', length: 1.20, width: 2.80, sqmPerTile: 3.36, tilesPerBox: 1 },
    { id: '160x320-12mm', name: '160X320 12MM', length: 1.60, width: 3.20, sqmPerTile: 5.12, tilesPerBox: 1 },
    { id: '60x90-20mm', name: '60X90 20MM', length: 0.60, width: 0.90, sqmPerTile: 0.54, tilesPerBox: 1 },
    { id: '60x60-20mm', name: '60X60 20MM', length: 0.60, width: 0.60, sqmPerTile: 0.36, tilesPerBox: 2 },
    { id: '60x120-16mm', name: '60X120 16MM', length: 0.60, width: 1.20, sqmPerTile: 0.72, tilesPerBox: 1 },
    { id: '50x50', name: '50X50', length: 0.50, width: 0.50, sqmPerTile: 0.75, tilesPerBox: 1 }
];

// Populate tile select dropdown
function populateTileSelect() {
    const sel = document.getElementById('tileSelect');
    // Clear existing (keep placeholder and custom if present)
    // remove all but first two options (placeholder + custom)
    while (sel.options.length > 2) sel.remove(2);
    // sort alphabetically for a cleaner list
    const sorted = tileData.slice().sort((a, b) => a.name.localeCompare(b.name));
    sorted.forEach(t => {
        const opt = document.createElement('option');
        opt.value = t.id;
        // format sqm to 3 decimals for consistent display
        const sqm = (typeof t.sqmPerTile === 'number') ? t.sqmPerTile.toFixed(3) : t.sqmPerTile;
        opt.textContent = `${t.name} — ${t.tilesPerBox} pcs/box — ${sqm} m²/tile`;
        sel.appendChild(opt);
    });
}

populateTileSelect();

// When selecting a tile from data, auto-fill fields
document.getElementById('tileSelect').addEventListener('change', function () {
    const val = this.value;
    if (!val || val === 'custom') return; // keep manual
    const tile = tileData.find(t => t.id === val);
    if (!tile) return;
    document.getElementById('tileLength').value = tile.length;
    document.getElementById('tileWidth').value = tile.width;
    document.getElementById('tilesPerBox').value = tile.tilesPerBox;
});

// toggle input groups based on mode
const modeSelector = document.getElementById('inputMode');
function updateInputMode() {
    const mode = modeSelector.value;
    document.getElementById('group-area').style.display = mode === 'area' ? 'block' : 'none';
    document.getElementById('group-tiles').style.display = mode === 'tiles' ? 'block' : 'none';
    document.getElementById('group-skirting').style.display = mode === 'skirting' ? 'block' : 'none';
    document.getElementById('group-tileLength').style.display = mode === 'skirting' ? 'none' : 'block';
    document.getElementById('group-tileWidth').style.display = mode === 'skirting' ? 'none' : 'block';
    document.getElementById('group-tilesPerBox').style.display = mode === 'skirting' ? 'none' : 'block';
    // clear other fields when hiding
    if (mode === 'area') {
        document.getElementById('tilesCount').value = '';
        document.getElementById('skirtingLength').value = '';
    } else if (mode === 'tiles') {
        document.getElementById('totalArea').value = '';
        document.getElementById('skirtingLength').value = '';
    } else if (mode === 'skirting') {
        document.getElementById('totalArea').value = '';
        document.getElementById('tilesCount').value = '';
    }
}
modeSelector.addEventListener('change', updateInputMode);
updateInputMode();

function calculateTiles() {
    const resultsDiv = document.getElementById('results');
    const errorDiv = document.getElementById('error');
    
    // Get input values
    const totalArea = parseFloat(document.getElementById('totalArea').value);
    const tilesCount = parseFloat(document.getElementById('tilesCount').value);
    const skirtingLength = parseFloat(document.getElementById('skirtingLength')?.value);
    const tileLength = parseFloat(document.getElementById('tileLength').value);
    const tileWidth = parseFloat(document.getElementById('tileWidth').value);
    const tilesPerBox = parseFloat(document.getElementById('tilesPerBox').value);

    // Basic validation based on selected mode
    const mode = document.getElementById('inputMode').value;
    const tileSelect = document.getElementById('tileSelect').value;
    
    let areaVal = null;
    let tilesVal = null;
    if (mode === 'area') {
        areaVal = totalArea;
        if (!areaVal || areaVal <= 0) {
            errorDiv.textContent = 'Please enter a positive total area.';
            errorDiv.classList.add('show');
            resultsDiv.classList.add('hidden');
            return;
        }
    } else if (mode === 'tiles') {
        tilesVal = tilesCount;
        if (!tilesVal || tilesVal <= 0) {
            errorDiv.textContent = 'Please enter a positive tile count.';
            errorDiv.classList.add('show');
            resultsDiv.classList.add('hidden');
            return;
        }
    } else if (mode === 'skirting') {
        if (!skirtingLength || skirtingLength <= 0) {
            errorDiv.textContent = 'Please enter a positive skirting length (RM).';
            errorDiv.classList.add('show');
            resultsDiv.classList.add('hidden');
            return;
        }
        // For skirting, require tile selection from predefined tiles
        if (!tileSelect || tileSelect === 'custom' || tileSelect === '') {
            errorDiv.textContent = 'Please select a tile from the dropdown for skirting calculation.';
            errorDiv.classList.add('show');
            resultsDiv.classList.add('hidden');
            return;
        }
    }
    
    // For area and tiles mode, tile dimensions and tilesPerBox are required
    if (mode !== 'skirting') {
        if (!tileLength || !tileWidth || !tilesPerBox || tileLength <= 0 || tileWidth <= 0 || tilesPerBox <= 0) {
            errorDiv.textContent = 'Please select a tile or enter valid tile dimensions and tiles per box.';
            errorDiv.classList.add('show');
            resultsDiv.classList.add('hidden');
            return;
        }
    }

    // Clear error
    errorDiv.classList.remove('show');

    // If a predefined tile is selected, get its data
    let sqmPerTile = tileLength * tileWidth;
    let perBoxSqm = tilesPerBox * sqmPerTile;
    
    if (tileSelect && tileSelect !== 'custom') {
        const tile = tileData.find(t => t.id === tileSelect);
        if (tile && tile.sqmPerTile) {
            sqmPerTile = tile.sqmPerTile;
            perBoxSqm = tile.tilesPerBox * sqmPerTile;
        }
    } else if (mode !== 'skirting') {
        // For non-skirting modes with manual entry
        perBoxSqm = tilesPerBox * sqmPerTile;
    }

    // determine base values depending on selected mode
    let tilesNeeded = 0;
    let boxesNeeded = 0;
    let finalSqm = 0;

    if (mode === 'area') {
        tilesNeeded = Math.ceil(totalArea / sqmPerTile);
        boxesNeeded = Math.ceil(tilesNeeded / tilesPerBox);
        finalSqm = Number((boxesNeeded * perBoxSqm).toFixed(4));
    } else if (mode === 'tiles') {
        // When user specifies a number of tiles, coverage is based on sqm per individual tile
        tilesNeeded = tilesCount;
        boxesNeeded = Math.ceil(tilesNeeded / tilesPerBox);
        // finalSqm should be tiles × sqmPerTile, not per-box area
        finalSqm = Number((tilesNeeded * sqmPerTile).toFixed(4));
    } else if (mode === 'skirting') {
        // Skirting calculation: 
        // Skirting coverage per box = Per box SQM × 10
        // Boxes needed = ceil(Required RM / Skirting coverage per box)
        // Final coverage = Boxes needed × Skirting coverage per box
        const skirtingCoveragePerBox = perBoxSqm * 10;
        boxesNeeded = Math.ceil(skirtingLength / skirtingCoveragePerBox);
        finalSqm = Number((boxesNeeded * skirtingCoveragePerBox).toFixed(4));
        tilesNeeded = boxesNeeded; // for display purposes
    }

    // Update results using simplified values
    document.getElementById('resultTilesNeeded').textContent = tilesNeeded + ' tiles';
    // show per-tile sqm when applicable
    const perTileElem = document.getElementById('resultPerTileItem');
    if (mode === 'tiles' || mode === 'area') {
        document.getElementById('resultSqmPerTile').textContent = sqmPerTile + ' m²';
        perTileElem.style.display = 'block';
    } else {
        perTileElem.style.display = 'none';
    }
    document.getElementById('resultBoxesClosed').textContent = boxesNeeded + ' boxes';
    document.getElementById('resultClosedSqm').textContent = finalSqm + ' m²';

    // Show results and scroll into view
    resultsDiv.classList.remove('hidden');
    resultsDiv.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
