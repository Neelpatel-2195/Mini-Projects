import { useEffect, useState } from "react";

function ClockTime() {

    const [time, setTime] = useState(new Date());

    useEffect( () => {
        const intervelid = setInterval(() => {
            setTime(new Date());
        }, 1000);
        return () => {
            clearInterval(intervelid)
        }
    } , [])

    return(
        <>
        <h3>This is the current tiime: {time.toLocaleDateString()} - {time.toLocaleTimeString()}</h3>
        </>
    )
}

export default ClockTime;