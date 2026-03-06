let questionBook=[
    {
    id:"qa-1",
    question:"what is the full form of js?",
    options:["jscuring","javascript","jspiders","java standard"],
    correctAnswer:"javascript"
},
 {
    id:"qa-2",
    question:"what is the full form of ES?",
    options:["europian script","ecmaScript","empires script","end script"],
    correctAnswer:"ecmaScript"
},
 {
    id:"qa-3",
    question:"what is the full form of DOM?",
    options:["document object model","domain object model","detail object model","demonstarte ojects model"],
    correctAnswer:"document object model"
},

{
    id:"qa-4",
    question:"what is the full form of BOM?",
    options:["based object model","browser object model","browsers object model","browsed ojects model"],
    correctAnswer:"browser object model"
},
{
    id:"qa-5",
    question:"what is the full form of tdz?",
    options:["time dead zone","temporal dead zone","times dead zone","titanic dead zone"],
    correctAnswer:"temporal dead zone"
},
]

let questionElement=document.getElementById("question");
let optionElement=document.getElementById("options");
let scoreElement=document.getElementById("score");
let currentQuestion=0;
let score=0;  
function displayQuestion(){//these function is used to acces the elemets from the top[array{object}]
// let que=questionBook[0];// here we are using function it comes in object format
let {id,question,options,correctAnswer}=questionBook[currentQuestion]
// console.log(id);
// console.log(question);
// console.log(options);
// console.log(correctAnswer);

questionElement.textContent=question;

options=shuffleQuestion([...options])
options.map((opt, i)=>{
    let btn=document.createElement("button");
    btn.textContent=opt;
    btn.setAttribute("class","optionbuttons")
    optionElement.append(btn)

    btn.addEventListener("click",()=>{
        if(opt==correctAnswer){
      
      btn.style.backgroundColor="green";
      score +=1;
        }
        else{
            
            btn.style.backgroundColor="red";
            score -=0.25;
        }
        setTimeout(()=>{
            nextQuestion();
        },1000)
    
        scoreElement.textContent=`Score:${score}/${questionBook.length}`
        let allbtn=document.querySelectorAll(".optionbuttons");
        allbtn.forEach((b)=>b.disabled=true)
        
    })
})
}
displayQuestion();//here we are calling a function

function nextQuestion(){
currentQuestion++;
optionElement.textContent="";
if(currentQuestion==questionBook.length){
    questionElement.textContent="quiz complited sucessfully!!!🎊"
}
else{
    displayQuestion();
}
}
function shuffleQuestion(arr){
    for(let i=arr.length-1;i>0;i--){
        let j=Math.floor(Math.random()*(i+1));
        [arr[i],arr[j]]=[arr[j],arr[i]]
    }
    return arr;
}