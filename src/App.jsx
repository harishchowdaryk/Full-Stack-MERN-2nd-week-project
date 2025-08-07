import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./components/Dashboard";
import Exam from "./components/Exam";
import Result from "./components/Result";
import Login from "./components/Login";
import CategorySelect from "./components/CategorySelect";
import questionBank from "./questions";

export default function App() {
  // State for authentication
  const [user, setUser] = useState(null); // { name: string }
  // Page: login, category, dashboard, exam, result
  const [currentPage, setCurrentPage] = useState("login"); 
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [examData, setExamData] = useState({ userAnswers: {}, score: 0 });
  const [questions, setQuestions] = useState([]);

  // Handle successful login
  const handleLogin = (userObj) => {
    setUser(userObj);
    setCurrentPage("category");
  };

  // After category selected, load appropriate questions
  const handleCategorySelect = (catKey) => {
    setSelectedCategory(catKey);
    setQuestions(questionBank[catKey]);
    setCurrentPage("dashboard");
  };

  const handleExamFinish = (userAnswers, score) => {
    setExamData({ userAnswers, score });
    setCurrentPage("result");
  };

  const startExam = () => {
    setExamData({ userAnswers: {}, score: 0 });
    setCurrentPage("exam");
  };

  const goToDashboard = () => {
    setExamData({ userAnswers: {}, score: 0 });
    setCurrentPage("dashboard");
  };

  // Render Login screen first
  if (!user) {
    return <Login onLogin={handleLogin} />;
  }
  // Then category selection screen
  if (!selectedCategory) {
    return (
      <CategorySelect
        onSelect={handleCategorySelect}
        user={user}
      />
    );
  }

  return (
    <div className="app-container">
      <Sidebar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        startExam={startExam}
        user={user}
        setSelectedCategory={setSelectedCategory}
      />
      <div className="main-content">
        <Header currentPage={currentPage} user={user} />
        <div className="page-body">
          {currentPage === "dashboard" && (
            <Dashboard
              startExam={startExam}
              category={selectedCategory}
              categoryName={questionBank[selectedCategory]?.displayName}
            />
          )}
          {currentPage === "exam" && (
            <Exam
              questions={questions}
              onFinish={handleExamFinish}
            />
          )}
          {currentPage === "result" && (
            <Result
              score={examData.score}
              answers={examData.userAnswers}
              questions={questions}
              onRetake={startExam}
              onDashboard={goToDashboard}
            />
          )}
        </div>
      </div>
    </div>
  );
}
