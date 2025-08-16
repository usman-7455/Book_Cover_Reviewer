import "./Guidance.css";
import { useNavigate } from "react-router-dom";

export default function Guidance() {
  const navigate = useNavigate();

  const handleBackToHome = () => {
    navigate("/");
  };

  return (
    <div className="guidance-container">
      <div className="guidance-header">
        <h1>📚 Book Cover Reviewer Guide</h1>
        <p>Learn how to use our AI-powered book cover analysis tool</p>
      </div>

      <div className="guidance-content">
        <div className="guidance-section">
          <h2>🎯 What is Book Cover Reviewer?</h2>
          <p>
            Book Cover Reviewer is an intelligent AI-powered tool that analyzes your book cover designs 
            and provides professional feedback on various design aspects. Whether you're an author, 
            designer, or publisher, this tool helps you create covers that resonate with your target audience.
          </p>
        </div>

        <div className="guidance-section">
          <h2>🚀 How to Use the App</h2>
          <div className="step-list">
            <div className="step-item">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>Upload Your Book Covers</h3>
                <p>
                  Upload both the front and back cover images of your book. 
                  Supported formats include JPG, PNG, and GIF. Make sure the images are clear and high-quality.
                </p>
              </div>
            </div>

            <div className="step-item">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>Fill in Book Details</h3>
                <p>
                  Provide the genre and target audience for your book. This information helps our AI 
                  provide more accurate and relevant analysis based on industry standards.
                </p>
              </div>
            </div>

            <div className="step-item">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>Get AI Analysis</h3>
                <p>
                  Click "Review My Book" to start the analysis. Our AI will examine your covers 
                  and provide detailed feedback on multiple criteria.
                </p>
              </div>
            </div>

            <div className="step-item">
              <div className="step-number">4</div>
              <div className="step-content">
                <h3>Review Results</h3>
                <p>
                  Explore the comprehensive analysis through interactive charts and detailed breakdowns. 
                  Use the toggle buttons to focus on specific aspects of the review.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="guidance-section">
          <h2>📊 Understanding the Analysis</h2>
          <div className="criteria-grid">
            <div className="criteria-card">
              <h3>🎨 Color Harmony</h3>
              <p>
                Evaluates how well the colors work together, considering contrast, 
                readability, and emotional impact.
              </p>
            </div>

            <div className="criteria-card">
              <h3>📝 Typography Readability</h3>
              <p>
                Assesses font choices, sizing, spacing, and overall text clarity 
                for optimal readability.
              </p>
            </div>

            <div className="criteria-card">
              <h3>👥 Target Audience Fit</h3>
              <p>
                Analyzes whether the design appeals to and resonates with your 
                intended readership.
              </p>
            </div>

            <div className="criteria-card">
              <h3>📚 Genre Appropriateness</h3>
              <p>
                Evaluates how well the design aligns with genre conventions and 
                reader expectations.
              </p>
            </div>

            <div className="criteria-card">
              <h3>💼 Marketing Appeal</h3>
              <p>
                Assesses the overall commercial potential and ability to attract 
                attention in bookstores and online.
              </p>
            </div>
          </div>
        </div>

        <div className="guidance-section">
          <h2>💡 Tips for Better Results</h2>
          <ul className="tips-list">
            <li>Use high-resolution images (minimum 300 DPI for print)</li>
            <li>Ensure good contrast between text and background</li>
            <li>Keep the design simple and focused on the main message</li>
            <li>Consider how the cover looks in both large and small sizes</li>
            <li>Test your design with potential readers before finalizing</li>
            <li>Follow genre conventions while adding your unique touch</li>
          </ul>
        </div>

        <div className="guidance-section">
          <h2>🔧 Technical Requirements</h2>
          <div className="requirements-grid">
            <div className="requirement-item">
              <strong>Image Formats:</strong> JPG, PNG, GIF
            </div>
            <div className="requirement-item">
              <strong>File Size:</strong> Maximum 10MB per image
            </div>
            <div className="requirement-item">
              <strong>Resolution:</strong> Minimum 800x600 pixels
            </div>
            <div className="requirement-item">
              <strong>Browser:</strong> Modern browsers with JavaScript enabled
            </div>
          </div>
        </div>
      </div>

      <div className="guidance-footer">
        <button onClick={handleBackToHome} className="back-button">
          ← Back to Home
        </button>
      </div>
    </div>
  );
} 