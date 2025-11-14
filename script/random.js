/* សរសេរកូដថែមទាំងអស់លើកលែងសេចក្តីអធិប្បាយ។ */
const generateBtn = document.getElementById("generate-btn")
const numberContainer = document.getElementById("numbers-container")
const minRangeInput = document.getElementById("min-range")
const maxRangeInput = document.getElementById("max-range")
const minValueDisplay = document.getElementById("min-value")
const maxValueDisplay = document.getElementById("max-value")

// បង្កើតមុខងារ generateRandomNumber
function generateRandomNumber(){
    // យកតម្លៃពីអថេរធាតុ minRangeInput ហើយដូរទៅជាលេខចំនួនគត់ បើគ្មានតម្លៃយក 0 ​ជាតម្លៃដើម
    // យកតម្លៃពីអថេរធាតុ maxRangeInput ហើយដូរទៅជាលេខចំនួនគត់ បើគ្មានតម្លៃយក 100 ​ជាតម្លៃដើម
    const min = parseInt(minRangeInput.value) || 0;
    const max = parseInt(maxRangeInput.value) || 110;

    //​បើអថេរ min មានតម្លៃធំជាឬស្មើ max បង្ហាញឃ្លាកំហុសឆ្គង ហើយបញ្ឍប់មុខងារ generateRandomNumber
    if(min>=max){
        alert("Minimum Value must be less than maximum value");
        return;
    }

    // ជ្រើសធាតុទាំងអស់មានថ្នាក់សម្គាល number-box​ ហើយតាងដោយអីរ៉េ numberBoxes
    const numberBoxes = document.querySelectorAll(".number-box")
    // បង្កើតអឺរ៉េ number
    const numbers = [];
    // វដ្ដដំណើរការ១០ជុំផ្ដើមពិអថេរ i មានតម្លស ០ ដល​ ១០
    for(let i = 0;i<10;i++){
        //​ បង្កើតលេខចៃដន្យចន្លោះ min និង max ហើយផ្ទុកក្នុងអថេរ randomNum
        const randomNum = Math.floor(Math.random()*(max-min+1))+min;
        //​ យកតម្លៃអរថេរ randomNum ផ្ទុកក្នុងធាតុនៃអឺរ៉េ 
        numbers.push(randomNum);
        //​ យកតម្លៃអរថេរ randomNum ដាក់ក្នុងធាតុមានថ្នាក់សម្គាល់ number-box
        numberBoxes[i].textContent = randomNum;  
    }
}

//​ ថែម click event ឪ្យធាតុតាងដោយអរថេរ generateBtn ដើម្បីដំណើរមុខងារ generateRandomNumber ពេលគេចុចប៊ូតុងនេះ
generateBtn.addEventListener('click',generateRandomNumber)
