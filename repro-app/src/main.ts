/// <reference types="@angular/localize" />

import { platformBrowser } from '@angular/platform-browser';

import("./app.module").then((module) => {
	platformBrowser()
		.bootstrapModule(module.AppModule)
		.catch((err) => console.error(err));
});
