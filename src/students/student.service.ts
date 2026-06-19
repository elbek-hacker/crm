import { Injectable } from '@nestjs/common'

export interface Student {
    id: string;
    firstName: string;
    lastName: string;
    phoneNumber: string;
    email: string;
    dateOfBirth: Date;
    enrollmentDate: Date;
    status: "ACTIVE" | "INACTIVE" | "GRADUATED";
    courseId: string;
    groupId: string;
    monthlyFee: number;
    paymentStatus: "PAID" | "PARTIAL" | "UNPAID";
    leadSource: string;
    createdAt: Date;
    updatedAt: Date;
}

const students: Student[] = [
    {
        id: "STU001",
        firstName: "Ali",
        lastName: "Karimi",
        phoneNumber: "+998901234567",
        email: "ali@example.com",
        dateOfBirth: new Date("2005-05-15"),
        enrollmentDate: new Date("2023-01-15"),
        status: "ACTIVE",
        courseId: "COURSE001",
        groupId: "GROUP10A",
        monthlyFee: 500000,
        paymentStatus: "PAID",
        leadSource: "Website",
        createdAt: new Date("2023-01-15"),
        updatedAt: new Date("2024-06-16"),
    },
    {
        id: "STU002",
        firstName: "Sarà",
        lastName: "Rahimova",
        phoneNumber: "+998902345678",
        email: "sara@example.com",
        dateOfBirth: new Date("2005-08-20"),
        enrollmentDate: new Date("2023-01-16"),
        status: "ACTIVE",
        courseId: "COURSE002",
        groupId: "GROUP10B",
        monthlyFee: 500000,
        paymentStatus: "PARTIAL",
        leadSource: "Social Media",
        createdAt: new Date("2023-01-16"),
        updatedAt: new Date("2024-06-16"),
    },
    {
        id: "STU003",
        firstName: "Husan",
        lastName: "Abdullayev",
        phoneNumber: "+998903456789",
        email: "husan@example.com",
        dateOfBirth: new Date("2004-03-10"),
        enrollmentDate: new Date("2023-02-10"),
        status: "ACTIVE",
        courseId: "COURSE001",
        groupId: "GROUP11A",
        monthlyFee: 500000,
        paymentStatus: "UNPAID",
        leadSource: "Referral",
        createdAt: new Date("2023-02-10"),
        updatedAt: new Date("2024-06-16"),
    },
];

let nextId = 4;

@Injectable()
export class StudentService {
    getStudents(): Student[] {
        return students;
    }

    getStudentById(id: string): Student | string {
        return students.find(student => student.id === id) || "Student not found";
    }

    getStudentsByStatus(status: "ACTIVE" | "INACTIVE" | "GRADUATED"): Student[] {
        return students.filter(student => student.status === status) || ["No students found with status " + status];
    }

    getStudentsByPaymentStatus(paymentStatus: "PAID" | "PARTIAL" | "UNPAID"): Student[] {
        return students.filter(student => student.paymentStatus === paymentStatus) || ["No students found with payment status " + paymentStatus];
    }

    getStudentsByCourse(courseId: string): Student[] {
        return students.filter(student => student.courseId === courseId) || ["No students found for course " + courseId];
    }

    getStudentsByGroup(groupId: string): Student[] {
        return students.filter(student => student.groupId === groupId) || ["No students found for group " + groupId];
    }

    createStudent(studentData: Omit<Student, 'id' | 'createdAt' | 'updatedAt'>): Student {
        const newStudent: Student = {
            id: `STU${String(nextId).padStart(3, '0')}`,
            ...studentData,
            createdAt: new Date(),
            updatedAt: new Date(),
        };
        students.push(newStudent);
        nextId++;
        return newStudent;
    }

    updateStudent(id: string, studentData: Partial<Omit<Student, 'id' | 'createdAt'>>): Student | string {
        const student = students.find(s => s.id === id);
        return student ? Object.assign(student, studentData, { updatedAt: new Date() }) : "cant find student with id " + id;
    }

    deleteStudent(id: string): string {
        const index = students.findIndex(s => s.id === id);
        if (index > -1) {
            students.splice(index, 1);
            return "Student deleted successfully";
        }
        return "Student not found";
    }

    updatePaymentStatus(id: string, paymentStatus: "PAID" | "PARTIAL" | "UNPAID"): Student | string{
        const student = students.find(s => s.id === id);
        return student ? Object.assign(student, { paymentStatus, updatedAt: new Date() }) : "cant find student with id " + id;
    }

    updateStatus(id: string, status: "ACTIVE" | "INACTIVE" | "GRADUATED"): Student | string{
        const student = students.find(s => s.id === id);
        return student ? Object.assign(student, { status, updatedAt: new Date() }) : "cant find student with id " + id;
    }
}