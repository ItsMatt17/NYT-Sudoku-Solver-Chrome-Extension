

function initialize(){ 
    

}



function getKeyboardEventInit(input){ 
    let code = input + 48
    return {   
            isTrusted: true, 
            altKey: false, 
            bubbles: true, 
            cancelBubbles: false, 
            cancelable: true, 
            charCode: code, 
            code: "Digit" + input, 
            composed: true, 
            ctrlKey: false, 
            currentTarget: null, 
            defaultPrevented: false, 
            detail: 0, 
            eventPhase: 0, 
            isComposing: false, 
            key: input + "", 
            keyCode: code, 
            location: 0, 
            metaKey: false, 
            repeat: false, 
            returnValue: true, 
            shiftKey: false,
            sourceCapabilities: new InputDeviceCapabilities(), 
            srcElement: document.querySelector("body"), 
            target: document.querySelector("body"), 
            view: window,
            which: code,
        }   
    

}
// ========== GAME SOLUTION ==========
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

    if(board[row][col] !== 0) return solve(obj, pos + 1)

    for(let i = 1; i <= 9; i++){ 
        if(!isValid(board, i, pos)) continue;

        board[row][col] = i
        if(solve(obj, pos + 1)) return true
        board[row][col] = 0
    }

    return false;
}


function solveSudoku(){ 

    let cellsHTML = [...document.getElementsByClassName('su-cell')]
    let gameCells = cellsHTML.map(e => isNaN(e.ariaLabel) ?  0 : parseInt(e.ariaLabel))
    let boardArr = []      
    for(let i = 0; i < 9; i++){ 
        boardArr[i] = gameCells.slice(i * 9, (i + 1) * 9)
    }   

    let board = {board : boardArr}
    if(!solve(board, 0)) {
        console.log("something went wrong")
        return;
    }
    console.log(cellsHTML)
    let flatBoard = board.board.flat()
    console.log(flatBoard)

    for(let i = 0; i < cellsHTML.length; i++){ 
        let cellVal = flatBoard[i]
        let currHTMLCell = cellsHTML[i]
        if(currHTMLCell.getAttribute("aria-label") !== "empty") continue;
        
        currHTMLCell.click()
        let keyboardEventInit = getKeyboardEventInit(cellVal)
        
        document.body.dispatchEvent(new KeyboardEvent("keydown", keyboardEventInit))
    }
}
