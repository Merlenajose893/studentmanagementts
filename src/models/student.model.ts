class Student {
    public id: string;
    public name: string;
    public age: number;
    public email: string;

    constructor(id: string, name: string, age: number, email: string) {
        this.id = id;
        this.name = name;
        this.age = age;
        this.email = email;
    }
}

interface CreateStudentRequest {
    name: string;
    age: number;
    email: string;
}

interface UpdateStudent {
    name?: string;
    age?: number;
    email?: string;
}

interface StudentResponse {
    id: string;
    name: string;
    age: number;
    email: string;
}

module.exports = { Student };
