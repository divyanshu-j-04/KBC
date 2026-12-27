const information = [
  ["What is (50 - 70 + 20) ?", "0", "-40", "40", "-20", "0"],
  [
    "Who was the first person to climb Mount Everest?",
    "Kangaroo",
    "Everest",
    "Christopher Columbus",
    "Himalayas",
    "Christopher Columbus",
  ],
  [
    "What is the capital of France?",
    "Paris",
    "London",
    "Berlin",
    "Madrid",
    "Paris",
  ],
  [
    "What is the capital of India?",
    "New Delhi",
    "Mumbai",
    "Bangalore",
    "Chennai",
    "New Delhi",
  ],
  [
    "Who is the current Prime Minister of India?",
    "Narendra Modi",
    "Rahul Gandhi",
    "Mamta Banarjee",
    "Jawaharlal Nehru",
    "Narendra Modi",
  ],
  [
    "What is the name of the main character in the anime 'Dragon Ball Z'?",
    "Vegeta",
    "Goku",
    "Piccolo",
    "Gohan",
    "Goku",
  ],
  [
    "Which of the following geometric shapes has three sides?",
    "Square",
    "Circle",
    "Triangle",
    "Pentagon",
    "Triangle",
  ],
  [
    "What is the capital city of Japan?",
    "Beijing",
    "Seoul",
    "Tokyo",
    "Bangkok",
    "Tokyo",
  ],
  [
    "The legislative branch of the U.S. government is primarily known as what?",
    "The Cabinet",
    "The Supreme Court",
    "The Congress",
    "The Presidency",
    "The Congress",
  ],
  [
    "In the metric system, how many grams are in one kilogram?",
    "10",
    "100",
    "1,000",
    "10,000",
    "1,000",
  ],
  [
    "What is the chemical symbol for the element Gold?",
    "Gd",
    "Au",
    "Ag",
    "Go",
    "Au",
  ],
  [
    "What is the main function of the human heart?",
    "Filter blood",
    "Pump blood",
    "Produce hormones",
    "Generate thoughts",
    "Pump blood",
  ],
  [
    "Which planet is known for having a prominent system of rings?",
    "Mars",
    "Jupiter",
    "Saturn",
    "Venus",
    "Saturn",
  ],
  [
    "What process do plants use to convert light energy into chemical energy?",
    "Respiration",
    "Fermentation",
    "Photosynthesis",
    "Transpiration",
    "Photosynthesis",
  ],
  [
    "What is the term for a substance that cannot be broken down into simpler substances by chemical means?",
    "Compound",
    "Element",
    "Molecule",
    "Mixture",
    "Element",
  ],
  ["What is the only even **prime number**?", "0", "1", "2", "4", "2"],
  [
    "What is the name of the force that keeps us grounded on Earth?",
    "Tension",
    "Friction",
    "Magnetism",
    "Gravity",
    "Gravity",
  ],
  [
    "In physics, what is the unit of electric current?",
    "Volt",
    "Ohm",
    "Ampere",
    "Watt",
    "Ampere",
  ],
  [
    "Which animal is known as the 'King of the Jungle'?",
    "Tiger",
    "Lion",
    "Elephant",
    "Bear",
    "Lion",
  ],
  [
    "Which continent is the largest by land area?",
    "North America",
    "Africa",
    "Asia",
    "Europe",
    "Asia",
  ],
  [
    "What is the capital city of Australia?",
    "Sydney",
    "Melbourne",
    "Canberra",
    "Perth",
    "Canberra",
  ],
  [
    "What is the largest ocean on Earth?",
    "Atlantic Ocean",
    "Indian Ocean",
    "Pacific Ocean",
    "Arctic Ocean",
    "Pacific Ocean",
  ],
  [
    "The historical site of the Great Pyramids of Giza is located in which country?",
    "Turkey",
    "Iraq",
    "Egypt",
    "Greece",
    "Egypt",
  ],
  [
    "Which mountain is the tallest in the world above sea level?",
    "K2",
    "Mount Everest",
    "Mount Kilimanjaro",
    "Mount Fuji",
    "Mount Everest",
  ],
  [
    "How many Great Lakes are shared by the United States and Canada?",
    "Three",
    "Four",
    "Five",
    "Six",
    "Five",
  ],
  [
    "Which river is the longest in the world?",
    "Amazon River",
    "Yangtze River",
    "Mississippi River",
    "Nile River",
    "Nile River",
  ],
  [
    "What is the nickname for the bell in the Elizabeth Tower at the Palace of Westminster in London?",
    "Little Ben",
    "Big Ben",
    "Great Bell",
    "Westminster Bell",
    "Big Ben",
  ],
  [
    "Which country is home to the Kangaroo?",
    "New Zealand",
    "South Africa",
    "Australia",
    "India",
    "Australia",
  ],
  [
    "In which city would you find the Colosseum?",
    "Paris",
    "London",
    "Rome",
    "Athens",
    "Rome",
  ],

  // HISTORY & POLITICS
  [
    "In what year did World War II officially end?",
    "1941",
    "1945",
    "1939",
    "1950",
    "1945",
  ],
  [
    "Who was the first President of the United States?",
    "John Adams",
    "Thomas Jefferson",
    "George Washington",
    "Benjamin Franklin",
    "George Washington",
  ],
  [
    "Which historical figure is credited with discovering America in 1492?",
    "Marco Polo",
    "Ferdinand Magellan",
    "Christopher Columbus",
    "Vasco da Gama",
    "Christopher Columbus",
  ],
  [
    "Which document declares that all people have a right to life, liberty, and the pursuit of happiness?",
    "The Constitution",
    "The Bill of Rights",
    "The Declaration of Independence",
    "The Articles of Confederation",
    "The Declaration of Independence",
  ],
  [
    "Who was the first person to walk on the moon?",
    "Buzz Aldrin",
    "Yuri Gagarin",
    "Neil Armstrong",
    "John Glenn",
    "Neil Armstrong",
  ],
  [
    "What is the more common name for the painting officially titled 'La Gioconda'?",
    "The Last Supper",
    "Mona Lisa",
    "The Starry Night",
    "The Scream",
    "Mona Lisa",
  ],
  [
    "The Berlin Wall fell in what year?",
    "1985",
    "1989",
    "1991",
    "1979",
    "1989",
  ],
  [
    "Who is often credited with inventing the telephone?",
    "Nikola Tesla",
    "Thomas Edison",
    "Alexander Graham Bell",
    "Guglielmo Marconi",
    "Alexander Graham Bell",
  ],
  [
    "In Greek mythology, who is the king of the gods?",
    "Poseidon",
    "Hades",
    "Ares",
    "Zeus",
    "Zeus",
  ],
  [
    "What event is widely considered to have started World War I?",
    "Attack on Pearl Harbor",
    "Assassination of Archduke Franz Ferdinand",
    "Sinking of the Titanic",
    "Invasion of Poland",
    "Assassination of Archduke Franz Ferdinand",
  ],

  // ANIME, MANGA & POP CULTURE
  [
    "What item does Harry Potter use to make himself invisible?",
    "Time Turner",
    "Invisibility Cloak",
    "Elder Wand",
    "Marauder's Map",
    "Invisibility Cloak",
  ],
  [
    "What is the name of the main pirate crew in the anime 'One Piece'?",
    "Heart Pirates",
    "Red Hair Pirates",
    "Kid Pirates",
    "Straw Hat Pirates",
    "Straw Hat Pirates",
  ],
  [
    "What is the highest-grossing film of all time (unadjusted for inflation)?",
    "Avatar",
    "Titanic",
    "Avengers: Endgame",
    "Star Wars: The Force Awakens",
    "Avatar",
  ],
  [
    "In the Pokémon world, what is the name of the electric mouse Pokémon?",
    "Pikachu",
    "Charmander",
    "Squirtle",
    "Bulbasaur",
    "Pikachu",
  ],
  [
    "Who wrote the *A Song of Ice and Fire* book series, which inspired *Game of Thrones*?",
    "J.R.R. Tolkien",
    "George R.R. Martin",
    "Robert Jordan",
    "Brandon Sanderson",
    "George R.R. Martin",
  ],
  [
    "In the film *The Matrix*, what is the main character's name *before* he becomes Neo?",
    "Mr. Smith",
    "Morpheus",
    "Thomas Anderson",
    "Agent Johnson",
    "Thomas Anderson",
  ],
  [
    "What iconic weapon is wielded by a Jedi in the *Star Wars* franchise?",
    "Blaster Rifle",
    "Lightsaber",
    "Phaser",
    "Whip",
    "Lightsaber",
  ],
  [
    "Which studio animated classic movies like *Spirited Away* and *My Neighbor Totoro*?",
    "Sunrise",
    "Madhouse",
    "Studio Ghibli",
    "Toei Animation",
    "Studio Ghibli",
  ],
  [
    "What is the name of the bear known for loving honey in children's literature?",
    "Paddington",
    "Baloo",
    "Winnie-the-Pooh",
    "Yogi",
    "Winnie-the-Pooh",
  ],
  [
    "The story of a young boy who finds a Death Note belongs to which popular manga/anime?",
    "Attack on Titan",
    "Death Note",
    "Bleach",
    "Naruto",
    "Death Note",
  ],

  // MISCELLANEOUS & FOOD
  [
    "What is the only food that theoretically never spoils?",
    "Cheese",
    "Rice",
    "Honey",
    "Dried Beans",
    "Honey",
  ],
  [
    "How many bones are in the average adult human body?",
    "150",
    "206",
    "300",
    "256",
    "206",
  ],
  [
    "What is the primary ingredient in guacamole?",
    "Tomato",
    "Avocado",
    "Lime",
    "Onion",
    "Avocado",
  ],
  [
    "What does the acronym 'WWW' stand for in a website address?",
    "World Web Works",
    "Wide World Web",
    "World Wide Web",
    "Web World Wide",
    "World Wide Web",
  ],
  [
    "The Olympic Games are held every how many years?",
    "Two",
    "Three",
    "Four",
    "Five",
    "Four",
  ],
  [
    "Which color is produced by mixing blue and yellow?",
    "Red",
    "Green",
    "Purple",
    "Orange",
    "Green",
  ],
  [
    "What is the capital city of France?",
    "Berlin",
    "Madrid",
    "Rome",
    "Paris",
    "Paris",
  ],
  [
    "What is a group of lions called?",
    "Herd",
    "Pack",
    "Pride",
    "Flock",
    "Pride",
  ],
  [
    "What is the name of the tip of a shoelace?",
    "Aglet",
    "Lace-end",
    "Ferrule",
    "Crimp",
    "Aglet",
  ],
  [
    "How many sides does a hexagon have?",
    "Four",
    "Five",
    "Six",
    "Seven",
    "Six",
  ],
  [
    "In ethical philosophy, what is the term for a moral perspective that judges an action based on the consequences it produces?",
    "Deontology",
    "Utilitarianism",
    "Existentialism",
    "Nihilism",
    "Utilitarianism",
  ],
  [
    "Which of the following is considered the primary ethical goal of journalism?",
    "Entertainment",
    "Profit Generation",
    "Objectivity and Truthfulness",
    "Political Advocacy",
    "Objectivity and Truthfulness",
  ],
  [
    "What is the principle of 'Do No Harm' often referred to in medical ethics?",
    "Beneficence",
    "Autonomy",
    "Veracity",
    "Non-maleficence",
    "Non-maleficence",
  ],

  // NATURE QUESTIONS
  [
    "What is the gaseous layer surrounding the Earth primarily composed of Nitrogen and Oxygen?",
    "Hydrosphere",
    "Lithosphere",
    "Atmosphere",
    "Biosphere",
    "Atmosphere",
  ],
  [
    "What is the term for an animal whose diet consists *only* of plants?",
    "Omnivore",
    "Carnivore",
    "Herbivore",
    "Insectivore",
    "Herbivore",
  ],
];

const question = document.querySelector(".question");
const options = document.querySelectorAll(".option");
const number = document.querySelector(".played span");
const score = document.querySelector(".score span");
const continueBtn = document.querySelector(".continue");
let alreadyAnswered = [];
let selectedAnswer = "";
let correctAnswer = "";

// generate a random question and answer pair
function generateQuestionAndAnswer() {
  let randomIndex = Math.floor(Math.random() * information.length);
  while (alreadyAnswered.includes(randomIndex)) {
    randomIndex = Math.floor(Math.random() * information.length);
  }
  alreadyAnswered.push(randomIndex);
  question.innerHTML = information[randomIndex][0];
  correctAnswer = information[randomIndex].at(-1);
  let opt = [];
  for (let i = 1; i < 5; i++) {
    opt.push(information[randomIndex][i]);
  }

  // shuffle the options
  opt.sort(() => Math.random() - 0.5);

  options.forEach((option, index) => {
    option.innerHTML = opt[index];
  });
}
generateQuestionAndAnswer();

function selectAnswer() {
  options.forEach((option, index) => {
    option.addEventListener("click", () => {
      for (let i = 0; i < 4; i++) {
        if (i === index) {
          options[i].style.backgroundColor = "yellow";
          selectedAnswer = option.innerHTML;
        } else {
          options[i].style.backgroundColor = "white";
        }
      }
    });
  });
}
selectAnswer();

function onClickContinue() {
  continueBtn.addEventListener("click", () => {
    if (alreadyAnswered.length >= 20) {
      if (selectedAnswer !== "") {
        if (selectedAnswer === correctAnswer) {
          score.innerHTML = String(parseInt(score.innerHTML) + 1);
          for (let i = 0; i < 4; i++) {
            if (options[i].innerHTML === correctAnswer) {
              options[i].style.backgroundColor = "green";
              options[i].style.color = "white";
            } else {
              options[i].style.backgroundColor = "red";
              options[i].style.color = "white";
            }
            options[i].disabled = true;
          }
        } else {
          for (let i = 0; i < 4; i++) {
            if (options[i].innerHTML === correctAnswer) {
              options[i].style.backgroundColor = "green";
              options[i].style.color = "white";
            } else if (options[i].innerHTML === selectedAnswer) {
              options[i].style.backgroundColor = "yellow";
              options[i].style.color = "white";
            } else {
              options[i].style.backgroundColor = "red";
              options[i].style.color = "white";
            }
            options[i].disabled = true;
          }
        }
        setTimeout(() => {
          localStorage.setItem("quizScore", score.innerHTML);
          window.location.href = "./end.html";
        }, 3000);
      }
    } else {
      if (selectedAnswer !== "") {
        if (selectedAnswer === correctAnswer) {
          score.innerHTML = String(parseInt(score.innerHTML) + 1);
          for (let i = 0; i < 4; i++) {
            if (options[i].innerHTML === correctAnswer) {
              options[i].style.backgroundColor = "green";
              options[i].style.color = "white";
            } else {
              options[i].style.backgroundColor = "red";
              options[i].style.color = "white";
            }
            options[i].disabled = true;
          }
        } else {
          for (let i = 0; i < 4; i++) {
            if (options[i].innerHTML === correctAnswer) {
              options[i].style.backgroundColor = "green";
              options[i].style.color = "white";
            } else if (options[i].innerHTML === selectedAnswer) {
              options[i].style.backgroundColor = "yellow";
              options[i].style.color = "white";
            } else {
              options[i].style.backgroundColor = "red";
              options[i].style.color = "white";
            }
            options[i].disabled = true;
          }
        }
      }
      number.innerHTML = String(parseInt(number.innerHTML) + 1);
      selectedAnswer = "";
      setTimeout(() => {
        options.forEach((option) => {
          option.style.backgroundColor = "white";
          option.style.color = "black";
          option.disabled = false;
        });
        generateQuestionAndAnswer();
      }, 3000);
    }
  });
}
onClickContinue();

// function onHoverOption() {
//   options.forEach((option) => {
//     option.addEventListener("mouseover", () => {
//       option.style.backgroundColor = "yellow";
//       option.style.color = "brown";
//     });
//     option.addEventListener("mouseout", () => {
//       option.style.backgroundColor = "white";
//       option.style.color = "black";
//     });
//   });
// }
// onHoverOption();

function clickedReset() {
  localStorage.removeItem("quizScore");
  window.location.href = "./questions.html";
}
