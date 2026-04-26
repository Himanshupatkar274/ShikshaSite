import { Routes } from '@angular/router';
import { HeroComponent } from './components/hero/hero.component';
import { AboutComponent } from './components/about/about.component';
import { AcademicsComponent } from './components/academics/academics.component';
import { AdmissionsComponent } from './components/admissions/admissions.component';
import { GalleryComponent } from './components/gallery/gallery.component';
import { EventsComponent } from './components/events/events.component';
import { FacultyComponent } from './components/faculty/faculty.component';
import { ContactComponent } from './components/contact/contact.component';
import { SchoolLandingComponent } from './components/school-landing/school-landing.component';

export const routes: Routes = [
  { path: '', component: SchoolLandingComponent },
  { path: 'about', component: AboutComponent },
  { path: 'academics', component: AcademicsComponent },
  { path: 'admissions', component: AdmissionsComponent },
  { path: 'gallery', component: GalleryComponent },
  { path: 'events', component: EventsComponent },
  { path: 'faculty', component: FacultyComponent },
  { path: 'contact', component: ContactComponent },
  { path: '**', redirectTo: '' }
];
