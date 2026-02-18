import React from "react";
import ProfileCard from "./components/ProfileCard";
import "./App.css";

function App() {
  const profiles = [
    {
      id: 1,
      name: "Ganavi K",
      role: "Frontend Developer",
      description: "Passionate about React and UI design."
    },
    {
      id: 2,
      name: "Rahul Sharma",
      role: "Backend Developer",
      description: "Loves Node.js and database design."
    },
    {
      id: 3,
      name: "Anjali Rao",
      role: "Full Stack Developer",
      description: "Enjoys building scalable web apps."
    }
  ];

  return (
    <div className="container">
      <h1>Interactive Profile Card System</h1>

      {profiles.map((profile) => (
        <ProfileCard
          key={profile.id}
          name={profile.name}
          role={profile.role}
          description={profile.description}
        />
      ))}
    </div>
  );
}

export default App;
