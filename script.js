document.querySelector(".upload-control > input:nth-child(1)").value = "";
//file input values
let uploadedFile = "";
let fileExtension = "";
let fileClassName = "";
let fileContent = ""; //src code

//manual input
const extension = document.getElementsByClassName("language-choice")
const className = document.getElementById("class-name").value;

const attributes = []; //increases as attributes are added



//PARAMS
Init();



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

//ao fazer upload
//RETRIEVE FILE DATA
class Uploaded {
    constructor() {
        let name;
        let extension;
        let constructors = [];
    }
}
function retrieveFileData() {
    //uploading
    uploadedFile = document.querySelector(".upload-control > input:nth-child(1)").files[0];
    fileExtension = uploadedFile.name
        .split(".")
        .pop()
        .toLowerCase();
    fileClassName = uploadedFile.name
        .split(".")
        .shift();
    fileContent = uploadedFile.text();

    if (!uploadedFile) {
        return;
    } else {
        document.querySelector(".file-hint").textContent = uploadedFile.name;
    }

    //parsing
    if (fileExtension === "java") {
        Uploaded.extension = ".java";
        Uploaded.constructors = [(fileContent.match(/\b(?:public|protected|private)?\s*(\w+)\s*\(([^)]*)\)/g))];
        console.log("java")
    } else if (fileExtension === "py") {
        Uploaded.extension = ".py";
        Uploaded.constructors = [(fileContent.match(/^\s{4}(\w+)\s*:\s*([^=\n]+?)(?:\s*=\s*(.+))?\s*$/gm))] ;
    } else {
        console.error("unsupported file");
    }
    Uploaded.name = className;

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
    let word = "";
    //FETCH API DATA FOR WORDS
    try {
        fetch(`https://randomapi.dev/api/words?type=noun&minLength=3&count=5&format=json`, {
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
            .then(json => word = json);
    } catch (err) {
        console.error(`Fetch problem: ${err.message}`)
    };
}

function displayResults() {

}

function downloadResults() {

}