import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.scss'
})
export class Footer {
  readonly currentYear = new Date().getFullYear();

  readonly linkedIn =
    'https://www.linkedin.com/in/swapnil-sunil-sinha/';

  readonly email = 'swapnildd1702@gmail.com';
}