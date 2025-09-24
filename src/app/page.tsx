// app/page.tsx
import React from "react";

const HomePage = () => {
  const introText = `
    Assalamualaikum! 
    Mera naam Custom GPT hai. 
    Main aapki queries ka jawab dene ke liye yahan hoon.
  `;

  return (
    <main style={styles.container}>
      <h1 style={styles.heading}>Welcome to My Custom GPT</h1>
      <p style={styles.text}>{introText}</p>
    </main>
  );
};

const styles = {
  container: {
    display: "flex",
    flexDirection: "column" as const,
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    backgroundColor: "#f0f0f0",
    fontFamily: "Arial, sans-serif",
    padding: "20px",
    textAlign: "center" as const,
  },
  heading: {
    fontSize: "2.5rem",
    marginBottom: "1rem",
  },
  text: {
    fontSize: "1.2rem",
    color: "#333",
    lineHeight: 1.5,
  },
};

export default HomePage;
