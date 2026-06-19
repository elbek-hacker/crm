import { Injectable } from '@nestjs/common';

// @Injectable()
// export class AppService {
//   getHello(): string {
//     return 'Hello World!';
//   }
// }
@Injectable()
export class AppService {
  getHello(): string {
    return "hello Elbek-hacker, hello everyone:)"
  }

  sayCompleted(): string {
    return "Login successfully completed :)"
  }
}