import { Body, Controller, Get, Post, Put, Delete, Param } from '@nestjs/common'
import { TeacherService } from './teacher.service';

@Controller('teachers')
export class TeacherController {
    constructor(private readonly teacherService: TeacherService) {}

    @Get()
    getTeachers() : any {
        return this.teacherService.getTeachers();
    }

    @Get(':id')
    getTeacherById(@Param('id') id: string): any {
        return this.teacherService.getTeacherById(parseInt(id));
    }

    @Post('create')
    createTeacher(@Body() teacherData: {name: string, subject: string, experience: number}): any {
        return this.teacherService.createTeacher(teacherData);
    }

    @Put(':id')
    updateTeacher(@Param('id') id: string, @Body() teacherData: {name?: string, subject?: string, experience?: number}): any {
        return this.teacherService.updateTeacher(parseInt(id), teacherData);
    }

    @Delete(':id')
    deleteTeacher(@Param('id') id: string): any {
        return this.teacherService.deleteTeacher(parseInt(id));
    }
}