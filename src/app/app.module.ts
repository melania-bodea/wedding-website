import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HomePageComponent } from './components/home-page/home-page.component';
import { Route, RouterModule } from '@angular/router';
import { NavBarComponent } from './components/nav-bar/nav-bar.component';
import { FooterComponent } from './components/footer/footer.component';
import { PhotographyPageComponent } from './components/photography-page/photography-page.component';
import { VideographyPageComponent } from './components/videography-page/videography-page.component';
import { EngagementPageComponent } from './components/engagement-page/engagement-page.component';

const routes: Route[] = [
  { path: 'home', component:(HomePageComponent), pathMatch: 'full' },
  { path: 'photography', component:(PhotographyPageComponent), pathMatch: 'full' },
  { path: 'videography', component:(VideographyPageComponent), pathMatch: 'full' },
  { path: 'engagement', component:(EngagementPageComponent), pathMatch: 'full' },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
];

@NgModule({
  declarations: [
    AppComponent,
    HomePageComponent,
    NavBarComponent,
    FooterComponent,
    PhotographyPageComponent,
    VideographyPageComponent,
    EngagementPageComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    RouterModule.forRoot(routes),
  ],
  providers: [],
  bootstrap: [AppComponent]
})

export class AppModule { }
