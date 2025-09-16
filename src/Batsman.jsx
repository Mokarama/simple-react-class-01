import { useState } from "react";


const Batsman = () => {
    const [runs, setRuns]=useState(0);

    const handleSingle = ()=>{
        const updatedRuns = runs + 1;
        setRuns(updatedRuns);
    }
    return (
        <div>
            <h3>Player: Bangla Batsman</h3>
            <h1>Score:{runs}</h1>
            <button onClick={handleSingle}>Card add</button>
        </div>
    );
};

export default Batsman;