const StudentService = require('../services/student.service');

class StudentController {
    studentService: any;

    constructor(studentService: any) {
        this.studentService = studentService;

        this.createStudent = this.createStudent.bind(this);
        this.getAllStudents = this.getAllStudents.bind(this);
        this.getStudentById = this.getStudentById.bind(this);
        this.updateStudent = this.updateStudent.bind(this);
        this.deleteStudent = this.deleteStudent.bind(this);
    }

    async createStudent(req: any, res: any) {
        try {
            const student = await this.studentService.createStudent(req.body);
            res.status(201).json(student);
        } catch (error: any) {
            res.status(400).json({ err: error.message });
        }
    }

    async getAllStudents(req: any, res: any) {
        try {
            const students = await this.studentService.getAllStudents();
            res.json(students);
        } catch (error: any) {
            res.status(500).json({ err: error.message });
        }
    }

    async getStudentById(req: any, res: any) {
        try {
            const student = await this.studentService.getStudentById(req.params.id);
            res.json(student);
        } catch (error: any) {
            res.status(404).json({ err: error.message });
        }
    }

    async updateStudent(req: any, res: any) {
        try {
            const student = await this.studentService.updateStudent(req.params.id, req.body);
            res.json(student);
        } catch (error: any) {
            res.status(404).json({ err: error.message });
        }
    }

    async deleteStudent(req: any, res: any) {
        try {
            await this.studentService.deleteStudent(req.params.id);
            res.json({ message: "Student deleted successfully" });
        } catch (error: any) {
            res.status(404).json({ err: error.message });
        }
    }
}

module.exports = StudentController;
