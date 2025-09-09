import React from "react";
import { ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

import BANANA_MAIN from "./assets/banana.png";
import BANANA_DECOR from "./assets/banana2.png";

import "./index.css";

const distribution = [
  { name: "Mining Rewards & Reward Pool", value: "50%" },
  { name: "Public Sale", value: "25%" },
  { name: "Marketing Vesting", value: "3%" },
  { name: "Development Vesting", value: "3%" },
  { name: "Team Vesting", value: "3%" },
  { name: "Liquidity Contract", value: "7%" },
  { name: "Treasury Contract", value: "3%" },
  { name: "CryptoIn1 App Reward", value: "6%" },
];

export default function App() {
  return (
    <div className="app-root">
      <div className="page-wrap">
        <div className="card">
          {/* decorative banana top-right */}
          {/* <img src={BANANA_DECOR} alt="decor outside" className="banana-decor-outside" /> */}

          <div className="card-inner">
            {/* LEFT column */}
            <div className="left-area">
              <h2 className="section-title">TOKENOMICS</h2>

              <div className="banana-column">
                <div className="banana-panel">
                  <motion.img
                    src={BANANA_MAIN}
                    alt="peeled banana"
                    className="banana-main"
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  />
                </div>

                <div className="banana-bottom">
                  <img src={BANANA_DECOR} alt="small banana" className="banana-bottom-img" />
                </div>
              </div>
            </div>

            {/* RIGHT column - CryptoIn1 card */}
            <aside className="right-area">
              <div className="crypto-card">
                <div className="crypto-card-inner">
                  <h3 className="crypto-title">CryptoIn1</h3>
                  <p className="crypto-supply">
                    Maximum Supply <strong>12,000,000 CIN1</strong>
                  </p>

                  <div className="crypto-list">
                    <ul>
                      {distribution.map((d) => (
                        <li key={d.name} className="crypto-list-row">
                          <span className="crypto-name">{d.name}</span>
                          <span className="crypto-value">{d.value}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="crypto-footer">
                  <button className="crypto-cta">
                    Read More <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}