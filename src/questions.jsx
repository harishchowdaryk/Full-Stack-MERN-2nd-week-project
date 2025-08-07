// src/questions.js

const questionBank = {
  gk: {
    displayName: "General Knowledge",
    image: "https://cdn-icons-png.flaticon.com/512/2942/2942199.png",
    questions: [
      {
        id: 1,
        text: "What is the largest continent?",
        options: ["Africa", "Asia", "North America", "Europe"],
        answer: 1,
      },
      {
        id: 2,
        text: "Which planet is known as the Blue Planet?",
        options: ["Mars", "Venus", "Earth", "Saturn"],
        answer: 2,
      },
    ],
  },
  sports: {
    displayName: "Sports",
    image: "https://cdn-icons-png.flaticon.com/512/2965/2965567.png",
    questions: [
      {
        id: 1,
        text: "How many players in a soccer team (on field)?",
        options: ["9", "10", "11", "12"],
        answer: 2,
      },
      {
        id: 2,
        text: "Which country won the FIFA World Cup 2018?",
        options: ["Germany", "Argentina", "France", "Brazil"],
        answer: 2,
      },
    ],
  },
  cultural: {
    displayName: "Cultural",
    image: "https://cdn-icons-png.flaticon.com/512/3081/3081559.png",
    questions: [
      {
        id: 1,
        text: "Which dance form is from Kerala?",
        options: ["Bharatanatyam", "Kathak", "Mohiniyattam", "Kuchipudi"],
        answer: 2,
      },
      {
        id: 2,
        text: "Oktoberfest is celebrated in which country?",
        options: ["India", "Brazil", "Germany", "Italy"],
        answer: 2,
      },
    ],
  },
};

export default Object.keys(questionBank).reduce((acc, key) => {
  acc[key] = questionBank[key].questions;
  acc[key].displayName = questionBank[key].displayName;
  acc[key].image = questionBank[key].image;
  return acc;
}, {});
