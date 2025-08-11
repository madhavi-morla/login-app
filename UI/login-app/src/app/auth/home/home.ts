import { Component, inject } from '@angular/core';
import { AuthService } from '../auth-service';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [AsyncPipe],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  private authService = inject(AuthService);
  user$ = this.authService.user$;

}
