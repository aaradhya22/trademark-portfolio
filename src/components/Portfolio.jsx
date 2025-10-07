import React, { useRef } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function Portfolio() {
  const portfolioRef = useRef();

  const handleDownloadPDF = () => {
    const input = portfolioRef.current;
    html2canvas(input).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF();
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save("Portfolio.pdf");
    });
  };

  // Styles
  const containerStyle = {
    maxWidth: "900px",
    margin: "40px auto",
    padding: "20px",
    fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
    lineHeight: "1.6",
    color: "#333",
    backgroundColor: "#e6f7f2", // light teal background for entire page
    borderRadius: "12px",
  };

  const headerStyle = {
    fontSize: "42px",
    fontWeight: "bold",
    marginBottom: "30px",
    textAlign: "center",
    color: "#008080", // teal
    textShadow: "1px 1px 2px #004d4d",
  };

  const sectionStyle = {
    marginBottom: "35px",
    padding: "20px",
    backgroundColor: "#ffffff",
    borderLeft: "6px solid #20c997", // green accent
    borderRadius: "10px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
  };

  const sectionHeaderStyle = {
    fontSize: "26px",
    fontWeight: "bold",
    color: "#008080", // teal
    marginBottom: "12px",
  };

  const listStyle = {
    paddingLeft: "20px",
  };

  const linkStyle = {
    color: "#20c997", // green links
    textDecoration: "none",
  };

  const buttonStyle = {
    display: "block",
    margin: "30px auto 0 auto",
    padding: "14px 28px",
    background: "linear-gradient(90deg, #20c997, #008080)", // green to teal gradient
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    cursor: "pointer",
    boxShadow: "0 4px 6px rgba(0,0,0,0.15)",
    transition: "all 0.3s ease",
  };

  const handleMouseOver = (e) => {
    e.target.style.transform = "translateY(-2px)";
    e.target.style.boxShadow = "0 6px 12px rgba(0,0,0,0.2)";
  };
  const handleMouseOut = (e) => {
    e.target.style.transform = "translateY(0)";
    e.target.style.boxShadow = "0 4px 6px rgba(0,0,0,0.15)";
  };

  return (
    <div ref={portfolioRef} style={containerStyle}>
      <h1 style={headerStyle}>Aaradhya Asawale</h1>

      <div style={sectionStyle}>
        <h2 style={sectionHeaderStyle}>About Me</h2>
        <p>
          Hello! I’m Aaradhya, a passionate web developer. I enjoy building interactive applications and learning new technologies. I aim to create user-friendly and responsive designs with clean, maintainable code.
        </p>
      </div>

      <div style={sectionStyle}>
        <h2 style={sectionHeaderStyle}>Projects</h2>
        <ul style={listStyle}>
          <li><strong>Project 1:</strong> Description of project 1</li>
          <li><strong>Project 2:</strong> Description of project 2</li>
          <li><strong>Project 3:</strong> Description of project 3</li>
        </ul>
      </div>

      <div style={sectionStyle}>
        <h2 style={sectionHeaderStyle}>Skills</h2>
        <ul style={listStyle}>
          <li>JavaScript / React</li>
          <li>HTML / CSS</li>
          <li>Node.js / Express</li>
          <li>Other tools and technologies</li>
        </ul>
      </div>

      <div style={sectionStyle}>
        <h2 style={sectionHeaderStyle}>Contact</h2>
        <p>Email: <a href="mailto:aaradhya@example.com" style={linkStyle}>aaradhya@example.com</a></p>
        <p>LinkedIn: <a href="https://linkedin.com/in/aaradhya" target="_blank" rel="noreferrer" style={linkStyle}>linkedin.com/in/aaradhya</a></p>
        <p>GitHub: <a href="https://github.com/aaradhya" target="_blank" rel="noreferrer" style={linkStyle}>github.com/aaradhya</a></p>
      </div>

      <button
        style={buttonStyle}
        onClick={handleDownloadPDF}
        onMouseOver={handleMouseOver}
        onMouseOut={handleMouseOut}
      >
        Download PDF
      </button>
    </div>
  );
}
