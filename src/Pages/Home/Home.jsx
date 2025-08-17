import "./Home.css";
import { useAppContext } from "../../Context/AppContext";
import { useNavigate } from "react-router-dom";
import ImageUploader from "../../components/ImageUploader";
import { useState } from "react";

export default function Home() {
  const { frontCover, backCover, metadata, setMetadata } = useAppContext();
  const navigate = useNavigate();
  const [showTooltip, setShowTooltip] = useState(false);

  const handleChange = (e) => {
    setMetadata({ ...metadata, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!frontCover || !backCover) {
      alert("Please upload BOTH front and back cover images.");
      return;
    }
    if (!metadata.genre || !metadata.audience) {
      alert("Please fill all text fields.");
      return;
    }
    navigate("/results");
  };

  return (
    <div className="home-container">
      <h1>📚 Book Cover Reviewer</h1>

      {/* Image uploader (front + back) */}
      <ImageUploader />
      <input type="text" name="genre" placeholder="Genre" onChange={handleChange} />
      <input type="text" name="audience" placeholder="Target Audience" onChange={handleChange} />
      <button onClick={handleSubmit}>Review My Book</button>

      {/* Floating Guidance Button */}
      <div 
        className="floating-guidance-btn-container"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
      >
        <button
          className="floating-guidance-btn"
          onClick={() => navigate("/guidance")}
          aria-label="Book cover design guidance"
        >
          <span className="guidance-icon">?</span>
        </button>
        
        {showTooltip && (
          <div className="guidance-tooltip">
            <div className="tooltip-content">
              <div className="tooltip-header">
                <span className="tooltip-icon">📘</span>
                <h3 className="tooltip-title">Book Reviewer User Manual</h3>
              </div>
              <p className="tooltip-body">
                Click on the icon to get tips on how to use the Book Reviewer Effectively.
              </p>
            </div>
            <div className="tooltip-arrow"></div>
          </div>
        )}
      </div>
    </div>
  );
}