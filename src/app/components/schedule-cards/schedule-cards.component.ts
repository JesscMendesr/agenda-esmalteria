import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { SchedulesService } from '../../services/Schedules.service';
import { Agendamento } from '../../interfaces/list-schedule-response.type';

@Component({
  selector: 'app-schedule-cards',
  templateUrl: './schedule-cards.component.html',
  styleUrl: './schedule-cards.component.scss'
})
export class ScheduleCardsComponent implements OnInit {
  schedules$!: Observable<Agendamento[]>;
  constructor(private readonly _ScheduleService: SchedulesService) {}
  ngOnInit(): void {
    
    this.schedules$ = this._ScheduleService.listAllSchedules().pipe(
      tap((response) => console.log(response))
    );
  }
  }
