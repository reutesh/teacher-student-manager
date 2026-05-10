import { useState } from "react"
import { useAuth } from "./AuthContext"
import { loginTeacher } from "./api"
// import { MOCK_TEACHERS } from "./data"
function Login() {
    const { login } = useAuth()

    const [name, setName] = useState("")
    const [idNumber, setIDNumber] = useState("")
    const [errorMsg, setErrorMsg] = useState("")


    const handleLogin = async () => {
        setErrorMsg("")
        if (name === "" || idNumber === "") {
            setErrorMsg("name and idNumber are required")
            return
        }
        const found = await loginTeacher(name, idNumber)
        console.log("found", found)
        if (found && found.id) {
            login(found)
        }
        else {
            setErrorMsg("invalid name or idNumber")
        }
    }

    return (
        <>
            <div>
                <h1>Welcome</h1>
                <input type="text" placeholder="name" value={name} onChange={(e) => setName(e.target.value)} />
                <input type="text" placeholder="idNumber" value={idNumber} onChange={(e) => setIDNumber(e.target.value)} />
                <button onClick={handleLogin}>login</button>
                <div id="error_msg">{errorMsg}</div>
            </div>
        </>
    )
}

export default Login
