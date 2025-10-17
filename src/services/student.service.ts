const { Student } = require('../models/student.model');

type CreateStudentRequest = {
    name: string;
    age: number;
    email: string;
};

type UpdateStudentRequest = {
    name?: string;
    age?: number;
    email?: string;
};

class StudentService {
    public students: typeof Student[];

    constructor() {
        this.students = [];
    }

    async createStudent(data: CreateStudentRequest): Promise<typeof Student> {
        const id = Math.random().toString(36).substring(2, 9);
        const newStudent = new Student(id, data.name, data.age, data.email);
        this.students.push(newStudent);
        return newStudent;
    }

    async getAllStudents(): Promise<typeof Student[]> {
        return new Promise((resolve) => {
            setTimeout(() => resolve(this.students), 200);
        });
    }

    async getStudentById(id: string): Promise<typeof Student> {
        const student = this.students.find(p => p.id === id);
        if (!student) throw new Error("Student not found");
        return student;
    }

    async updateStudent(id: string, data: UpdateStudentRequest): Promise<typeof Student> {
        const student = this.students.find(p => p.id === id);
        if (!student) throw new Error("Student not found");

        Object.assign(student, data);
        return student;
    }

    async deleteStudent(id: string): Promise<void> {
        const index = this.students.findIndex(p => p.id === id);
        if (index === -1) throw new Error("Student not found");

        this.students.splice(index, 1);
    }
}

module.exports =  StudentService 


