import { useState, useEffect } from "react"
import StudentEdit from "./StudentEdit"
import Task from "./task"
import { useAuth } from "./AuthContext"
// import { STUDENTS } from "./data"
import { getStudentsByTeacher, addStudent, getStudentTasks, updateStudent } from "./api"

function Dashbord() {
    const [selectedStudent, setSelectedStudent] = useState(null)
    const [showEdit, setShowEdit] = useState(false)
    const [students, setStudents] = useState([])
    const [addnew, setAddnew] = useState(false)
    const [addtask, setAddtask] = useState(false)
    const [studentTasks, setStudentTasks] = useState([])
    const teacher = useAuth().teacher

    const loadStudents = async () => {
        const studentList = await getStudentsByTeacher(teacher.id)
        setStudents(studentList)
    }

    const loadStudentTasks = async () => {
        if (selectedStudent) {
            const studentTasks = await getStudentTasks(selectedStudent.id)
            setStudentTasks(studentTasks)
        }
    }

    useEffect(() => {
        loadStudents()
    }, [])

    useEffect(() => {
        loadStudentTasks()
    }, [selectedStudent])

    const handleStudentClick = (student) => {
        setSelectedStudent(student)
    }

    const editStudent = () => {
        setShowEdit(true)
    }

    const handleUpdateStudent = async (sname, sclass, sphone) => {
        setShowEdit(false)
        const student = await updateStudent(selectedStudent.id, { name: sname, class: sclass, phone: sphone })
        const newStudents = students.map((st) => {
            if (st.id === student.id) {
                return student
            }
            return st
        })
        setStudents(newStudents)
        setSelectedStudent(newStudent)
    }

    const addNewStudent = async (sname, sclass, sphone) => {
        const newStudent = await addStudent({ name: sname, class: sclass, phone: sphone, teacherId: teacher.id })

        setStudents([...students, newStudent])
        setSelectedStudent(null)
        setShowEdit(false)
        setAddnew(false)
    }

    const addStudentfunc = () => {
        setAddnew(true)
        setSelectedStudent(null)
        setShowEdit(true)
    }



    return (
        <>
            <div>
                <h1>Hello {teacher.name}</h1>
            </div>
            <div className='students_list'>
                {students.map((student) => (
                    <div key={student.id} className="student" onClick={() => handleStudentClick(student)} style={{ cursor: 'pointer' }}>
                        <span>name: {student.name}, </span>
                        <span>class: {student.class}, </span>
                        <span>phone: {student.phone}</span>
                    </div>
                ))}
            </div>
            <div className='add_student'>
                <button onClick={addStudentfunc}>add new student</button>
            </div>
            <div className='student_details'>
                <h2>student details</h2>
                {selectedStudent && !showEdit && (
                    <>
                        <div className='student_details_div'>
                            <p>name: {selectedStudent.name}</p>
                            <p>class: {selectedStudent.class}</p>
                            <p>phone: {selectedStudent.phone}</p>
                            <button onClick={editStudent}>edit</button>
                        </div>
                        <div className="tasks_list">
                            <h2>tasks</h2>
                            <div className="tasks_div">
                                {studentTasks && studentTasks.map((task) => (
                                    <Task key={task.taskId} studentId={selectedStudent.id} task={task} taskslist={studentTasks} setTskasList={setStudentTasks} />
                                ))}
                            </div>
                            {addtask && <Task studentId={selectedStudent.id} taskslist={studentTasks} setTskasList={setStudentTasks} />}
                            <button onClick={() => setAddtask(true)}>add task</button>
                        </div>
                    </>
                )}
                {showEdit && <StudentEdit student={addnew ? {} : selectedStudent} updateStudent={addnew ? addNewStudent : handleUpdateStudent} />}
            </div>
        </>
    )
}

export default Dashbord
