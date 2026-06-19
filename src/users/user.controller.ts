import { CreateUserDto } from './dto/create-user.dto'
import { UpdateUserDto } from './dto/update-user.dto'
import { UserService } from './user.service';
import { Body, Controller, Get, Post, Put, Delete, Param, Query } from '@nestjs/common'

@Controller('users')
export class UserController {
    constructor(private readonly userService: UserService) {}

    @Get()
    getUsers(): {id: number, name: string, age: number}[] {
        return this.userService.getUsers();
    }

    @Get(':id')
    getUserById(@Param('id') id: string): {id: number, name: string, age: number} | string {
        return this.userService.getUserById(parseInt(id));
    }

    @Post('create')
    createUser(@Body() createUserDto: CreateUserDto) {
        return this.userService.createUser(createUserDto);
    }

    @Put(':id')
    updateUser(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto){
        return this.userService.updateUser(parseInt(id), updateUserDto);
    }

    @Delete(':id')
    deleteUser(@Param('id') id: string) {
        return this.userService.deleteUser(parseInt(id));
    }
}
