import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Agendamento, ApiResponseBody, LambdaResponse } from '../interfaces/list-schedule-response.type';

@Injectable({
    providedIn: 'root',
})
export class SchedulesService {
    private apiUrl = 'https://3w1u7a55qa.execute-api.us-east-2.amazonaws.com/prod/agendamentos';
    constructor(private readonly _http: HttpClient) {}
        listAllSchedules(): Observable<Agendamento[]> {
            return this._http.get<LambdaResponse>(this.apiUrl).pipe(
            map((response: LambdaResponse) => {
            const parsedBody: ApiResponseBody = JSON.parse(response.body);
            return parsedBody.data;
            })
        );
    }
}
