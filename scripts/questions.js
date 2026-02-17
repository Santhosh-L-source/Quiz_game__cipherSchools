// Quiz Questions Database
const quizData = {
    generalKnowledge: {
        name: "General Knowledge",
        icon: "🌍",
        color: "#6C63FF",
        questions: [
            {
                question: "What is the capital of France?",
                options: ["London", "Berlin", "Paris", "Madrid"],
                correct: 2,
                difficulty: "easy"
            },
            {
                question: "Which planet is known as the Red Planet?",
                options: ["Venus", "Mars", "Jupiter", "Saturn"],
                correct: 1,
                difficulty: "easy"
            },
            {
                question: "Who painted the Mona Lisa?",
                options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
                correct: 2,
                difficulty: "medium"
            },
            {
                question: "What is the largest ocean on Earth?",
                options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
                correct: 3,
                difficulty: "easy"
            },
            {
                question: "In which year did World War II end?",
                options: ["1943", "1944", "1945", "1946"],
                correct: 2,
                difficulty: "medium"
            },
            {
                question: "What is the smallest country in the world?",
                options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"],
                correct: 1,
                difficulty: "medium"
            },
            {
                question: "Who wrote 'Romeo and Juliet'?",
                options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"],
                correct: 1,
                difficulty: "easy"
            },
            {
                question: "What is the hardest natural substance on Earth?",
                options: ["Gold", "Iron", "Diamond", "Platinum"],
                correct: 2,
                difficulty: "medium"
            },
            {
                question: "How many continents are there?",
                options: ["5", "6", "7", "8"],
                correct: 2,
                difficulty: "easy"
            },
            {
                question: "What is the chemical symbol for gold?",
                options: ["Go", "Gd", "Au", "Ag"],
                correct: 2,
                difficulty: "hard"
            }
        ]
    },
    science: {
        name: "Science",
        icon: "🔬",
        color: "#4ECDC4",
        questions: [
            {
                question: "What is the speed of light in vacuum?",
                options: ["299,792 km/s", "199,792 km/s", "399,792 km/s", "99,792 km/s"],
                correct: 0,
                difficulty: "hard"
            },
            {
                question: "What is the chemical formula for water?",
                options: ["H2O", "CO2", "O2", "H2O2"],
                correct: 0,
                difficulty: "easy"
            },
            {
                question: "How many bones are in the human body?",
                options: ["196", "206", "216", "186"],
                correct: 1,
                difficulty: "medium"
            },
            {
                question: "What is the powerhouse of the cell?",
                options: ["Nucleus", "Ribosome", "Mitochondria", "Chloroplast"],
                correct: 2,
                difficulty: "easy"
            },
            {
                question: "What gas do plants absorb from the atmosphere?",
                options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
                correct: 2,
                difficulty: "easy"
            },
            {
                question: "What is the most abundant element in the universe?",
                options: ["Oxygen", "Carbon", "Hydrogen", "Helium"],
                correct: 2,
                difficulty: "medium"
            },
            {
                question: "At what temperature does water boil (at sea level)?",
                options: ["90°C", "100°C", "110°C", "120°C"],
                correct: 1,
                difficulty: "easy"
            },
            {
                question: "What is the study of earthquakes called?",
                options: ["Meteorology", "Seismology", "Geology", "Volcanology"],
                correct: 1,
                difficulty: "hard"
            },
            {
                question: "How many planets are in our solar system?",
                options: ["7", "8", "9", "10"],
                correct: 1,
                difficulty: "easy"
            },
            {
                question: "What is the atomic number of carbon?",
                options: ["4", "6", "8", "12"],
                correct: 1,
                difficulty: "medium"
            }
        ]
    },
    technology: {
        name: "Technology",
        icon: "💻",
        color: "#FF6B6B",
        questions: [
            {
                question: "Who is known as the father of computers?",
                options: ["Alan Turing", "Charles Babbage", "Steve Jobs", "Bill Gates"],
                correct: 1,
                difficulty: "medium"
            },
            {
                question: "What does HTTP stand for?",
                options: ["HyperText Transfer Protocol", "High Transfer Text Protocol", "HyperText Transmission Protocol", "High Text Transfer Protocol"],
                correct: 0,
                difficulty: "medium"
            },
            {
                question: "What year was the first iPhone released?",
                options: ["2005", "2006", "2007", "2008"],
                correct: 2,
                difficulty: "medium"
            },
            {
                question: "What does CPU stand for?",
                options: ["Central Processing Unit", "Computer Personal Unit", "Central Processor Unit", "Computer Processing Unit"],
                correct: 0,
                difficulty: "easy"
            },
            {
                question: "Who founded Microsoft?",
                options: ["Steve Jobs", "Bill Gates", "Mark Zuckerberg", "Elon Musk"],
                correct: 1,
                difficulty: "easy"
            },
            {
                question: "What does AI stand for?",
                options: ["Advanced Intelligence", "Artificial Intelligence", "Automated Intelligence", "Applied Intelligence"],
                correct: 1,
                difficulty: "easy"
            },
            {
                question: "What is the main programming language for Android development?",
                options: ["Swift", "Python", "Kotlin", "Ruby"],
                correct: 2,
                difficulty: "hard"
            },
            {
                question: "What does RAM stand for?",
                options: ["Random Access Memory", "Read Access Memory", "Rapid Access Memory", "Run Access Memory"],
                correct: 0,
                difficulty: "easy"
            },
            {
                question: "Which company developed the Java programming language?",
                options: ["Microsoft", "Apple", "Sun Microsystems", "IBM"],
                correct: 2,
                difficulty: "hard"
            },
            {
                question: "What does URL stand for?",
                options: ["Uniform Resource Locator", "Universal Resource Locator", "Uniform Resource Link", "Universal Resource Link"],
                correct: 0,
                difficulty: "medium"
            }
        ]
    },
    history: {
        name: "History",
        icon: "📚",
        color: "#FFD93D",
        questions: [
            {
                question: "Who was the first President of the United States?",
                options: ["Thomas Jefferson", "George Washington", "Abraham Lincoln", "John Adams"],
                correct: 1,
                difficulty: "easy"
            },
            {
                question: "In which year did the Titanic sink?",
                options: ["1910", "1911", "1912", "1913"],
                correct: 2,
                difficulty: "medium"
            },
            {
                question: "Who built the Great Wall of China?",
                options: ["Qin Shi Huang", "Genghis Khan", "Sun Tzu", "Confucius"],
                correct: 0,
                difficulty: "hard"
            },
            {
                question: "What ancient wonder was located in Alexandria?",
                options: ["Colossus of Rhodes", "Hanging Gardens", "Lighthouse", "Statue of Zeus"],
                correct: 2,
                difficulty: "hard"
            },
            {
                question: "Who discovered America in 1492?",
                options: ["Vasco da Gama", "Christopher Columbus", "Ferdinand Magellan", "Marco Polo"],
                correct: 1,
                difficulty: "easy"
            },
            {
                question: "What was the name of the ship that brought the Pilgrims to America?",
                options: ["Santa Maria", "Mayflower", "Endeavour", "Golden Hind"],
                correct: 1,
                difficulty: "medium"
            },
            {
                question: "Who was the British Prime Minister during most of World War II?",
                options: ["Neville Chamberlain", "Clement Attlee", "Winston Churchill", "Anthony Eden"],
                correct: 2,
                difficulty: "medium"
            },
            {
                question: "In which year did the Berlin Wall fall?",
                options: ["1987", "1988", "1989", "1990"],
                correct: 2,
                difficulty: "medium"
            },
            {
                question: "Who was the first person to walk on the moon?",
                options: ["Buzz Aldrin", "Neil Armstrong", "Yuri Gagarin", "John Glenn"],
                correct: 1,
                difficulty: "easy"
            },
            {
                question: "What year did World War I begin?",
                options: ["1912", "1913", "1914", "1915"],
                correct: 2,
                difficulty: "medium"
            }
        ]
    }
};
