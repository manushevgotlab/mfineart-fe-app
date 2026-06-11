import { Component } from '@angular/core';
import { RouterLink, RouterOutlet, Router } from '@angular/router';
import { HeaderComponent } from "./shared/header/header.component";
import { FooterComponent } from "./shared/footer/footer.component";
import { CommonModule } from '@angular/common';
import { ApplicationStore } from './shared/store/application-store';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, HeaderComponent, FooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'mfineart-fe';
  isWelcomePage: boolean = false;

  constructor(private router: Router,
    private applicationStore: ApplicationStore) { 
      
    }

    ngOnInit(): void {
      this.router.events.subscribe(() => {
        this.isWelcomePage = this.router.url === '/welcome';
      });
      this.applicationStore.loadLanguage();
    }
  
  
  }
