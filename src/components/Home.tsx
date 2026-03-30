import React, { useEffect } from "react";

function Home() {
  useEffect(() => {
    console.log("Mounted");
    const timer = setInterval(() => {
      console.log("Home Running...");
    }, 1000);
    return () => {
      console.log("Unmounted");
      clearInterval(timer);

    };
  }, []);

  return <h2>Home Page</h2>;
}
export default Home;