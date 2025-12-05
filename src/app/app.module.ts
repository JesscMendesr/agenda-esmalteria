import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { MatListModule } from '@angular/material/list';

import { AppComponent } from './app.component';
import { HttpClientModule } from '@angular/common/http';
import { ScheduleCardsComponent } from './components/schedule-cards/schedule-cards.component';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import {MatGridListModule} from '@angular/material/grid-list';
import { StatusPipe } from './pipes/status.pipe';

@NgModule({
  declarations: [AppComponent, ScheduleCardsComponent, StatusPipe],
  imports: [
    BrowserModule,
    HttpClientModule,
    MatListModule,
    MatCardModule,
    MatChipsModule,
    MatProgressBarModule,
    MatGridListModule,
  ],
  providers: [provideAnimationsAsync()],
  bootstrap: [AppComponent],
})
export class AppModule {}
