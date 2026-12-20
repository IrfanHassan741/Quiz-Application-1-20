var quizQuestions = [
  // --- MATHEMATICS (1-9) ---
  {
    id: 1,
    subject: "Mathematics",
    question: "What is 10 + 25?",
    options: ["10", "15", "35", "25"],
    correctAnswer: "35"
  },
  {
    id: 2,
    subject: "Mathematics",
    question: "What is the square root of 144?",
    options: ["10", "11", "12", "14"],
    correctAnswer: "12"
  },
  {
    id: 3,
    subject: "Mathematics",
    question: "What is 25% of 200?",
    options: ["25", "50", "75", "100"],
    correctAnswer: "50"
  },
  {
    id: 4,
    subject: "Mathematics",
    question: "What is the sum of angles in a triangle?",
    options: ["90°", "180°", "270°", "360°"],
    correctAnswer: "180°"
  },
  {
    id: 5,
    subject: "Mathematics",
    question: "Which is the smallest prime number?",
    options: ["0", "1", "2", "3"],
    correctAnswer: "2"
  },
  {
    id: 6,
    subject: "Mathematics",
    question: "What is 2 to the power of 5?",
    options: ["10", "16", "32", "64"],
    correctAnswer: "32"
  },
  {
    id: 7,
    subject: "Mathematics",
    question: "If x + 7 = 15, what is x?",
    options: ["6", "7", "8", "9"],
    correctAnswer: "8"
  },
  {
    id: 8,
    subject: "Mathematics",
    question: "What is the value of Pi (approx)?",
    options: ["3.12", "3.14", "3.16", "3.18"],
    correctAnswer: "3.14"
  },
  {
    id: 9,
    subject: "Mathematics",
    question: "How many sides does a hexagon have?",
    options: ["5", "6", "7", "8"],
    correctAnswer: "6"
  },

  // --- PHYSICS (10-18) ---
  {
    id: 10,
    subject: "Physics",
    question: "What is the SI unit of Force?",
    options: ["Joule", "Watt", "Newton", "Pascal"],
    correctAnswer: "Newton"
  },
  {
    id: 11,
    subject: "Physics",
    question: "What is the speed of light in a vacuum (approx)?",
    options: ["3 x 10^8 m/s", "3 x 10^6 m/s", "1.5 x 10^8 m/s", "3 x 10^5 m/s"],
    correctAnswer: "3 x 10^8 m/s"
  },
  {
    id: 12,
    subject: "Physics",
    question: "Which instrument is used to measure electric current?",
    options: ["Voltmeter", "Ammeter", "Barometer", "Thermometer"],
    correctAnswer: "Ammeter"
  },
  {
    id: 13,
    subject: "Physics",
    question: "What is the SI unit of Power?",
    options: ["Newton", "Joule", "Watt", "Ohm"],
    correctAnswer: "Watt"
  },
  {
    id: 14,
    subject: "Physics",
    question: "Which law states that F = ma?",
    options: ["Newton's First Law", "Newton's Second Law", "Newton's Third Law", "Ohm's Law"],
    correctAnswer: "Newton's Second Law"
  },
  {
    id: 15,
    subject: "Physics",
    question: "What is the value of acceleration due to gravity (g) on Earth?",
    options: ["8.9 m/s²", "9.8 m/s²", "10.8 m/s²", "11.2 m/s²"],
    correctAnswer: "9.8 m/s²"
  },
  {
    id: 16,
    subject: "Physics",
    question: "What is the SI unit of electric resistance?",
    options: ["Volt", "Ampere", "Ohm", "Coulomb"],
    correctAnswer: "Ohm"
  },
  {
    id: 17,
    subject: "Physics",
    question: "Sound waves cannot travel through which medium?",
    options: ["Air", "Water", "Steel", "Vacuum"],
    correctAnswer: "Vacuum"
  },
  {
    id: 18,
    subject: "Physics",
    question: "What type of energy is stored in a stretched spring?",
    options: ["Kinetic Energy", "Potential Energy", "Thermal Energy", "Nuclear Energy"],
    correctAnswer: "Potential Energy"
  },

  // --- SCIENCE (19-27) ---
  {
    id: 19,
    subject: "Science",
    question: "What is the powerhouse of the cell?",
    options: ["Nucleus", "Ribosome", "Mitochondria", "Cytoplasm"],
    correctAnswer: "Mitochondria"
  },
  {
    id: 20,
    subject: "Science",
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    correctAnswer: "Mars"
  },
  // {
  //   id: 21,
  //   subject: "Science",
  //   question: "Which vitamin is produced by sunlight on human skin?",
  //   options: ["Vitamin A", "Vitamin B", "Vitamin C", "Vitamin D"],
  //   correctAnswer: "Vitamin D"
  // },
  // {
  //   id: 22,
  //   subject: "Science",
  //   question: "How many bones are in the adult human body?",
  //   options: ["196", "206", "216", "226"],
  //   correctAnswer: "206"
  // },
  // {
  //   id: 23,
  //   subject: "Science",
  //   question: "Which gas do plants absorb during photosynthesis?",
  //   options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
  //   correctAnswer: "Carbon Dioxide"
  // },
  // {
  //   id: 24,
  //   subject: "Science",
  //   question: "What is the largest organ of the human body?",
  //   options: ["Liver", "Heart", "Skin", "Brain"],
  //   correctAnswer: "Skin"
  // },
  // {
  //   id: 25,
  //   subject: "Science",
  //   question: "Which blood group is known as the universal donor?",
  //   options: ["A+", "B+", "AB+", "O-"],
  //   correctAnswer: "O-"
  // },
  // {
  //   id: 26,
  //   subject: "Science",
  //   question: "What is the hardest natural substance on Earth?",
  //   options: ["Gold", "Iron", "Diamond", "Quartz"],
  //   correctAnswer: "Diamond"
  // },
  // {
  //   id: 27,
  //   subject: "Science",
  //   question: "Which planet is the largest in our solar system?",
  //   options: ["Earth", "Saturn", "Jupiter", "Uranus"],
  //   correctAnswer: "Jupiter"
  // },

  // // --- CHEMISTRY (28-36) ---
  // {
  //   id: 28,
  //   subject: "Chemistry",
  //   question: "What is the chemical formula of Water?",
  //   options: ["O2", "CO2", "H2O", "NaCl"],
  //   correctAnswer: "H2O"
  // },
  // {
  //   id: 29,
  //   subject: "Chemistry",
  //   question: "What is the chemical symbol for Gold?",
  //   options: ["Go", "Gd", "Au", "Ag"],
  //   correctAnswer: "Au"
  // },
  // {
  //   id: 30,
  //   subject: "Chemistry",
  //   question: "What is the pH value of pure water?",
  //   options: ["5", "7", "9", "14"],
  //   correctAnswer: "7"
  // },
  // {
  //   id: 31,
  //   subject: "Chemistry",
  //   question: "Which gas is most abundant in Earth's atmosphere?",
  //   options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Argon"],
  //   correctAnswer: "Nitrogen"
  // },
  // {
  //   id: 32,
  //   subject: "Chemistry",
  //   question: "What is the atomic number of Carbon?",
  //   options: ["4", "6", "8", "12"],
  //   correctAnswer: "6"
  // },
  // {
  //   id: 33,
  //   subject: "Chemistry",
  //   question: "What is the common name for Sodium Chloride (NaCl)?",
  //   options: ["Baking Soda", "Table Salt", "Vinegar", "Bleach"],
  //   correctAnswer: "Table Salt"
  // },
  // {
  //   id: 34,
  //   subject: "Chemistry",
  //   question: "Which metal is liquid at room temperature?",
  //   options: ["Iron", "Mercury", "Copper", "Aluminum"],
  //   correctAnswer: "Mercury"
  // },
  // {
  //   id: 35,
  //   subject: "Chemistry",
  //   question: "What is the chemical formula for Methane?",
  //   options: ["CH4", "C2H6", "CO2", "NH3"],
  //   correctAnswer: "CH4"
  // },
  // {
  //   id: 36,
  //   subject: "Chemistry",
  //   question: "Which subatomic particle carries a negative charge?",
  //   options: ["Proton", "Neutron", "Electron", "Nucleus"],
  //   correctAnswer: "Electron"
  // },

  // // --- S.ST / SOCIAL STUDIES (37-45) ---
  // {
  //   id: 37,
  //   subject: "S.st",
  //   question: "How many continents are there in the world?",
  //   options: ["5", "6", "7", "8"],
  //   correctAnswer: "7"
  // },
  // {
  //   id: 38,
  //   subject: "S.st",
  //   question: "Which is the largest ocean on Earth?",
  //   options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
  //   correctAnswer: "Pacific Ocean"
  // },
  // {
  //   id: 39,
  //   subject: "S.st",
  //   question: "Which is the longest river in the world?",
  //   options: ["Amazon River", "Nile River", "Indus River", "Yangtze River"],
  //   correctAnswer: "Nile River"
  // },
  // {
  //   id: 40,
  //   subject: "S.st",
  //   question: "Which is the largest desert in the world?",
  //   options: ["Gobi Desert", "Sahara Desert", "Thar Desert", "Arabian Desert"],
  //   correctAnswer: "Sahara Desert"
  // },
  // {
  //   id: 41,
  //   subject: "S.st",
  //   question: "What is the imaginary line dividing Earth into Northern and Southern Hemispheres?",
  //   options: ["Prime Meridian", "Tropic of Cancer", "Equator", "Arctic Circle"],
  //   correctAnswer: "Equator"
  // },
  // {
  //   id: 42,
  //   subject: "S.st",
  //   question: "Which continent is the largest by land area?",
  //   options: ["Africa", "Asia", "Europe", "North America"],
  //   correctAnswer: "Asia"
  // },
  // {
  //   id: 43,
  //   subject: "S.st",
  //   question: "Where is the headquarters of the United Nations (UN) located?",
  //   options: ["London", "Geneva", "New York", "Paris"],
  //   correctAnswer: "New York"
  // },
  // {
  //   id: 44,
  //   subject: "S.st",
  //   question: "Which is the tallest mountain peak in the world?",
  //   options: ["K2", "Mount Everest", "Nanga Parbat", "Makalu"],
  //   correctAnswer: "Mount Everest"
  // },
  // {
  //   id: 45,
  //   subject: "S.st",
  //   question: "Which country is the largest in the world by land area?",
  //   options: ["Canada", "China", "Russia", "United States"],
  //   correctAnswer: "Russia"
  // },

  // // --- P.ST / PAKISTAN STUDIES (46-54) ---
  // {
  //   id: 46,
  //   subject: "P.st",
  //   question: "When did Pakistan come into being?",
  //   options: ["14 August 1947", "15 August 1947", "23 March 1940", "11 September 1948"],
  //   correctAnswer: "14 August 1947"
  // },
  // {
  //   id: 47,
  //   subject: "P.st",
  //   question: "Who was the first Governor-General of Pakistan?",
  //   options: ["Liaquat Ali Khan", "Quaid-e-Azam Muhammad Ali Jinnah", "Allama Iqbal", "Khawaja Nazimuddin"],
  //   correctAnswer: "Quaid-e-Azam Muhammad Ali Jinnah"
  // },
  // {
  //   id: 48,
  //   subject: "P.st",
  //   question: "Who wrote the national anthem of Pakistan?",
  //   options: ["Allama Iqbal", "Hafeez Jullundhri", "Faiz Ahmed Faiz", "Josh Malihabadi"],
  //   correctAnswer: "Hafeez Jullundhri"
  // },
  // {
  //   id: 49,
  //   subject: "P.st",
  //   question: "What is the capital city of Pakistan?",
  //   options: ["Karachi", "Lahore", "Islamabad", "Rawalpindi"],
  //   correctAnswer: "Islamabad"
  // },
  // {
  //   id: 50,
  //   subject: "P.st",
  //   question: "Which is the highest mountain peak in Pakistan?",
  //   options: ["Nanga Parbat", "Tirich Mir", "K2", "Broad Peak"],
  //   correctAnswer: "K2"
  // }
];

var indexNumber=0
var question =document.getElementById("question")
var options=document.getElementById("options")

var correct=document.getElementById("correct")
var wrong=document.getElementById("wrong")
var correctScore= 0
var wrongScore= 0

var mess=document.getElementById("message")
var nextbtn=document.getElementById("next")
var total= document.getElementById("total")
total.innerHTML=quizQuestions.length
var Score =document.getElementById("score")
var percentage=document.getElementById("percentage")
// var percen = correctScore/quizQuestions.length*100

function start() {
    list =quizQuestions[indexNumber].options
    
    options.innerHTML=""
    question.innerHTML=quizQuestions[indexNumber].question
    
    
    for(var i =0;i < list.length;i++){
        options.innerHTML += `<li onclick="selectOpt(this)" id="Ans">${list[i]}</li>`
     
    }
    nextbtn.disabled=true
      var count=document.getElementById("Scor")
count.innerHTML=`${indexNumber+1}/${quizQuestions.length}`
}

function selectOpt(selectedOpt){
   
    if (selectedOpt.innerHTML === quizQuestions[indexNumber].correctAnswer) {
        // console.log("sahi")
        selectedOpt.style.backgroundColor ="lightgreen"
        correctScore++
        correct.innerHTML=correctScore
        
    }
    
    else{selectedOpt.style.backgroundColor ="red"
        wrongScore++
        wrong.innerHTML=wrongScore 
        
    }
    var ans=document.getElementById("Ans")
    var all= ans.parentNode.children
    console.log(all);
    for (var i = 0; i <all.length; i++) {
      
all[i].style.pointerEvents="none"
        
    }
    nextbtn.disabled = false
    
    
    
}

function next() {
    
    Score.innerHTML=`${correctScore}/${total.innerHTML}`
    
    indexNumber++
    if(indexNumber < quizQuestions.length){

        start()
        console.log(indexNumber);
        
        var count=document.getElementById("Scor")
count.innerHTML=`${indexNumber+1}/${quizQuestions.length}`
        
        
        
    }
    else{
        console.log("sawaal khatam");
        
        percentage.innerHTML=`${(correctScore/quizQuestions.length)*100}%`
        var value=parseInt(percentage.innerHTML)
        var round=Math.round(value)
        percentage.innerHTML=`${value}%`
        
        // Math.fround(percentage.innerHTML=`${correctScore/quizQuestions.length*100}%`)
        console.log(wrong);
        var quizCard =document.getElementById("quizCard")
        quizCard.style.display= "none"
        var result=document.getElementById("result")
        result.style.display ="block"
        if(value>=90){
       
            mess.innerHTML="Outstanding!"
        }else if(value>=80){
mess.innerHTML=" Excellent Work!"
        }else if(value>=70){
mess.innerHTML=" V.Good!"
        }else if(value>=60){
mess.innerHTML=" Good!"
        }else if(value>=50){
mess.innerHTML=" Average!"
}else{
    mess.innerHTML=" You are Failed!"
        }
        
        
       
    }

}











