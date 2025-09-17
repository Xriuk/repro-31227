import { NgModule, provideZoneChangeDetection } from "@angular/core";
import { AppComponent } from "./app/app.component";
import { MyComponent } from "./components/nested/mycomponent/mycomponent";
import { provideRouter } from "@angular/router";
import { routes } from './app/app.routes';

@NgModule({
	imports: [
		AppComponent
	],
	declarations: [
		MyComponent
	],
	bootstrap: [
		AppComponent
	],
	providers: [
		provideZoneChangeDetection({ eventCoalescing: true }),
		provideRouter(routes)
	]
})
export class AppModule{}