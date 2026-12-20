//INIT

function Init() {

    //BATCH COUNT DISPLAY
    const checkbox = document.querySelector("label.check-option:nth-child(3) > input:nth-child(1)");
    const batchCount = document.getElementById("batch-count");
    batchCount.value = 10;
    const batchOutput = document.querySelector(".batch-control > output:nth-child(4)");
    checkbox.addEventListener("change", () => { batchCount.disabled = !checkbox.checked; })
    batchCount.addEventListener("input", () => { batchOutput.textContent = batchCount.value; })
    batchCount.disabled = !checkbox.checked;

}

Init();

//PARSE CLASS
class ClassParser {
    //id name and attributes
}

//GENERATE DATA
class InstanceGenerator {
    //generate individual instances
    //option for generating batches of instances
    //option for generate nested objects
    //option for avoiding dupplicates
}

//SOURCES
class WordRepository {
    //retrieve online words
    //use local fallback
}

class CodeExporter {
    //generate in code
}

class JsonExporter {
    //generate JSON
}

//INTERFACE
function addAttribute() {

}

function handleFileUpload() {

}

function generateInstances() {

}

function displayResults() {

}

function downloadResults() {

}