let startingYear = 2011;
let currentSelectedYear = startingYear;

//////////////////////////////////////////////////////////////////////////////////////////////////////
// Functions
//////////////////////////////////////////////////////////////////////////////////////////////////////

// Get the value of ppm for the given year and ppmArray
function gettingPPMValue(year, ppmArray) {
    for (let i = 0; i < ppmArray.length; i++) {
        if (ppmArray[i][0] === year.toString()){
            return [parseInt(ppmArray[i][1]), parseInt(ppmArray[i][2]), parseInt(ppmArray[i][3])];
        }
    }
    return [-1, -1, -1];
}

function getMinMaxPPMValuesFromArray(ppmArray) {
    let minPM10 = 100;
    let minNO2 = 100;
    let minO3 = 100;
    let maxPM10 = 0;
    let maxNO2 = 0;
    let maxO3 = 0;

    for (let i = 0; i < ppmArray.length; i++) {
        
        if (parseFloat(minPM10) > parseFloat(ppmArray[i][1])){
            minPM10 = ppmArray[i][1];
        }
        if (parseFloat(minNO2) > parseFloat(ppmArray[i][2])){
            minNO2 = ppmArray[i][2];
        }
        if (parseFloat(minO3) > parseFloat(ppmArray[i][3])){
            minO3 = ppmArray[i][3];
        }

        if (parseFloat(maxPM10) < parseFloat(ppmArray[i][1])){
            maxPM10 = ppmArray[i][1];
        }
        if (parseFloat(maxNO2) < parseFloat(ppmArray[i][2])){
            maxNO2 = ppmArray[i][2];
        }
        if (parseFloat(maxO3) < parseFloat(ppmArray[i][3])){
            maxO3 = ppmArray[i][3];
        }
    }

    return [minPM10, minNO2, minO3, maxPM10, maxNO2, maxO3];
}

function getMinMaxPPMValues(ppmUrbanArray, ppmSuburbanArray, ppmRuralArray) {
    
    let minPM10, minNO2, minO3, maxPM10, maxNO2, maxO3;

    let ppmUrbanMinMaxArray = getMinMaxPPMValuesFromArray(ppmUrbanArray);
    let ppmSuburbanMinMaxArray = getMinMaxPPMValuesFromArray(ppmSuburbanArray);
    let ppmRuralMinMaxArray = getMinMaxPPMValuesFromArray(ppmRuralArray);

    minPM10 = Math.min(ppmUrbanMinMaxArray[0], ppmSuburbanMinMaxArray[0], ppmRuralMinMaxArray[0]);
    minNO2 = Math.min(ppmUrbanMinMaxArray[1], ppmSuburbanMinMaxArray[1], ppmRuralMinMaxArray[1]);
    minO3 = Math.min(ppmUrbanMinMaxArray[2], ppmSuburbanMinMaxArray[2], ppmRuralMinMaxArray[2]);
    maxPM10 = Math.max(ppmUrbanMinMaxArray[3], ppmSuburbanMinMaxArray[3], ppmRuralMinMaxArray[3]);
    maxNO2 = Math.max(ppmUrbanMinMaxArray[4], ppmSuburbanMinMaxArray[4], ppmRuralMinMaxArray[4]);
    maxO3 = Math.max(ppmUrbanMinMaxArray[5], ppmSuburbanMinMaxArray[5], ppmRuralMinMaxArray[5]);

    return [Math.trunc(minPM10), Math.trunc(minNO2), Math.trunc(minO3), Math.trunc(maxPM10)+1, Math.trunc(maxNO2)+1, Math.trunc(maxO3)+1]
}

function drawPPMValues(sketch, ppmArray, color, ppmMinMaxValues, currentSelectedYear, 
    xCoordinateStart, xCoordinateEnd, yCoordinatePM10, yCoordinateNO2, yCoordinateO3,
    currentTX, xCoordinate, yCoordinate, pm10ValLegend, no2ValLegend, o3ValLegend){

    let sizeOfMarker = 15;
    let ppmValuesArray = gettingPPMValue(currentSelectedYear, ppmArray);

    // PM10

    // Compute ration of the ppm first and then lerp to the corresponding coordinate
    // Removing 1 to the max value as the rounded max will not be reached otherwise
    let ratioPM10 = (ppmValuesArray[0]-ppmMinMaxValues[0])/(ppmMinMaxValues[3]-1-ppmMinMaxValues[0]);
    let currentTXPM10 = sketch.lerp(currentTX[0], xCoordinateStart+xCoordinateEnd*ratioPM10, 0.1);

    sketch.fill(sketch.color(color));
    sketch.noStroke();
    sketch.rect(currentTXPM10, yCoordinatePM10-sizeOfMarker, 2, sizeOfMarker*2);

    pm10ValLegend.html(ppmValuesArray[0])
    pm10ValLegend.position(xCoordinate+currentTXPM10-pm10ValLegend.size().width/2+1, yCoordinate+yCoordinatePM10-sizeOfMarker-22)

    // NO2

    // Compute ration of the ppm first and then lerp to the corresponding coordinate
    // Removing 1 to the max value as the rounded max will not be reached otherwise
    let ratioNO2 = (ppmValuesArray[1]-ppmMinMaxValues[1])/(ppmMinMaxValues[4]-1-ppmMinMaxValues[1]);
    let currentTXNO2 = sketch.lerp(currentTX[1], xCoordinateStart+xCoordinateEnd*ratioNO2, 0.1);

    sketch.fill(sketch.color(color));
    sketch.noStroke();
    sketch.rect(currentTXNO2, yCoordinateNO2-sizeOfMarker, 2, sizeOfMarker*2);

    no2ValLegend.html(ppmValuesArray[1])
    no2ValLegend.position(xCoordinate+currentTXNO2-no2ValLegend.size().width/2+1, yCoordinate+yCoordinateNO2-sizeOfMarker-22)

    // O3

    // Compute ration of the ppm first and then lerp to the corresponding coordinate
    // Removing 1 to the max value as the rounded max will not be reached otherwise
    let ratioO3 = (ppmValuesArray[2]-ppmMinMaxValues[2])/(ppmMinMaxValues[5]-1-ppmMinMaxValues[2]);
    let currentTXO3 = sketch.lerp(currentTX[2], xCoordinateStart+xCoordinateEnd*ratioO3, 0.1);

    sketch.fill(sketch.color(color));
    sketch.noStroke();
    sketch.rect(currentTXO3, yCoordinateO3-sizeOfMarker, 2, sizeOfMarker*2);

    o3ValLegend.html(ppmValuesArray[2])
    o3ValLegend.position(xCoordinate+currentTXO3-o3ValLegend.size().width/2+1, yCoordinate+yCoordinateO3-sizeOfMarker-22)
    
    return [currentTXPM10, currentTXNO2, currentTXO3]
}

function drawPPMLimitValues(sketch, ppmMinMaxValues, xCoordinateStart, xCoordinateEnd, yCoordinatePM10, yCoordinateNO2, yCoordinateO3, 
    pm10LimitValueLegend, no2LimitValueLegend, xCoordinate, yCoordinate){

    let sizeOfMarker = 15;

    // PM10

    // Compute ration of the ppm first and then placing the rect to the corresponding coordinate
    // Removing 1 to the max value as the rounded max will not be reached otherwise
    let ratioPM10 = (20-ppmMinMaxValues[0])/(ppmMinMaxValues[3]-1-ppmMinMaxValues[0]);

    sketch.stroke(sketch.color("#000"));
    sketch.strokeWeight(2);
    sketch.drawingContext.setLineDash([0.5, 3]);
    sketch.line(xCoordinateStart+xCoordinateEnd*ratioPM10, yCoordinatePM10-sizeOfMarker, xCoordinateStart+xCoordinateEnd*ratioPM10, yCoordinatePM10+sizeOfMarker);
    pm10LimitValueLegend.position(xCoordinate+xCoordinateStart+xCoordinateEnd*ratioPM10-pm10LimitValueLegend.size().width/2, yCoordinate+yCoordinatePM10-sizeOfMarker-22)

    // NO2

    // Compute ration of the ppm first and then placing the rect to the corresponding coordinate
    // Removing 1 to the max value as the rounded max will not be reached otherwise
    let ratioNO2 = (30-ppmMinMaxValues[1])/(ppmMinMaxValues[4]-1-ppmMinMaxValues[1]);

    sketch.stroke(sketch.color("#000"));
    sketch.strokeWeight(2);
    sketch.drawingContext.setLineDash([0.5, 3]);
    sketch.line(xCoordinateStart+xCoordinateEnd*ratioNO2, yCoordinateNO2-sizeOfMarker, xCoordinateStart+xCoordinateEnd*ratioNO2, yCoordinateNO2+sizeOfMarker);
    no2LimitValueLegend.position(xCoordinate+xCoordinateStart+xCoordinateEnd*ratioNO2-no2LimitValueLegend.size().width/2, yCoordinate+yCoordinateNO2-sizeOfMarker-22)

    // O3

    // Not computed as the measure is done on 8 hours interval and not annually

    // Legend

    sketch.stroke(sketch.color("#000"));
    sketch.strokeWeight(2);
    sketch.drawingContext.setLineDash([0.5, 3]);
    sketch.line(0, yCoordinateO3+40, 30, yCoordinateO3+40);

    // Setting back to original behaviour

    sketch.strokeWeight(1);
    sketch.drawingContext.setLineDash([0, 0]);
}

// Moves apart horizontally the value labels of a same line when they overlap (close values, narrow screens).
// Overlapping labels are grouped and the group is centered on the mean of their positions.
// Labels with the same text at the same place stay on top of each other.
function spreadPPMLabels(labels, minX, maxX) {
    let gap = 4;
    let items = [];
    for (let i = 0; i < labels.length; i++) {
        let x = parseFloat(labels[i].elt.style.left);
        let duplicate = items.find(item => item.text === labels[i].html() && Math.abs(item.x - x) < 1);
        if (duplicate) {
            duplicate.labels.push(labels[i]);
        }
        else {
            items.push({labels: [labels[i]], text: labels[i].html(), x: x, width: labels[i].size().width});
        }
    }
    items.sort((a, b) => a.x - b.x);

    let groups = [];
    for (let i = 0; i < items.length; i++) {
        groups.push({items: [items[i]], left: items[i].x, width: items[i].width, center: items[i].x + items[i].width/2});
        // Merging with the previous group as long as they overlap
        while (groups.length > 1) {
            let previous = groups[groups.length-2];
            let current = groups[groups.length-1];
            if (previous.left + previous.width + gap <= current.left) {
                break;
            }
            let merged = previous.items.concat(current.items);
            let center = merged.reduce((sum, item) => sum + item.x + item.width/2, 0) / merged.length;
            let width = merged.reduce((sum, item) => sum + item.width, 0) + gap*(merged.length-1);
            groups.splice(groups.length-2, 2, {items: merged, left: center - width/2, width: width, center: center});
        }
    }

    for (let i = 0; i < groups.length; i++) {
        let left = Math.min(Math.max(groups[i].left, minX), maxX - groups[i].width);
        for (let j = 0; j < groups[i].items.length; j++) {
            let item = groups[i].items[j];
            for (let k = 0; k < item.labels.length; k++) {
                item.labels[k].position(left, parseFloat(item.labels[k].elt.style.top));
            }
            left += item.width + gap;
        }
    }
}

//////////////////////////////////////////////////////////////////////////////////////////////////////
// CANVAS
//////////////////////////////////////////////////////////////////////////////////////////////////////


// Create the canvas dedicated to the Abroisie particles
let canvasPPMEvolution = function(sketch){
    let xCoordinate, yCoordinate, canvasWidth, canvas, dataRural, dataSuburbain, dataUrbain, imgRural, imgSuburbain, imgUrbain, 
    imageSize, lineOffset, ppmMinMaxValues, minPM10, maxPM10, minNO2, maxNO2, minO3, maxO3, ruralLegend, suburbanLegend, urbanLegend,
    pm10LimitValueLegend, no2LimitValueLegend, pm10RuralValLegend, no2RuralValLegend, o3RuralValLegend, 
    pm10SuburbainValLegend, no2SuburbainValLegend, o3SuburbainValLegend, pm10UrbainValLegend, no2UrbainValLegend, o3UrbainValLegend;
    let ruralPPMArray = [];
    let suburbainPPMArray = [];
    let urbainPPMArray = [];
    let ppmButtonYearArray = [];
    let canvasH = 700;
    let buttonWidth = 100;
    let buttonHeigth = 50;
    let buttonMargin = 10;
    let borderHorizontalSize = 3;
    let lineXOffset = 100;
    let imagesMargin = 50;
    let cursorInButton = false;
    // Layout for narrow containers (phones) and position of the block of year buttons
    let compactLayout = false;
    let buttonsTop = 0;
    let buttonsHeight = 0;
    let imgRuralDisplayed, imgSuburbainDisplayed, imgUrbainDisplayed;
    let scaleLabels = [];
    let ruralColor = "#FF0000";
    let suburbainColor = "#00FF00";
    let urbainColor = "#0000FF";
    let currentTXRural = [lineXOffset, lineXOffset, lineXOffset];
    let currentTXSuburbain = [lineXOffset, lineXOffset, lineXOffset];
    let currentTXUrbain = [lineXOffset, lineXOffset, lineXOffset]


    sketch.preload = function() {
        dataRural = sketch.loadStrings('static/data/ppm_rural.csv');
        dataSuburbain = sketch.loadStrings('static/data/ppm_suburbain.csv');
        dataUrbain = sketch.loadStrings('static/data/ppm_urbain.csv');

        imgRural = sketch.loadImage('static/images/rural3.jpeg');
        imgSuburbain = sketch.loadImage('static/images/suburban.jpeg');
        imgUrbain = sketch.loadImage('static/images/urban.jpeg');
    }

    // Computes the sizes and positions from the width of the container (setup and window resizes)
    function computeLayout() {
        canvasWidth = document.querySelector("#ppmMeanEvolutionVisualizer").offsetWidth;
        compactLayout = canvasWidth < 576;

        buttonMargin = compactLayout ? 6 : 10;
        buttonHeigth = compactLayout ? 40 : 50;
        imagesMargin = compactLayout ? 10 : 50;

        // Resizing copies of the images, so the originals keep their quality
        imageSize = canvasWidth/3-imagesMargin;
        imgRuralDisplayed = imgRural.get();
        imgRuralDisplayed.resize(imageSize, imageSize);
        imgSuburbainDisplayed = imgSuburbain.get();
        imgSuburbainDisplayed.resize(imageSize, imageSize);
        imgUrbainDisplayed = imgUrbain.get();
        imgUrbainDisplayed.resize(imageSize, imageSize);

        // Year buttons on all the width available: one row when they are wide enough, otherwise two rows
        let nbButtons = ppmButtonYearArray.length;
        let nbColumns = (canvasWidth-(nbButtons-1)*buttonMargin)/nbButtons >= 60 ? nbButtons : Math.ceil(nbButtons/2);
        let nbRows = Math.ceil(nbButtons/nbColumns);
        buttonWidth = (canvasWidth-(nbColumns-1)*buttonMargin)/nbColumns;
        buttonsTop = imageSize+50;
        buttonsHeight = nbRows*buttonHeigth+(nbRows-1)*buttonMargin;
        for (let i = 0; i < nbButtons; i++) {
            let row = Math.floor(i/nbColumns);
            // The last row is centered when it is not full
            let nbButtonsInRow = Math.min(nbColumns, nbButtons-row*nbColumns);
            let rowOffset = (nbColumns-nbButtonsInRow)*(buttonWidth+buttonMargin)/2;
            let posX = rowOffset+(i%nbColumns)*(buttonWidth+buttonMargin);
            ppmButtonYearArray[i].resize(buttonWidth, posX, buttonsTop+row*(buttonHeigth+buttonMargin), buttonHeigth);
        }

        lineOffset = buttonsTop+buttonsHeight+50;
        // Height fitted to the content: three lines and the legend of the limit value
        canvasH = lineOffset+(borderHorizontalSize+50)*2+80;
    }

    // Smaller texts around the lines on narrow containers
    function applyLabelsFontSize() {
        for (let i = 0; i < scaleLabels.length; i++) {
            scaleLabels[i].style("font-size", compactLayout ? "13px" : "");
        }
    }

    sketch.setup = function() {
        xCoordinate = document.querySelector("#ppmMeanEvolutionVisualizer").offsetLeft;
        yCoordinate = document.querySelector("#ppmMeanEvolutionVisualizer").offsetTop;

        // Setting up data
        for (let row in dataRural) {
            ruralPPMArray.push(dataRural[row].split(','));
            suburbainPPMArray.push(dataSuburbain[row].split(','));
            urbainPPMArray.push(dataUrbain[row].split(','));
        }

        // Creating buttons from 2011 to 2023, placed by computeLayout
        for (let i = 2011; i < 2024; i++) {
            ppmButtonYearArray.push(new PPMYEARBUTTON(sketch, buttonWidth, buttonHeigth, i, 0, 0));
        }

        // Assigning values
        computeLayout();

        // Create canvas to display animation
        canvas = sketch.createCanvas(canvasWidth, canvasH);
        canvas.parent("#ppmMeanEvolutionVisualizer");

        pm10Legend = sketch.createP("PM10 :");
        pm10Legend.parent("#ppmMeanEvolutionVisualizer");

        no2Legend = sketch.createP("NO2 :");
        no2Legend.parent("#ppmMeanEvolutionVisualizer");

        o3Legend = sketch.createP("O3 :");
        o3Legend.parent("#ppmMeanEvolutionVisualizer");

        // Getting and printing minimum values
        ppmMinMaxValues = getMinMaxPPMValues(urbainPPMArray, suburbainPPMArray, ruralPPMArray)

        minPM10 = sketch.createP(ppmMinMaxValues[0].toString());
        minPM10.parent("#ppmMeanEvolutionVisualizer");

        maxPM10 = sketch.createP((ppmMinMaxValues[3]-1).toString());
        maxPM10.parent("#ppmMeanEvolutionVisualizer");

        minNO2 = sketch.createP(ppmMinMaxValues[1].toString());
        minNO2.parent("#ppmMeanEvolutionVisualizer");

        maxNO2 = sketch.createP((ppmMinMaxValues[4]-1).toString());
        maxNO2.parent("#ppmMeanEvolutionVisualizer");

        minO3 = sketch.createP(ppmMinMaxValues[2].toString());
        minO3.parent("#ppmMeanEvolutionVisualizer");

        maxO3 = sketch.createP((ppmMinMaxValues[5]-1).toString());
        maxO3.parent("#ppmMeanEvolutionVisualizer");

        // Creating legends for the images

        ruralLegend = sketch.createP("Rural");
        ruralLegend.parent("#ppmMeanEvolutionVisualizer");

        suburbanLegend = sketch.createP("Suburbain");
        suburbanLegend.parent("#ppmMeanEvolutionVisualizer");

        urbanLegend = sketch.createP("Urbain");
        urbanLegend.parent("#ppmMeanEvolutionVisualizer");

        valeurLimiteLegend = sketch.createP("Valeur limite");
        valeurLimiteLegend.parent("#ppmMeanEvolutionVisualizer");

        pm10LimitValueLegend = sketch.createP("20");
        pm10LimitValueLegend.style("font-weight", "bold");
        pm10LimitValueLegend.parent("#ppmMeanEvolutionVisualizer");

        no2LimitValueLegend = sketch.createP("30");
        no2LimitValueLegend.style("font-weight", "bold");
        no2LimitValueLegend.parent("#ppmMeanEvolutionVisualizer");

        pm10RuralValLegend = sketch.createP("");
        pm10RuralValLegend.parent("#ppmMeanEvolutionVisualizer");

        no2RuralValLegend = sketch.createP("");
        no2RuralValLegend.parent("#ppmMeanEvolutionVisualizer");

        o3RuralValLegend = sketch.createP("");
        o3RuralValLegend.parent("#ppmMeanEvolutionVisualizer");

        pm10SuburbainValLegend = sketch.createP("");
        pm10SuburbainValLegend.parent("#ppmMeanEvolutionVisualizer");

        no2SuburbainValLegend = sketch.createP("");
        no2SuburbainValLegend.parent("#ppmMeanEvolutionVisualizer");

        o3SuburbainValLegend = sketch.createP("");
        o3SuburbainValLegend.parent("#ppmMeanEvolutionVisualizer");

        pm10UrbainValLegend = sketch.createP("");
        pm10UrbainValLegend.parent("#ppmMeanEvolutionVisualizer");

        no2UrbainValLegend = sketch.createP("");
        no2UrbainValLegend.parent("#ppmMeanEvolutionVisualizer");

        o3UrbainValLegend = sketch.createP("");
        o3UrbainValLegend.parent("#ppmMeanEvolutionVisualizer");

        scaleLabels = [pm10Legend, no2Legend, o3Legend, minPM10, maxPM10, minNO2, maxNO2, minO3, maxO3, valeurLimiteLegend,
            pm10LimitValueLegend, no2LimitValueLegend, pm10RuralValLegend, no2RuralValLegend, o3RuralValLegend,
            pm10SuburbainValLegend, no2SuburbainValLegend, o3SuburbainValLegend, pm10UrbainValLegend, no2UrbainValLegend, o3UrbainValLegend];
        applyLabelsFontSize();
    }
    sketch.draw = function() {
        // Assigning values
        xCoordinate = document.querySelector("#ppmMeanEvolutionVisualizer").offsetLeft
        yCoordinate = document.querySelector("#ppmMeanEvolutionVisualizer").offsetTop;

        // Setting background
        sketch.background('#F0F0F0');

        // Room left of the lines for the names and the minimum values (fitted to the texts on narrow containers)
        if (compactLayout) {
            lineXOffset = Math.max(pm10Legend.size().width, no2Legend.size().width, o3Legend.size().width) + 6
                + Math.max(minPM10.size().width, minNO2.size().width, minO3.size().width) + 10;
        }
        else {
            lineXOffset = 100;
        }

        // Displaying images and drawing shadow around
        sketch.drawingContext.shadowBlur = 30;
        sketch.drawingContext.shadowColor = sketch.color(ruralColor);
        sketch.image(imgRuralDisplayed, 0, 0);
        ruralLegend.position((xCoordinate+imageSize/2)-ruralLegend.size().width/2, yCoordinate-25)

        sketch.drawingContext.shadowBlur = 30;
        sketch.drawingContext.shadowColor = sketch.color(suburbainColor);
        sketch.image(imgSuburbainDisplayed, canvasWidth/3+imagesMargin/2, 0);
        suburbanLegend.position(xCoordinate+(canvasWidth)/2-suburbanLegend.size().width/2, yCoordinate-25)

        sketch.drawingContext.shadowBlur = 30;
        sketch.drawingContext.shadowColor = sketch.color(urbainColor);
        sketch.image(imgUrbainDisplayed, canvasWidth/3*2+imagesMargin, 0);
        urbanLegend.position(xCoordinate+canvasWidth-(imageSize/2)-urbanLegend.size().width/2, yCoordinate-25)

        sketch.drawingContext.shadowBlur = 0;
        sketch.drawingContext.shadowColor = sketch.color("#FFF");

        // Displaying buttons
        // Array used to check if mouse is over a button
        let inButtonArray = [];
        for (let i = 2011; i < 2024; i++) {
            // Displays the button
            ppmButtonYearArray[i-2011].displayButton();
            // Check if the mouse is over a button to adapt the cursor consequently
            inButtonArray.push(ppmButtonYearArray[i-2011].over());
            cursorInButton = inButtonArray.includes(true);
        }

        // Handling cursor appearence when over the buttons or not
        if (cursorInButton) {
            sketch.cursor("pointer");
        }
        else {
            sketch.cursor("default");
        }

        // Creating line and positionning for PM10 and placing text around
        sketch.fill(sketch.color("#000000"));
        sketch.noStroke();
        sketch.rect(lineXOffset, lineOffset, canvasWidth-lineXOffset-10-maxO3.size().width, borderHorizontalSize);

        pm10Legend.position(xCoordinate, yCoordinate+lineOffset-pm10Legend.size().height/2);
        minPM10.position(xCoordinate+lineXOffset-10-minPM10.size().width, yCoordinate+lineOffset-minPM10.size().height/2+1);
        maxPM10.position(xCoordinate+canvasWidth-maxPM10.size().width, yCoordinate+lineOffset-maxPM10.size().height/2+1);

        // Creating line for NO2 and placing text around
        sketch.fill(sketch.color("#000000"));
        sketch.noStroke();
        sketch.rect(lineXOffset, lineOffset+borderHorizontalSize+50, canvasWidth-lineXOffset-10-maxO3.size().width, borderHorizontalSize);

        no2Legend.position(xCoordinate, yCoordinate+lineOffset+borderHorizontalSize+50-no2Legend.size().height/2);
        minNO2.position(xCoordinate+lineXOffset-10-minNO2.size().width, yCoordinate+lineOffset+borderHorizontalSize+50-minNO2.size().height/2+1);
        maxNO2.position(xCoordinate+canvasWidth-maxNO2.size().width, yCoordinate+lineOffset+borderHorizontalSize+50-maxNO2.size().height/2+1);

        // Creating line for O3 and placing text around
        sketch.fill(sketch.color("#000000"));
        sketch.noStroke();
        sketch.rect(lineXOffset, lineOffset+(borderHorizontalSize+50)*2, canvasWidth-lineXOffset-10-maxO3.size().width, borderHorizontalSize);

        o3Legend.position(xCoordinate, yCoordinate+lineOffset+(borderHorizontalSize+50)*2-o3Legend.size().height/2);
        minO3.position(xCoordinate+lineXOffset-10-minO3.size().width, yCoordinate+lineOffset+(borderHorizontalSize+50)*2-minO3.size().height/2+1);
        maxO3.position(xCoordinate+canvasWidth-maxO3.size().width, yCoordinate+lineOffset+(borderHorizontalSize+50)*2-maxO3.size().height/2+1);

        // Draw the position of the PPM values on the lines previouly created
        currentTXRural = drawPPMValues(sketch, ruralPPMArray, ruralColor, ppmMinMaxValues, currentSelectedYear, lineXOffset, canvasWidth-lineXOffset-10-maxO3.size().width, 
            lineOffset+2, lineOffset+borderHorizontalSize+50+2, lineOffset+(borderHorizontalSize+50)*2+2, currentTXRural, xCoordinate, yCoordinate,
            pm10RuralValLegend, no2RuralValLegend, o3RuralValLegend);

        currentTXSuburbain = drawPPMValues(sketch, suburbainPPMArray, suburbainColor, ppmMinMaxValues, currentSelectedYear, lineXOffset, canvasWidth-lineXOffset-10-maxO3.size().width, 
            lineOffset+2, lineOffset+borderHorizontalSize+50+2, lineOffset+(borderHorizontalSize+50)*2+2, currentTXSuburbain, xCoordinate, yCoordinate,
            pm10SuburbainValLegend, no2SuburbainValLegend, o3SuburbainValLegend);

        currentTXUrbain = drawPPMValues(sketch, urbainPPMArray, urbainColor, ppmMinMaxValues, currentSelectedYear, lineXOffset, canvasWidth-lineXOffset-10-maxO3.size().width, 
            lineOffset+2, lineOffset+borderHorizontalSize+50+2, lineOffset+(borderHorizontalSize+50)*2+2, currentTXUrbain, xCoordinate, yCoordinate,
            pm10UrbainValLegend, no2UrbainValLegend, o3UrbainValLegend);

        // Drawing actual Swiss Federation limit

        drawPPMLimitValues(sketch, ppmMinMaxValues, lineXOffset, canvasWidth-lineXOffset-10-maxO3.size().width, lineOffset+2, lineOffset+borderHorizontalSize+50+2, 
            lineOffset+(borderHorizontalSize+50)*2+2, pm10LimitValueLegend, no2LimitValueLegend, xCoordinate, yCoordinate)

        valeurLimiteLegend.position(xCoordinate+40, yCoordinate+lineOffset+(borderHorizontalSize+50)*2+2+40-valeurLimiteLegend.size().height/2)

        // Avoiding overlapping values on each line
        let minLabelX = xCoordinate+lineXOffset-10;
        let maxLabelX = xCoordinate+canvasWidth;
        spreadPPMLabels([pm10RuralValLegend, pm10SuburbainValLegend, pm10UrbainValLegend, pm10LimitValueLegend], minLabelX, maxLabelX);
        spreadPPMLabels([no2RuralValLegend, no2SuburbainValLegend, no2UrbainValLegend, no2LimitValueLegend], minLabelX, maxLabelX);
        spreadPPMLabels([o3RuralValLegend, o3SuburbainValLegend, o3UrbainValLegend], minLabelX, maxLabelX);
    }
    sketch.windowResized = function() {
        // Resize events can arrive before the end of the setup
        if (!canvas) {
            return;
        }
        // rezising canvas with new width, images and buttons
        computeLayout();
        applyLabelsFontSize();
        sketch.resizeCanvas(canvasWidth, canvasH);
    }

    sketch.mousePressed = function() {
        // Check if mouse is inside of the button's range
        if (sketch.mouseX > 0 && sketch.mouseX < canvasWidth && sketch.mouseY > buttonsTop && sketch.mouseY < buttonsTop + buttonsHeight) {
            // When the mouse is pressed, we must check every single button
            let arrayCurrentlySelected = [];
            let arrayNewCurrentlySelected = [];
            let indexOfSelectedButton = -1;
            let indexOfNewSelectedButton = -1;

            // Iterate over the elements of array to get the index of last button selected
            for (let i = 0; i < ppmButtonYearArray.length; i++) {
                arrayCurrentlySelected.push(ppmButtonYearArray[i].getIsCurrentlySelected());
            }
            indexOfSelectedButton = arrayCurrentlySelected.indexOf(true);

            // Iterate over the others button and clicking on it if it is the case
            for (let i = 0; i < ppmButtonYearArray.length; i++) {
                if (i != indexOfSelectedButton) {
                    ppmButtonYearArray[i].click(sketch.mouseX, sketch.mouseY);
                    arrayNewCurrentlySelected.push(ppmButtonYearArray[i].getIsCurrentlySelected());
                }
                // Adding false iteration to not shift the indices
                else {
                    arrayNewCurrentlySelected.push(false);
                }
            }

            // Getting new index of current click
            indexOfNewSelectedButton = arrayNewCurrentlySelected.indexOf(true);

            // If there is new index deselect old one and get new current year 
            if (indexOfNewSelectedButton != -1){
                ppmButtonYearArray[indexOfSelectedButton].deselect();
                currentSelectedYear = ppmButtonYearArray[indexOfNewSelectedButton].getYear();
            }
        }
    }
}

new p5(canvasPPMEvolution);