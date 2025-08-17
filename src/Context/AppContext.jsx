import { createContext, useState, useContext } from "react";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Existing states
  const [frontCover, setFrontCover] = useState(null);
  const [backCover, setBackCover] = useState(null);
  const [metadata, setMetadata] = useState({
    genre: "",
    audience: "",
  });
  const [reviewResult, setReviewResult] = useState(null);
  
  

  return (
    <AppContext.Provider 
      value={{
        
        frontCover, setFrontCover,
        backCover, setBackCover,
        metadata, setMetadata,
        reviewResult, setReviewResult,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);