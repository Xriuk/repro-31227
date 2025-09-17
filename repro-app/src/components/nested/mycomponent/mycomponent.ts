import { Component } from "@angular/core";

@Component({
  selector: 'mycomponent',
  templateUrl: './mycomponent.html',
  standalone: false
})
export class MyComponent {
	protected readonly aaa = $localize `My translation inside TS non-standalone`;
}
