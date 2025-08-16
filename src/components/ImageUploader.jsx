import "./ImageUploader.css";
import { useAppContext } from "../Context/AppContext";
import { useState, useCallback } from "react";

export default function ImageUploader() {
  const { frontCover, setFrontCover, backCover, setBackCover } = useAppContext();
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState("");

  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e, type) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    setError("");

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (validateFile(file)) {
        if (type === "front") {
          setFrontCover(file);
        } else {
          setBackCover(file);
        }
      }
    }
  }, [setFrontCover, setBackCover]);

  const handleChange = (e, type) => {
    e.preventDefault();
    setError("");

    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (validateFile(file)) {
        if (type === "front") {
          setFrontCover(file);
        } else {
          setBackCover(file);
        }
      }
    }
  };

  const validateFile = (file) => {
    const validTypes = ["image/jpeg", "image/jpg", "image/png", "image/gif"];
    const maxSize = 10 * 1024 * 1024;

    if (!validTypes.includes(file.type)) {
      setError("Please upload a valid image file (JPG, PNG, or GIF)");
      return false;
    }

    if (file.size > maxSize) {
      setError("File size must be less than 10MB");
      return false;
    }

    return true;
  };

  const clearCover = (type) => {
    if (type === "front") {
      setFrontCover(null);
    } else {
      setBackCover(null);
    }
  };

  const getFileInfo = (file) => {
    if (!file) return null;
    const sizeInMB = (file.size / (1024 * 1024)).toFixed(2);
    return {
      name: file.name,
      size: `${sizeInMB} MB`,
      type: file.type
    };
  };

  return (
    <div className="iu-wrapper">
      <div className="iu-slot">
        <div className="iu-top">
          <span className="iu-label">Front Cover</span>
          {frontCover && (
            <button 
              className="iu-clear" 
              onClick={() => clearCover("front")}
            >
              Clear
            </button>
          )}
        </div>
        
        <div
          className={`iu-dropzone ${dragActive ? "iu-dropzone-error" : ""}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={(e) => handleDrop(e, "front")}
        >
          {frontCover ? (
            <div className="iu-preview">
              <img 
                src={URL.createObjectURL(frontCover)} 
                alt="Front cover preview" 
              />
              <div className="iu-meta">
                {getFileInfo(frontCover) && (
                  <>
                    <span>{getFileInfo(frontCover).name}</span>
                    <span>{getFileInfo(frontCover).size}</span>
                    <span>{getFileInfo(frontCover).type}</span>
                  </>
                )}
              </div>
            </div>
          ) : (
            <>
              <div className="iu-hint">
                Drag & drop your front cover image here, or click to browse
              </div>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleChange(e, "front")}
                style={{ display: "none" }}
                id="front-cover-input"
              />
              <label htmlFor="front-cover-input" style={{ cursor: "pointer" }}>
                <div style={{ 
                  padding: "1rem", 
                  border: "2px dashed #8B6F4F", 
                  borderRadius: "8px",
                  marginTop: "1rem"
                }}>
                  Click to Select Front Cover
                </div>
              </label>
            </>
          )}
        </div>
      </div>

      <div className="iu-slot">
        <div className="iu-top">
          <span className="iu-label">Back Cover</span>
          {backCover && (
            <button 
              className="iu-clear" 
              onClick={() => clearCover("back")}
            >
              Clear
            </button>
          )}
        </div>
        
        <div
          className={`iu-dropzone ${dragActive ? "iu-dropzone-error" : ""}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={(e) => handleDrop(e, "back")}
        >
          {backCover ? (
            <div className="iu-preview">
              <img 
                src={URL.createObjectURL(backCover)} 
                alt="Back cover preview" 
              />
              <div className="iu-meta">
                {getFileInfo(backCover) && (
                  <>
                    <span>{getFileInfo(backCover).name}</span>
                    <span>{getFileInfo(backCover).size}</span>
                    <span>{getFileInfo(backCover).type}</span>
                  </>
                )}
              </div>
            </div>
          ) : (
            <>
              <div className="iu-hint">
                Drag & drop your back cover image here, or click to browse
              </div>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleChange(e, "back")}
                style={{ display: "none" }}
                id="back-cover-input"
              />
              <label htmlFor="back-cover-input" style={{ cursor: "pointer" }}>
                <div style={{ 
                  padding: "1rem", 
                  border: "2px dashed #8B6F4F", 
                  borderRadius: "8px",
                  marginTop: "1rem"
                }}>
                  Click to Select Back Cover
                </div>
              </label>
            </>
          )}
        </div>
      </div>

      {error && <div className="iu-error">{error}</div>}
      
      {frontCover && backCover && (
        <div className="iu-ready">
          ✓ Both covers uploaded successfully!
        </div>
      )}
    </div>
  );
}
