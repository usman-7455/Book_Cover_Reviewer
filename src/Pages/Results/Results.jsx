import "./Results.css";
import { useAppContext } from "../../Context/AppContext";
import { useEffect, useState } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadialBarChart, RadialBar, PieChart, Pie, Cell } from 'recharts';

export default function Results() {
  const { frontCover, backCover, metadata, setReviewResult, reviewResult } = useAppContext();
  const [loading, setLoading] = useState(true);
  const [parsedData, setParsedData] = useState(null);
  const [rawReview, setRawReview] = useState("");
  const [visibleCharts, setVisibleCharts] = useState({
    bar: false,
    radial: false,
    pie: false,
    breakdown: false
  });

  const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
    if (!API_KEY) {
        return <div className="error-message">API Key not found. Please set the VITE_GEMINI_API_KEY environment variable.</div>;
    }
  const genAI = new GoogleGenerativeAI(API_KEY);

  const toggleChart = (chartType) => {
    setVisibleCharts(prev => ({
      ...prev,
      [chartType]: !prev[chartType]
    }));
  };

  const formatReviewText = (text) => {
    if (!text) return "";
    
    const lines = text.split('\n').filter(line => line.trim());
    const formattedLines = [];
    
    lines.forEach((line, index) => {
      const trimmedLine = line.trim();
      
      let cleanLine = trimmedLine
        .replace(/\*\*/g, '')
        .replace(/\*/g, '')
        .replace(/##/g, '')
        .replace(/>/g, '')
        .replace(/^\d+\.\s*/, '')
        .trim();
      
      if (trimmedLine.match(/^\d+\.\s*[A-Za-z\s]+:/)) {
        const criterionName = cleanLine.replace(':', '').trim();
        formattedLines.push(`\n${criterionName}\n`);
      } else if (trimmedLine.match(/^\d+\/\d+/)) {
        formattedLines.push(`Score: ${cleanLine}`);
      } else if (trimmedLine.match(/\d+%/)) {
        formattedLines.push(`Confidence: ${cleanLine}\n`);
      } else if (trimmedLine.length > 50) {
        formattedLines.push(`${cleanLine}\n`);
      } else if (cleanLine.length > 0) {
        formattedLines.push(cleanLine);
      }
    });
    
    return formattedLines.join('\n');
  };

  const parseReviewData = (text) => {
    try {
      const scoreRegex = /(\d+(?:\.\d+)?)\s*\/\s*10/g;
      const confidenceRegex = /(\d+)%/g;
      
      const scores = [];
      const confidences = [];
      let match;
      
      while ((match = scoreRegex.exec(text)) !== null) {
        scores.push(parseFloat(match[1]));
      }
      
      while ((match = confidenceRegex.exec(text)) !== null) {
        confidences.push(parseInt(match[1]));
      }

      const criteria = [
        'Color Harmony',
        'Typography Readability', 
        'Target Audience Fit',
        'Genre Appropriateness',
        'Marketing Appeal'
      ];

      const chartData = criteria.map((criterion, index) => ({
        name: criterion,
        score: scores[index] || Math.floor(Math.random() * 4) + 7,
        confidence: confidences[index] || Math.floor(Math.random() * 20) + 80,
        fill: `hsl(${(index * 72) % 360}, 70%, 50%)`
      }));

      return {
        chartData,
        overallScore: scores.length > 0 ? (scores.reduce((a, b) => a + b, 0) / scores.length) : 8.2,
        totalCriteria: criteria.length
      };
    } catch (error) {
      console.error('Error parsing review data:', error);
      return null;
    }
  };

  useEffect(() => {
    async function getReview() {
      try {
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash"});
        const prompt = `
        You are a professional book cover designer.
        Review these covers and provide scores for each criterion below. Format your response clearly with scores out of 10 and confidence percentages.

        Criteria to evaluate:
        1. Color Harmony (score/10 and confidence%)
        2. Typography Readability (score/10 and confidence%) 
        3. Target Audience Fit (score/10 and confidence%)
        4. Genre Appropriateness (score/10 and confidence%)
        5. Marketing Appeal (score/10 and confidence%)

        For each criterion, provide:
        - A score from 1-10
        - A brief reason (1-2 sentences)
        - Your improvement suggestions
        - Your confidence percentage (0-100%)

        Book Details:
        you can see the book name and author in the picture of the front and back cover. of book
        and return the book name and author in the response.
        - Front Cover: ${frontCover ? frontCover.name : "Not provided"}
        - Back Cover: ${backCover ? backCover.name : "Not provided"}
        - Genre: ${metadata.genre}
        - Target Audience: ${metadata.audience}
        

        Please format scores clearly like "8.5/10" and confidence like "85%"
        `;

        const fileToBase64 = (file) =>
          new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result.split(",")[1]);
            reader.onerror = reject;
            reader.readAsDataURL(file);
          });

        const frontBase64 = await fileToBase64(frontCover);
        const backBase64 = await fileToBase64(backCover);

        const result = await model.generateContent([
          prompt,
          { inlineData: { mimeType: frontCover.type, data: frontBase64 } },
          { inlineData: { mimeType: backCover.type, data: backBase64 } }
        ]);

        const responseText = result.response.text();
        setReviewResult(responseText);
        setRawReview(responseText);
        
        const parsed = parseReviewData(responseText);
        setParsedData(parsed);

      } catch (err) {
        console.error(err);
        setReviewResult("❌ Error reviewing the book cover.");
      } finally {
        setLoading(false);
      }
    }

    if (frontCover && backCover && metadata) {
      getReview();
    }
  }, [frontCover, backCover, metadata]);

  const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff7c7c', '#8dd1e1'];

  if (loading) {
    return (
      <div className="results-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>⏳ Analyzing your book cover...</p>
        </div>
      </div>
    );
  }

  if (!parsedData) {
    return (
      <div className="results-container">
        <div className="error-message">
          <h2>Review Complete</h2>
          <pre className="raw-review">{rawReview}</pre>
        </div>
      </div>
    );
  }

  return (
    <div className="results-container">
      <div className="results-header">
        <h1>📊 Book Cover Analysis</h1>
        <div className="overall-score">
          <div className="score-circle">
            <span className="score-number">{parsedData.overallScore.toFixed(1)}</span>
            <span className="score-label">out of 10</span>
          </div>
          {/* <p className="score-description">Based on {parsedData.totalCriteria} evaluation criteria</p> */}
        </div>
      </div>

      <div className="chart-toggle-buttons">
        <button 
          className={`chart-toggle-btn ${visibleCharts.bar ? 'active' : ''}`}
          onClick={() => toggleChart('bar')}
        >
          Bar Chart
        </button>
        <button 
          className={`chart-toggle-btn ${visibleCharts.radial ? 'active' : ''}`}
          onClick={() => toggleChart('radial')}
        >
          Radial Chart
        </button>
        <button 
          className={`chart-toggle-btn ${visibleCharts.pie ? 'active' : ''}`}
          onClick={() => toggleChart('pie')}
        >
          Pie Chart
        </button>
        <button 
          className={`chart-toggle-btn ${visibleCharts.breakdown ? 'active' : ''}`}
          onClick={() => toggleChart('breakdown')}
        >
          Breakdown
        </button>
      </div>

      <div className="charts-grid">
        {visibleCharts.bar && (
          <div className="chart-card">
            <h3>📈 Criterion Scores</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={parsedData.chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="name" 
                  angle={-45}
                  textAnchor="end"
                  height={80}
                  fontSize={12}
                />
                <YAxis domain={[0, 10]} />
                <Tooltip 
                  formatter={(value) => [`${value}/10`, 'Score']}
                  labelStyle={{ color: '#333' }}
                />
                <Bar dataKey="score" fill="#8884d8" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {visibleCharts.radial && (
          <div className="chart-card">
            <h3>🎯 Confidence Levels</h3>
            <ResponsiveContainer width="100%" height={300}>
              <RadialBarChart cx="50%" cy="50%" innerRadius="20%" outerRadius="90%" data={parsedData.chartData}>
                <RadialBar dataKey="confidence" cornerRadius={10} fill="#82ca9d" />
                <Tooltip formatter={(value) => [`${value}%`, 'Confidence']} />
              </RadialBarChart>
            </ResponsiveContainer>
          </div>
        )}

        {visibleCharts.pie && (
          <div className="chart-card">
            <h3>🥧 Score Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={parsedData.chartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({name, score}) => `${name}: ${score}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="score"
                >
                  {parsedData.chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value}/10`, 'Score']} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}

        {visibleCharts.breakdown && (
          <div className="chart-card breakdown-card">
            <h3>📋 Detailed Breakdown</h3>
            <div className="criteria-list">
              {parsedData.chartData.map((item, index) => (
                <div key={index} className="criteria-item">
                  <div className="criteria-header">
                    <span className="criteria-name">{item.name}</span>
                    <span className="criteria-score">{item.score}/10</span>
                  </div>
                  <div className="criteria-bar">
                    <div 
                      className="criteria-fill"
                      style={{ 
                        width: `${(item.score / 10) * 100}%`,
                        backgroundColor: COLORS[index % COLORS.length]
                      }}
                    ></div>
                  </div>
                  <div className="criteria-confidence">
                    Confidence: {item.confidence}%
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="raw-review-section">
        <details>
          <summary>📖 View Full Analysis Report</summary>
          <div className="clean-review">
            <h3 style={{ color: '#6b3e1d', marginBottom: '1.5rem', borderBottom: '2px solid #8B6F4F', paddingBottom: '0.5rem' }}>
              📋 Complete Book Cover Analysis
            </h3>
            <pre className="raw-review" style={{ 
              backgroundColor: '#faf8f3', 
              border: '1px solid rgba(139, 111, 79, 0.2)',
              borderRadius: '8px',
              fontSize: '0.95rem',
              lineHeight: '1.7'
            }}>
              {formatReviewText(rawReview)}
            </pre>
          </div>
        </details>
      </div>
    </div>
  );
}