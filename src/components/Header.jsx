import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="header">
      <h1>Which element are you?</h1>
      <h3>based on random things</h3>
      <Link to="/" className="header__title">Home</Link>
      <Link to="/Quiz">Quiz</Link>
      </header>
  );
}