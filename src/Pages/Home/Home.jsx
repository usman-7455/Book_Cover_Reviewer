// src/pages/Home/Home.jsx
import "./Home.css";
import { useAppContext } from "../../context/AppContext";
import { useNavigate } from "react-router-dom";
import ImageUploader from "../../components/ImageUploader";

export default function Home() {
  const { frontCover, backCover, metadata, setMetadata } = useAppContext();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setMetadata({ ...metadata, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!frontCover || !backCover) {
      alert("Please upload BOTH front and back cover images.");
      return;
    }
    if ( !metadata.genre || !metadata.audience) {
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
    </div>
  );
}
