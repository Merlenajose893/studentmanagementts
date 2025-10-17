const express=require('express');
const StudentService=require('../services/student.service');
const StudentController=require('../controllers/student.controller');
const router=express.Router();
const studentService=new StudentService();
const studentController=new StudentController(studentService);

router.post("/",studentController.createStudent);
router.get('/',studentController.getAllStudents);
router.get("/:id",studentController.getStudentById);
router.put("/:id",studentController.updateStudent);
router.delete("/:id",studentController.deleteStudent)
module.exports=router;