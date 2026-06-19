import { Body, Controller, Get, Post, Put, Delete, Param, Query } from '@nestjs/common'
import { RoomService } from './room.service';
import * as roomService from './room.service';

@Controller('rooms')
export class RoomController {
    constructor(private readonly roomService: RoomService) {}

    @Get()
    getRooms() {
        return this.roomService.getRooms();
    }

    @Get('available')
    getAvailableRooms() {
        return this.roomService.getAvailableRooms();
    }

    @Get('status/:status')
    getRoomsByStatus(@Param('status') status: "AVAILABLE" | "OCCUPIED" | "MAINTENANCE") {
        return this.roomService.getRoomsByStatus(status);
    }

    @Get('type/:roomType')
    getRoomsByType(@Param('roomType') roomType: "SINGLE" | "DOUBLE" | "TRIPLE" | "CONFERENCE") {
        return this.roomService.getRoomsByType(roomType);
    }

    @Get('floor/:floorNumber')
    getRoomsByFloor(@Param('floorNumber') floorNumber: string) {
        return this.roomService.getRoomsByFloor(parseInt(floorNumber));
    }

    @Get('capacity/:capacity')
    getRoomsByCapacity(@Param('capacity') capacity: string) {
        return this.roomService.getRoomsByCapacity(parseInt(capacity));
    }

    @Get(':id')
    getRoomById(@Param('id') id: string): roomService.Room | string {
        return this.roomService.getRoomById(id);
    }

    @Post()
    createRoom(@Body() roomData: any) {
        return this.roomService.createRoom(roomData);
    }

    @Put(':id')
    updateRoom(@Param('id') id: string, @Body() roomData: any) {
        return this.roomService.updateRoom(id, roomData);
    }

    @Put(':id/status')
    updateRoomStatus(@Param('id') id: string, @Body() data: {status: "AVAILABLE" | "OCCUPIED" | "MAINTENANCE"}) {
        return this.roomService.updateRoomStatus(id, data.status);
    }

    @Delete(':id')
    deleteRoom(@Param('id') id: string) {
        return this.roomService.deleteRoom(id);
    }
}