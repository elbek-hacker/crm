import { Module } from '@nestjs/common'
import { AppController } from './app.controller'
import { AppService } from './app.service'
import { UserModule } from './users/user.module'
import { TeacherModule } from './Teachers/teacher.module'
import { StudentModule } from './students/student.module'
import { RoomModule } from './rooms/room.module'
@Module({
  imports: [UserModule, TeacherModule, StudentModule, RoomModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
