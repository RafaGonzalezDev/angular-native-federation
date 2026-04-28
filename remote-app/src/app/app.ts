import { Component, VERSION } from '@angular/core';
import lodash from 'lodash';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly angularVersion = VERSION.full;
  protected readonly lodashVersion = lodash.VERSION;
}
