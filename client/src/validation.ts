interface Error {
    student_name: string | null,
    class: string | null,
    phone: string | null
}

export default function validation(name: string, class1 = 0, phone = 0): Error {
    phone = Number(phone)
    class1 = Number(class1)
    const errors: Error = {
        student_name: null,
        class: null,
        phone: null
    }

    if (name === null || name === undefined || name === "") {
        errors.student_name = "name is required"
    }
    else if (name.length < 2) {
        errors.student_name = "name must be at least 2 characters long"
    }

    if (class1 === null || class1 === undefined || class1 === 0) {
        errors.class = "class is required"
    }
    else if (class1 < 1 || class1 > 12) {
        errors.class = "class must be between 1 and 12"
    }

    if (phone === null || phone === undefined || phone === 0) {
        errors.phone = "phone is required"
    }
    else if (!phone.toString().match(/^[0-9]{9,10}$/)) {
        errors.phone = "phone number must be 9 or 10 digits long"
    }

    return errors
}