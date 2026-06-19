import { Injectable } from '@nestjs/common'
import { error } from 'console'
import { NotFoundException } from '@nestjs/common'
import { CreateUserDto } from './dto/create-user.dto'
import { UpdateUserDto } from './dto/update-user.dto'
export interface User {
	id: number, 
	name: string,
	age: number
}

const users: User[] = [
	{id: 1, name: "Elbek", age: 20},
	{id: 2, name: "John", age: 25},
	{id: 3, name: "Jane", age: 30},
	{id: 4, name: "Alice", age: 35},
	{id: 5, name: "Bob", age: 40},
	{id: 6, name: "Charlie", age: 45},
]
let nestId = 7;

@Injectable()
export class UserService {
	getUsers(): User[] {
		return users;
	}
	
	getUserById(id: number): User | string {
		let user =  users.find(user => user.id === id);
	return user ? user : "User not found";
	}

	createUser(userData: CreateUserDto): string{
		const newUser: User = {
			id: nestId++,
			name: userData.name,
			age: userData.age
		}
		users.push(newUser);
		return newUser.name + " created successfully";
	}

	updateUser(id: number, updateUserDto: UpdateUserDto): User {
		const user = users.find(u => u.id === id);
		if ( !user ) {
				throw new NotFoundException(`User with id ${id} not found`);
		}
		Object.assign(user, updateUserDto);
		return user;
	}

	deleteUser(id: number): string {
		const index = users.findIndex(u => u.id === id);
		if(index > -1){
			users.splice(index, 1);
			return `User with id ${id} deleted successfully`;
		}
		return `User with id ${id} not found`;
	}
}