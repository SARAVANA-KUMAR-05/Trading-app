import React from "react";
import Header from "./Header";
import BackButton from "./BackButton";

function HomePage() {
  return (
    <div className="home-page">
      <Header />
      <div className="home-content">
        <BackButton />
        <h1 className="welcome-title">Welcome to Trading App!</h1>
        <p className="welcome-subtitle">
          Experience real-time trading with live market updates and secure transactions.
        </p>
        {/* <button className="explore-button">Explore Markets</button> */}
        <img
          src="https://images.unsplash.com/photo-1579546929662-711aa81148cf?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80"
          alt="Stock Market"
          className="stock-image"
        />
      </div>
    </div>
  );
}

export default HomePage;
