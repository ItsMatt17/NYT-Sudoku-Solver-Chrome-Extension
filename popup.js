const URL = "https://www.nytimes.com/puzzles/sudoku/" // There is def a better way to do this 
const DIFF = ["easy", "medium", "hard"]

async function fetchCurrentTab(){ 
    let [tab] = await chrome.tabs.query({active : true, currentWindow : true})
    return tab
}

async function isValidSite(tab){ 
    if(tab === undefined || tab.url === undefined) return false;


}


const button = document.getElementById("solve")
button.addEventListener('click', async () => { 

    await chrome.scripting.executeScript({
        target: {tabId: tab.id}, 
        files: ["scripts/sudoku.js"],
        }
    )
    await chrome.scripting.executeScript({
        target: {tabId: tab.id}, 
        func: () => solveSudoku()
        }
    )
})