import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { environment } from '../../../environments/environment';

import { HeaderComponent } from '../header/header.component';
import { HeroComponent } from '../hero/hero.component';
import { AboutComponent } from '../about/about.component';
import { AcademicsComponent } from '../academics/academics.component';
import { AdmissionsComponent } from '../admissions/admissions.component';
import { NoticeBoardComponent } from '../notice-board/notice-board.component';
import { GalleryComponent } from '../gallery/gallery.component';
import { EventsComponent } from '../events/events.component';
import { FacultyComponent } from '../faculty/faculty.component';
import { ContactComponent } from '../contact/contact.component';
import { FooterComponent } from '../footer/footer.component';

@Component({
  selector: 'app-school-landing',
  standalone: true,
  imports: [
    CommonModule,
    HeaderComponent,
    HeroComponent,
    AboutComponent,
    AcademicsComponent,
    AdmissionsComponent,
    NoticeBoardComponent,
    GalleryComponent,
    EventsComponent,
    FacultyComponent,
    ContactComponent,
    FooterComponent
  ],
  templateUrl: './school-landing.component.html',
  styleUrls: ['./school-landing.component.scss']
})
export class SchoolLandingComponent {
  env = environment;
}
