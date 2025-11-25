const URL = "https://www.nytimes.com/puzzles/sudoku/" // There is def a better way to do this 

async function fetchCurrentTab(){ 
    let [tab] = await chrome.tabs.query({active : true, currentWindow : true})
    return tab
}

function isValidTab(tab){
    return (!(tab.url === undefined || tab.id === undefined || !tab.url.includes(URL)))
}

document.addEventListener('DOMContentLoaded', async () => {
    const tab = await fetchCurrentTab()
    const ok = isValidTab(tab)

    let iconVal = ok ? "active" : "inactive"
    let statusText = ok  ? "Game is active!" : "Game is inactive!"
    let solveText = ok ? "Solve" : "<s>Solve Game</s>"

    document.getElementById("icon").setAttribute("class", iconVal)
    document.getElementById("status-text").innerText = statusText
    document.getElementById("solve-text").innerHTML = solveText
})


const button = document.getElementById("solve")
button.addEventListener('click', async () => { 
    let tab = await fetchCurrentTab(); 
    let url = tab.url
    if(tab.url === undefined || tab.id === undefined) return;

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