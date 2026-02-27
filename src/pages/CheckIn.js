import { useState } from "react";
import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";

export default function CheckIn() {
    const [name, setName] = useState("");
    const [department, setDepartment] = useState("");
    const [showPopup, setShowPopup] = useState(false);
    const [popupData, setPopupData] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!name || !department) return;

        await addDoc(collection(db, "players"), {
            name,
            department,
            score: 0,
            played: false,
            createdAt: new Date()
        });

        setPopupData({ name, department });
        setName("");
        setDepartment("");
        setShowPopup(true);
    };

    return (
        <div className="container">
            <div className="overlay"></div>

            <div className="card">
                <h1>🧧 XUÂN MAY MẮN 2026</h1>
                <p className="subtitle">Check-in để tham gia chương trình</p>

                <div className="logo-box">
                    <img src="/logo-viendong.png" alt="Logo trường" />
                </div>

                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Họ và tên"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />

                    <input
                        type="text"
                        placeholder="Phòng ban"
                        value={department}
                        onChange={(e) => setDepartment(e.target.value)}
                    />

                    <button type="submit">🎊 Tham Gia Ngay</button>
                </form>
            </div>

            {/* ===== POPUP ===== */}
            {showPopup && popupData && (
                <div className="popup-overlay">
                    <div className="popup">
                        <div className="popup-content">
                            <h2>🎊 Đăng ký thành công</h2>

                            <div className="info-box">
                                <p className="label">Thông tin đăng ký</p>
                                <p className="info-item">👤 {popupData.name}</p>
                                <p className="info-item">🏢 {popupData.department}</p>
                            </div>

                            <button
                                className="close-btn"
                                onClick={() => {
                                    setShowPopup(false);
                                    setPopupData(null);
                                }}
                            >
                                🧧 Đóng
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <style>{`
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
          font-family: Arial, sans-serif;
        }

        .container {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
            background-image: 
    linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.6)),
    url("/background1.png");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
          position: relative;
          overflow: hidden;
          padding: 20px;
        }

        .overlay {
          position: absolute;
          inset: 0;
          background-image:
            radial-gradient(circle at 20% 30%, rgba(255,215,0,0.3) 0%, transparent 40%),
            radial-gradient(circle at 80% 70%, rgba(255,255,255,0.2) 0%, transparent 40%);
          animation: pulse 4s infinite alternate;
        }

        .card {
            position: relative;
            background: rgba(255, 255, 255, 0.97);
            padding: 60px 50px;
            border-radius: 30px;
            box-shadow: 0 30px 80px rgba(0,0,0,0.5);
            width: 100%;
            max-width: 520px;   /* TĂNG TỪ 420 -> 520 */
            text-align: center;
            border: 5px solid #facc15;
            z-index: 1;
        }

        h1 {
          font-size: 34px;
          margin-bottom: 10px;
          color: #b91c1c;
        }

        .subtitle {
          margin-bottom: 20px;
          color: #444;
          font-size: 14px;
        }

        .logo-box img {
          height: 70px;
          margin-bottom: 20px;
        }

        input {
          width: 100%;
          padding: 18px;
          margin-bottom: 15px;
          border-radius: 12px;
          border: 2px solid #f59e0b;
          font-size: 18px;
        }

        button {
          width: 100%;
          padding: 14px;
          border-radius: 12px;
          border: none;
          background: linear-gradient(to right, #dc2626, #f59e0b);
          color: white;
          font-weight: bold;
          font-size: 18px;
          cursor: pointer;
          transition: 0.25s ease;
        }

        button:hover {
          transform: scale(1.05);
        }

        /* ===== PREMIUM EVENT POPUP ===== */

        .popup-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.8);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 999;
          overflow: hidden;
        }

        /* Confetti background */
        .popup-overlay::before {
          content: "";
          position: absolute;
          width: 200%;
          height: 200%;
          background-image: radial-gradient(circle, #facc15 2px, transparent 2px);
          background-size: 40px 40px;
          animation: confettiMove 6s linear infinite;
          opacity: 0.2;
        }

        @keyframes confettiMove {
          from { transform: translateY(-50px); }
          to { transform: translateY(50px); }
        }

        .popup {
          position: relative;
          background: linear-gradient(135deg, #fff7ed, #fde68a);
          border-radius: 35px;
          width: 92%;
          max-width: 560px;
          border: 6px solid #facc15;
          box-shadow: 
            0 0 25px #facc15,
            0 0 60px rgba(250,204,21,0.6),
            0 40px 120px rgba(0,0,0,0.7);

          animation: popupEnterPremium 0.5s ease-out;
        }

        /* Bounce in */
        @keyframes popupEnterPremium {
          0% { 
            transform: scale(0.8) translateY(30px);
            opacity: 0;
          }
          100% { 
            transform: scale(1) translateY(0);
            opacity: 1;
          }
        }

        .popup-content {
          padding: 60px 45px;
          text-align: center;
        }

        .popup h2 {
          font-size: 24px;
          color: #b91c1c;
          margin-bottom: 25px;
          position: relative;
          overflow: hidden;
        }

        /* Shine effect on title */
        .popup h2::after {
          content: "";
          position: absolute;
          top: 0;
          left: -75%;
          width: 50%;
          height: 100%;
          background: linear-gradient(
            120deg,
            transparent,
            rgba(255,255,255,0.8),
            transparent
          );
          animation: shine 3s infinite;
        }

        @keyframes shine {
          0% { left: -75%; }
          100% { left: 125%; }
        }

        .info-box {
          background: white;
          border-radius: 20px;
          padding: 30px;
          margin-bottom: 30px;
          box-shadow: inset 0 0 15px rgba(0,0,0,0.1);
        }

        .label {
          font-size: 20px;
          font-weight: bold;
          margin-bottom: 15px;
        }

        .info-item {
          font-size: 19px;
          margin: 10px 0;
        }

        .close-btn {
          padding: 16px 35px;
          font-size: 18px;
          border-radius: 15px;
          border: none;
          cursor: pointer;
          background: linear-gradient(to right, #dc2626, #f59e0b);
          color: white;
          font-weight: bold;
          transition: 0.25s ease;
        }

        .close-btn:hover {
          transform: scale(1.08);
          box-shadow: 0 10px 30px rgba(0,0,0,0.4);
        }

        /* 📱 Mobile */
        @media (max-width: 480px) {
            .card {
                padding: 35px 25px;
                max-width: 95%;
            }

            h1 {
                font-size: 24px;
            }

            input {
                padding: 14px;
                font-size: 15px;
            }

            button {
                padding: 14px;
                font-size: 15px;
            }
        }

      `}</style>
        </div>
    );
}