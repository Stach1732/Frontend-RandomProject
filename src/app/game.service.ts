
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

interface PlayRequest {
  username: string;
  move: 'ROCK' | 'PAPER' | 'SCISSORS';
}

export interface GameResponse {
  playerMove: 'ROCK' | 'PAPER' | 'SCISSORS';
  cpuMove: 'ROCK' | 'PAPER' | 'SCISSORS';
  result: 'WIN' | 'LOSE' | 'DRAW';
}

@Injectable({ providedIn: 'root' })
export class GameService {
  // Usa el proxy para redirigir a http://localhost:8080
  private url = '/api/game/play';

  constructor(private http: HttpClient) {}

  play(move: 'ROCK' | 'PAPER' | 'SCISSORS'): Observable<GameResponse> {
    const body: PlayRequest = { username: 'Player1', move };
    return this.http.post<GameResponse>(this.url, body);
  }
}
