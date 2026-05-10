import { useState, useEffect } from "react"
import validation from "./validation"

function StudentEdit({ student, updateStudent }) {
    const [name, setName] = useState("")
    const [student_class, setClass] = useState("")
    const [phone, setPhone] = useState("")
    const [errorMsg, setErrorMsg] = useState("")

    useEffect(() => {
        if (!student) return
        setName(student.name || "")
        setClass(student.class || "")
        setPhone(student.phone || "")
    }, [student])

    const handleUpdate = () => {
        const error = validation(name, student_class, phone)
        let errMsg = ""
        if (error.student_name) errMsg += error.student_name + "\n"
        if (error.class) errMsg += error.class + "\n"
        if (error.phone) errMsg += error.phone + "\n"
        setErrorMsg(errMsg)
        if (!errMsg) {
            updateStudent(name, student_class, phone)
        }
    }

    return (
        <>
            <div>
                name : <input type="text" placeholder="name" value={name} onChange={(e) => setName(e.target.value)} /><br />
                class : <input type="number" placeholder="class" value={student_class} onChange={(e) => setClass(e.target.value)} /><br />
                phone : <input type="number" placeholder="phone" value={phone} onChange={(e) => setPhone(e.target.value)} /><br />
                <button id="submit_btn" onClick={handleUpdate}>{student.name ? "Update" : "Add"}</button>
                <div id="error_msg">{errorMsg}</div>
            </div>
        </>
    )
}

export default StudentEdit
