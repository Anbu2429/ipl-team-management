import React from "react";
import { motion } from "framer-motion";
import {useNavigate } from "react-router-dom";

// Variants for staggered paragraph animations
const paragraphVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.6, duration: 0.8, ease: "easeOut" },
  }),
};

const Home = () => {
  // IPL description paragraphs
  const iplInfo = [
    "The Indian Premier League (IPL) is a professional Twenty20 cricket league in India, known globally for its thrilling matches and electric atmosphere.",
    "Founded in 2008, it has rapidly become one of the world’s most popular and lucrative cricket tournaments.",
    "The league features franchise teams representing Indian cities, bringing together both domestic and international stars.",
    "IPL is not just cricket – it’s strategy, entertainment, and business all rolled into one.",
    "With millions of fans worldwide, it continues to push the boundaries of sports and team management.",
  ];
  const navigate=useNavigate();

  return (
    <div
      style={{
        position: "relative",
        minHeight: "100vh",
        backgroundImage:
          "url('https://4kwallpapers.com/images/walls/thumbs_2t/4994.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* Dark overlay */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0,0,0,0.7)",
          zIndex: 0,
        }}
      ></div>

      {/* Home Content */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          color: "white",
          textAlign: "center",
          paddingTop: "15vh",
          paddingLeft: "10%",
          paddingRight: "10%",
        }}
      >
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          style={{
            fontSize: "3rem",
            fontWeight: "bold",
            marginBottom: "1rem",
          }}
        >
          Welcome to IPL Team Management
        </motion.h1>

        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          style={{ fontSize: "1.2rem", marginBottom: "2rem" }}
        >
          Manage your players and teams efficiently with our dynamic platform.
        </motion.p>

        {/* IPL Information Section */}
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.5, duration: 1 }}
          style={{
            background: "rgba(255,255,255,0.1)",
            padding: "25px",
            borderRadius: "10px",
            fontFamily: "'Orbitron', sans-serif", // Digital font
            textAlign: "left",
          }}
        >
          <h2 style={{ fontSize: "2rem", marginBottom: "1rem", textAlign: "center" }}>
            About IPL
          </h2>

          {iplInfo.map((text, i) => (
            <motion.p
              key={i}
              custom={i}
              initial="hidden"
              animate="visible"
              variants={paragraphVariants}
              style={{
                fontSize: "1rem",
                lineHeight: "1.6",
                marginBottom: "1rem",
                color: "#f1f1f1",
                textShadow: "0px 0px 5px #ff4c4c", // glowing effect like digital board
              }}
            >
              {text}
            </motion.p>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5, duration: 1 }}
          style={{ marginTop: "3rem" }}
        >
          <button
            style={{
              padding: "15px 30px",
              fontSize: "1rem",
              background: "#ff4c4c",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              transition: "background 0.3s",
            }}
            onMouseOver={(e) => (e.currentTarget.style.background = "#ff1c1c")}
            onMouseOut={(e) => (e.currentTarget.style.background = "#ff4c4c")}
            onClick={()=>navigate("/team")}
          >
            Get Started
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default Home;
