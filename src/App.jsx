import React, { useEffect, useState } from "react";
import DesignBrief from "./pages/DesignBrief";
import LayoutSelection from "./pages/LayoutSelection";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [introDone, setIntroDone] = useState(false);
  

  useEffect(() => {
    const timer = setTimeout(() => {
      setIntroDone(true);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);
  if (currentPage === "design") {
  return <DesignBrief />;
}

  return (
    <>
      <style>{`
        *{
          margin:0;
          padding:0;
          box-sizing:border-box;
        }

        body{
          overflow:hidden;
          background:#0A0A0C;
        }

        .app{
          width:100vw;
          height:100vh;
          background:
          radial-gradient(circle at center,
          #1B1B22 0%,
          #0A0A0C 60%,
          #050506 100%);
          color:white;
          font-family:Arial, sans-serif;
          display:flex;
          justify-content:center;
          align-items:center;
          position:relative;
        }

        .landing{
          text-align:center;
          opacity:${introDone ? 1 : 0};
          transform:${introDone ? "translateY(0px)" : "translateY(20px)"};
          transition:all .8s ease;
        }

        .logo-intro{
          position:absolute;
          display:flex;
          justify-content:center;
          align-items:center;
          flex-direction:column;
          inset:0;
          background:#0A0A0C;
          z-index:100;
          pointer-events:none;
          animation:hideIntro .8s ease forwards;
          animation-delay:1s;
        }

        @keyframes hideIntro{
          to{
            opacity:0;
            visibility:hidden;
          }
        }

        .circle-logo{
          width:150px;
          height:150px;
          border-radius:50%;
          border:2px solid #D4AF37;
          display:flex;
          justify-content:center;
          align-items:center;
          color:#D4AF37;
          font-size:72px;
          font-weight:300;
          box-shadow:0 0 40px rgba(212,175,55,.35);
          animation:logoReveal .9s ease forwards;
        }

        @keyframes logoReveal{
          0%{
            transform:scale(.2);
            opacity:0;
          }

          70%{
            transform:scale(1.1);
          }

          100%{
            transform:scale(1);
            opacity:1;
          }
        }

        .intro-title{
          color:#D4AF37;
          letter-spacing:8px;
          margin-top:20px;
          font-size:40px;
          opacity:0;
          animation:titleReveal .8s ease forwards;
          animation-delay:.4s;
        }

        @keyframes titleReveal{
          to{
            opacity:1;
          }
        }

        .dot{
          color:#D4AF37;
          font-size:22px;
          margin-bottom:18px;
        }

        .main-logo{
          width:120px;
          height:120px;
          border-radius:50%;
          border:2px solid #D4AF37;
          display:flex;
          justify-content:center;
          align-items:center;
          margin:0 auto 25px;
          color:#D4AF37;
          font-size:58px;
          box-shadow:0 0 25px rgba(212,175,55,.15);
        }

        .brand{
          font-size:72px;
          font-weight:200;
          letter-spacing:8px;
        }

        .tagline{
          color:#D4AF37;
          margin-top:15px;
          letter-spacing:4px;
          text-transform:uppercase;
          font-size:14px;
        }

        .desc{
          margin-top:30px;
          color:#8A8A93;
          font-size:22px;
          line-height:1.8;
        }

        .btn{
          margin-top:50px;
          background:#D4AF37;
          border:none;
          color:black;
          padding:18px 42px;
          border-radius:999px;
          font-weight:600;
          cursor:pointer;
          letter-spacing:2px;
          transition:.3s;
        }

        .btn:hover{
          transform:translateY(-3px);
        }
      `}</style>

      <div className="app">

        {/* Netflix Style Intro */}
        <div className="logo-intro">
          <div className="circle-logo">A</div>
          <div className="intro-title">AIrchitect</div>
        </div>

        {/* Landing Page */}
        <div className="landing">

          <div className="dot"></div>

          <div className="main-logo">
            A
          </div>

          <h1 className="brand">
            AIrchitect
          </h1>

          <div className="tagline">
            Design Intelligence for the Future
          </div>

          <div className="desc">
            Transform empty land into
            <br />
            intelligent architecture.
          </div>

          <button
  className="btn"
  onClick={() => setCurrentPage("design")}
>
  Begin Building →
</button>
        </div>

      </div>
    </>
  );
}