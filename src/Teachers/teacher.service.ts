import { Injectable } from '@nestjs/common'

interface Teacher {
    id: number;
    name: string;
    subject: string;
    experience: number;
}

const teachers: Teacher[] = [
    {id: 1, name: "Ahmadjon", subject: "Dasturlash", experience: 5},
    {id: 2, name: "Fatima", subject: "Marketing", experience: 7},
    {id: 3, name: "Karim", subject: "Promt Engineering", experience: 10},
    {id: 4, name: "Zarina", subject: "Suniy Intellekt", experience: 6},
    {id: 5, name: "Bobur", subject: "AI", experience: 8},
]

let nextId = 6;

@Injectable()
export class TeacherService {
    getTeachers(): Teacher[] {
        return teachers;
    }

    getTeacherById(id: number): Teacher | string {
        const teacher = teachers.find(teacher => teacher.id === id);
				return teacher ? teacher : "Teacher not found";
    }

    createTeacher(teacherData: {name: string, subject: string, experience: number}): Teacher {
        const newTeacher: Teacher = {
            id: nextId++,
            ...teacherData
        };
        teachers.push(newTeacher);
        return newTeacher;
    }

    updateTeacher(id: number, teacherData: {name?: string, subject?: string, experience?: number}): Teacher | string {
        const teacher = teachers.find(t => t.id === id);
        if (teacher) {
            if (teacherData.name) teacher.name = teacherData.name;
            if (teacherData.subject) teacher.subject = teacherData.subject;
            if (teacherData.experience) teacher.experience = teacherData.experience;
        }
        return teacher ? teacher : "Teacher not found";
    }

    deleteTeacher(id: number): string {
        const index = teachers.findIndex(t => t.id === id);
        if (index > -1) {
            teachers.splice(index, 1);
            return "Teacher deleted successfully";
        }
        return "Teacher not found";
    }
}