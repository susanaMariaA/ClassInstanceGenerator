//PARAMS
Init();
retrieveFileData();

const className = document.getElementById("class-name").value;
const uploadedFile = document.querySelector(".upload-control > input:nth-child(1)").value;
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

function retrieveFileData() {
    try {
        fetch('https://randomapi.dev/api/words?type=noun&minLength=3&count=5&format=json', {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            }
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP ERROR:${response.status}`);
                }
                return response.json();
            })
            .then(json => console.log(json));
    } catch (err) {
        console.error(`Fetch problem: ${err.message}`)
    };
}

//RETRIEVE FILE DATA
class Uploaded {
    /*must test JSON*/
}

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
    /*let word = */
    //FETCH API DATA FOR WORDS
    fetch(`https://api.opendictionaryapi.com/entries/en/${word}`)
        .then(response => response.json())
        .then(data => console.log(data))
        .catch(error => console.error(error));
}

function displayResults() {

}

function downloadResults() {

}