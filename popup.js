const URL = "https://www.nytimes.com/puzzles/sudoku/*" // There is def a better way to do this 
const DIFF = ["easy", "medium", "hard"]
const button = document.getElementById("solve")



function isValid(board, val, pos){ 

    let row = Math.floor(pos / 9)
    let col = pos % 9

    for(let i = 0; i < board.length; i++){ 
        if ((board[row][i] === val) || board[i][col] === val) return false 
    }


    let boxRow = row - row % 3
    let boxCol = col - col % 3

    for(let i = 0; i < 3; i++){ 
        for(let j = 0; j < 3; j++){ 
            if(board[boxRow + i][boxCol + j] === val) return false
        }
    }

    return true
}


function solve(obj, pos){ 
    if(pos >= 81) return true
    
    let board = obj.board
    let row = Math.floor(pos / 9)
    let col = pos % 9

    if(board[row][col] != 0) return solve(obj, pos + 1)
    
    for(let i = 1; i <= 9; i++){ 
        if(!isValid(obj.board, i, pos)) continue;

        board[row][col] = i
        if(solve(obj, pos + 1)) return true
        board[row][col] = 0
    }

    return false;

}


button.addEventListener('click', async () => { 
    let [tab] = await chrome.tabs.query({active : true, currentWindow : true})
    if(tab === undefined || tab.url === undefined) return;
    
    let url = tab.url
    if(!url.includes("https://www.nytimes.com/puzzles/sudoku/")) return;


    let cells = await chrome.scripting.executeScript({
        target: {tabId : tab.id}, 
        func: () => {
            return [...document.getElementsByClassName('su-cell')].map(e => isNaN(e.ariaLabel) ?  0 : parseInt(e.ariaLabel))
        }
    })

    cells = cells[0].result
    if(cells === undefined) return;

    let board = []      
    for(let i = 0; i < 9; i++){ 
        board[i] = cells.slice(i * 9, (i + 1) * 9)
    }   

    let boardObj = {board: board}
    solve(boardObj, 0)

    console.log(boardObj)


})