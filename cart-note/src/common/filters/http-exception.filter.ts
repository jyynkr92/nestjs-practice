import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
} from '@nestjs/common';
import { Request, Response } from 'express';

// @Catch 데코레이터는 이 필터가 HttpException을 처리하도록 지정합니다.
@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  // host는 다양한 환경에서 실행될 수 있기 때문에, 이 때, 모든걸 품고 있음
  // 따라서 ArgumentsHost를 통해서, 어떤 환경에서 실행되는지 확인 가능
  // exception는 HttpException을 상속받은 모든 예외를 처리할 수 있음 (exception 제한)
  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp(); // 1. 실행 컨텍스트에서 HTTP 관련 객체를 가져옵니다.
    const response = ctx.getResponse<Response>(); // 2. HTTP 응답(response) 객체를 가져옵니다. (Express의 Response 객체)
    const request = ctx.getRequest<Request>(); // 3. HTTP 요청(request) 객체를 가져옵니다. (Express의 Request 객체)

    const status = exception.getStatus(); // 4. 예외의 HTTP 상태 코드를 가져옵니다. (예: 404, 500 등)

    // exception에서 message 부분을 추출
    const exceptionResponse = exception.getResponse();
    const errorMessage =
      typeof exceptionResponse === 'string'
        ? exceptionResponse
        : (exceptionResponse as any).message;

    // 5. 클라이언트에게 JSON 형태로 에러 응답을 보냅니다.
    response.status(status).json({
      statusCode: status,
      timestamp: new Date().toISOString(),
      message: errorMessage,
      path: request.url,
      success: false, // 에러 응답이므로 success는 false로 설정
    });
  }
}
