import { Injectable } from '@nestjs/common'

export interface Room {
    id: string;
    roomNumber: string;
    floorNumber: number;
    capacity: number;
    roomType: "SINGLE" | "DOUBLE" | "TRIPLE" | "CONFERENCE";
    status: "AVAILABLE" | "OCCUPIED" | "MAINTENANCE";
    pricePerNight: number;
    amenities: string[];
    description: string;
    createdAt: Date;
    updatedAt: Date;
}

const rooms: Room[] = [
    {
        id: "ROOM001",
        roomNumber: "101",
        floorNumber: 1,
        capacity: 1,
        roomType: "SINGLE",
        status: "AVAILABLE",
        pricePerNight: 150000,
        amenities: ["WiFi", "TV", "Air Conditioner"],
        description: "Comfortable single room with modern amenities",
        createdAt: new Date("2024-01-10"),
        updatedAt: new Date("2024-06-16"),
    },
    {
        id: "ROOM002",
        roomNumber: "102",
        floorNumber: 1,
        capacity: 2,
        roomType: "DOUBLE",
        status: "OCCUPIED",
        pricePerNight: 250000,
        amenities: ["WiFi", "TV", "Air Conditioner", "Mini Bar"],
        description: "Spacious double room with premium facilities",
        createdAt: new Date("2024-01-10"),
        updatedAt: new Date("2024-06-16"),
    },
    {
        id: "ROOM003",
        roomNumber: "201",
        floorNumber: 2,
        capacity: 3,
        roomType: "TRIPLE",
        status: "AVAILABLE",
        pricePerNight: 350000,
        amenities: ["WiFi", "TV", "Air Conditioner", "Mini Bar", "Balcony"],
        description: "Large triple room perfect for families",
        createdAt: new Date("2024-02-15"),
        updatedAt: new Date("2024-06-16"),
    },
    {
        id: "ROOM004",
        roomNumber: "301",
        floorNumber: 3,
        capacity: 20,
        roomType: "CONFERENCE",
        status: "MAINTENANCE",
        pricePerNight: 500000,
        amenities: ["Projector", "Whiteboard", "WiFi", "Catering"],
        description: "Conference room for business meetings",
        createdAt: new Date("2024-03-20"),
        updatedAt: new Date("2024-06-16"),
    },
];

let nextId = 5;

@Injectable()
export class RoomService {
    getRooms(): Room[] {
        return rooms;
    }

    getRoomById(id: string): Room | string {
        return rooms.find(room => room.id === id) || "room not found";
    }

    getRoomsByStatus(status: "AVAILABLE" | "OCCUPIED" | "MAINTENANCE"): Room[] {
        return rooms.filter(room => room.status === status);
    }

    getRoomsByType(roomType: "SINGLE" | "DOUBLE" | "TRIPLE" | "CONFERENCE"): Room[] {
        return rooms.filter(room => room.roomType === roomType);
    }

    getRoomsByFloor(floorNumber: number): Room[] {
        return rooms.filter(room => room.floorNumber === floorNumber);
    }

    getAvailableRooms(): Room[] {
        return rooms.filter(room => room.status === "AVAILABLE");
    }

    getRoomsByCapacity(capacity: number): Room[] {
        return rooms.filter(room => room.capacity >= capacity);
    }

    createRoom(roomData: Omit<Room, 'id' | 'createdAt' | 'updatedAt'>): Room {
        const newRoom: Room = {
            id: `ROOM${String(nextId).padStart(3, '0')}`,
            ...roomData,
            createdAt: new Date(),
            updatedAt: new Date(),
        };
        rooms.push(newRoom);
        nextId++;
        return newRoom;
    }

    updateRoom(id: string, roomData: Partial<Omit<Room, 'id' | 'createdAt'>>): Room | string {
        const room = rooms.find(r => r.id === id);
        return room ? Object.assign(room, roomData, { updatedAt: new Date() }) : "room not found";
    }

    updateRoomStatus(id: string, status: "AVAILABLE" | "OCCUPIED" | "MAINTENANCE"): Room  | string {
        const room = rooms.find(r => r.id === id);
        return room ? Object.assign(room, { status, updatedAt: new Date() }) : "room not found";
    }

    deleteRoom(id: string): string {
        const index = rooms.findIndex(r => r.id === id);
        if (index > -1) {
            rooms.splice(index, 1);
            return "Room deleted successfully";
        }
        return "Room not found";
    }
}