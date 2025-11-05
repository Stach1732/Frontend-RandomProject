import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { LanguageSwitcherComponent } from '../components/language-switcher/language-switcher.component';

type Move = 'ROCK' | 'PAPER' | 'SCISSORS';
type RpsResult = 'WIN' | 'LOSE' | 'DRAW';

@Component({
  selector: 'app-game',
  standalone: true,
  imports: [CommonModule, HttpClientModule, TranslateModule,LanguageSwitcherComponent],
  templateUrl: './game.component.html',
  styleUrls: ['./game.component.css']
})
export class GameComponent {
  resultMessageTranslated = '';

  constructor(private http: HttpClient, private translate: TranslateService) {}

  play(move: Move) {
    this.resultMessageTranslated = this.translate.instant('GAME.PLAYING');

    this.http.post<{ playerMove: Move; cpuMove: Move; result: RpsResult }>(
      '/api/game/play',
      { username: 'Player1', move }
    ).subscribe({
      next: (res) => {
        const resultKey = `GAME.RESULT_${res.result}`;
        const resultText = this.translate.instant(resultKey);
        this.resultMessageTranslated =
          `${this.translate.instant('GAME.YOU_PLAYED')} ${this.translate.instant('GAME.' + res.playerMove)} | ` +
          `${this.translate.instant('GAME.CPU_PLAYED')} ${this.translate.instant('GAME.' + res.cpuMove)} → ${resultText}`;
      },
      error: () => {
        this.resultMessageTranslated = this.translate.instant('GAME.ERROR');
      }
    });
  }
}
