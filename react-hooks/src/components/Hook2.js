import React,{useState,useEffect} from "react";

function Hook2() {
    const [count, setCount] = useState(0);
    useEffect(() => console.log("clicked"),[count])
    return (
        <div>
            <p>You Clicked {count} times</p>
            <button onClick={() => setCount(count + 1)}>
                Click me
            </button>
</div>
    );
}
export default Hook2