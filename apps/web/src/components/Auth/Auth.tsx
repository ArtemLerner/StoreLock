import Login from "./Login.tsx";
import {useState} from "react";
import Register from "./Register.tsx";

export default function Auth() {
    const [isRegister, setIsRegister] = useState<boolean>()

    if (isRegister) return <Register isLogin={setIsRegister}/>

    return (
        <Login isRegister={setIsRegister}/>
    )
}