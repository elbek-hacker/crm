import { Body, Controller, Get, Post, Put, Delete, Param, Query } from '@nestjs/common'
import { StudentService } from './student.service';
import * as studentService from './student.service';
@Controller('students')
export class StudentController {
    constructor(private readonly studentService: StudentService) {}

    @Get()
    getStudents(): studentService.Student[] {
        return this.studentService.getStudents();
    }

    @Get('status/:status')
    getStudentsByStatus(@Param('status') status: "ACTIVE" | "INACTIVE" | "GRADUATED"): studentService.Student[] {
        return this.studentService.getStudentsByStatus(status);
    }

    @Get('payment/:paymentStatus')
    getStudentsByPaymentStatus(@Param('paymentStatus') paymentStatus: "PAID" | "PARTIAL" | "UNPAID"): studentService.Student[] {
        return this.studentService.getStudentsByPaymentStatus(paymentStatus);
    }

    @Get('course/:courseId')
    getStudentsByCourse(@Param('courseId') courseId: string): studentService.Student[] {
        return this.studentService.getStudentsByCourse(courseId);
    }

    @Get('group/:groupId')
    getStudentsByGroup(@Param('groupId') groupId: string): studentService.Student[] {
        return this.studentService.getStudentsByGroup(groupId);
    }

    @Get(':id')
    getStudentById(@Param('id') id: string): studentService.Student | string {
        return this.studentService.getStudentById(id);
    }

    @Post()
    createStudent(@Body() studentData: any): studentService.Student {
        return this.studentService.createStudent(studentData);
    }

    @Put(':id')
    updateStudent(@Param('id') id: string, @Body() studentData: any): studentService.Student | string {
        return this.studentService.updateStudent(id, studentData);
    }

    @Put(':id/status')
    updateStatus(@Param('id') id: string, @Body() data: {status: "ACTIVE" | "INACTIVE" | "GRADUATED"}): studentService.Student | string {
        return this.studentService.updateStatus(id, data.status);
    }

    @Put(':id/payment')
    updatePaymentStatus(@Param('id') id: string, @Body() data: {paymentStatus: "PAID" | "PARTIAL" | "UNPAID"}): studentService.Student | string {
        return this.studentService.updatePaymentStatus(id, data.paymentStatus);
    }

    @Delete(':id')
    deleteStudent(@Param('id') id: string): string {
        return this.studentService.deleteStudent(id);
    }
}