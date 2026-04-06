const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

// GOAL: Add Checkbox Toggles to turn "symbols" and "numbers" on/off
// PSUEDO--
// 1. make 3 new arrays using range of index: [1] letters [2] numbers [3] symbols
let letters = []
for (let i = 0; i < 52; i++) {
    letters.push(characters[i])
}

let numbers = []
for (let i = 52; i < 62; i++) {
    numbers.push(characters[i])
}

let symbols = []
for (let i = 62; i < characters.length; i++) {
    symbols.push(characters[i])
}

// 2. add 2 checkboxes to html (default to on)
// DONE

// 3. grab the check boxes
let numbersCheckbox = document.getElementById("numbers-checkbox")
let symbolsCheckbox = document.getElementById("symbols-checkbox")

// ------

let button = document.getElementById("generate-btn")
let leftOutputEl = document.getElementById("left-output-el")
let rightOutputEl = document.getElementById("right-output-el")
let inputBox = document.getElementById("user-length-input")
let errorEl = document.getElementById("error-el")
let copyBtnLeft = document.getElementById("copy-btn-left")
let copyBtnRight = document.getElementById("copy-btn-right")



// ------

button.addEventListener("click", generatePassword)

function generatePassword() {
    let passwordLength = inputBox.value
    console.log(passwordLength)
    
    leftOutputEl.textContent = ""
    rightOutputEl.textContent = ""
    
    if (passwordLength >= 15) {
        console.log("Generating..")
        
        errorEl.textContent = ""
        errorEl.style.visibility = "hidden"
        
        for (let i = 0; i < passwordLength; i++) {
            // 4. if all on (default): the original code runs (so wrap it in the else)
            if (numbersCheckbox.checked && symbolsCheckbox.checked) {
                
                let randomChar = Math.floor(Math.random() * characters.length)
                leftOutputEl.textContent += characters[randomChar]
            
            // 5. else if NUMS on but SYMBOLS off: make new array that combines letters + nums, use for gen
            } else if (numbersCheckbox.checked && !symbolsCheckbox.checked) {
                
                let lettersAndNumbers = []
                lettersAndNumbers = letters.concat(numbers)
                let randomChar = Math.floor(Math.random() * lettersAndNumbers.length)
                leftOutputEl.textContent += lettersAndNumbers[randomChar]
                
            // 6. else if NUMS off but SYMBOLS on: make new array that combines letters + symbols, use for gen
            } else if (!numbersCheckbox.checked && symbolsCheckbox.checked) {
                
                let lettersAndSymbols = []
                lettersAndSymbols = letters.concat(symbols)
                let randomChar = Math.floor(Math.random() * lettersAndSymbols.length)
                leftOutputEl.textContent += lettersAndSymbols[randomChar]
                
            // 7. else (at this point, they must be both off): use only letters array
            } else {
                let randomChar = Math.floor(Math.random() * letters.length)
                leftOutputEl.textContent += letters[randomChar]
            }
        }
        
        // ..repeat process for rightOutputEl below.
        for (let i = 0; i < passwordLength; i++) {

            if (numbersCheckbox.checked && symbolsCheckbox.checked) {
                
                let randomChar = Math.floor(Math.random() * characters.length)
                rightOutputEl.textContent += characters[randomChar]
            
            } else if (numbersCheckbox.checked && !symbolsCheckbox.checked) {
                
                let lettersAndNumbers = []
                lettersAndNumbers = letters.concat(numbers)
                let randomChar = Math.floor(Math.random() * lettersAndNumbers.length)
                rightOutputEl.textContent += lettersAndNumbers[randomChar]
                
            } else if (!numbersCheckbox.checked && symbolsCheckbox.checked) {
                
                let lettersAndSymbols = []
                lettersAndSymbols = letters.concat(symbols)
                let randomChar = Math.floor(Math.random() * lettersAndSymbols.length)
                rightOutputEl.textContent += lettersAndSymbols[randomChar]
                
            } else {
                let randomChar = Math.floor(Math.random() * letters.length)
                rightOutputEl.textContent += letters[randomChar]
            }
        }
    } else {
        errorEl.textContent = "Please enter a valid password length."
        errorEl.style.visibility = "visible"
    }
    // navigator.clipboard.writeText(errorEl.textContent) // woah this is cool
}

copyBtnLeft.addEventListener("click", copyLeft)
copyBtnRight.addEventListener("click", copyRight)

function copy(outputEl) {
    let copyText = outputEl
    copyText.select()
    document.execCommand("copy")
}

function copyLeft() {
    copy(leftOutputEl)
}

function copyRight() {
    copy(rightOutputEl)
}
