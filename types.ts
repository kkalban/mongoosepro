export interface User {
  _id: string;
  name: string;
  email: string;
  age: number;
}

export enum HttpMethod {
  GET = 'GET',
  POST = 'POST',
  PUT = 'PUT',
  DELETE = 'DELETE'
}

export interface LogEntry {
  id: string;
  timestamp: Date;
  method: HttpMethod;
  endpoint: string;
  status: number;
  response: any;
}
