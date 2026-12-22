import { useEffect } from 'react';
import axios from 'axios';

function App() {

    useEffect(() => {
  const verifyUser = async () => {
    try {
      const response = await axios.get(
        "http://localhost:8080/api/auth/verify",
        {
          withCredentials: true,
        }
      );

      if (response.data.success) {
        window.location.href = "http://localhost:3001";
      }
    } catch (err) {
      console.log("User not logged-in or sign-in");
    }
  };

  verifyUser();
}, []);

    return null;
    
}

export default App;