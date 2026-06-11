import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FooterComponent } from '../../shared/footer/footer.component';
import { HeaderComponent } from '../../shared/header/header.component';
import { CommonModule } from '@angular/common';
import {
  MAT_DIALOG_DATA,
  MatDialogTitle,
  MatDialogContent,
} from '@angular/material/dialog';

@Component({
  selector: 'app-painting-details',
  standalone: true,
  imports: [HeaderComponent, FooterComponent, CommonModule, MatDialogTitle, MatDialogContent],
  templateUrl: './painting-details.component.html',
  styleUrl: './painting-details.component.scss'
})
export class PaintingDetailsComponent {
  data = inject(MAT_DIALOG_DATA);

  constructor(private route: ActivatedRoute) { }

  ngOnInit(): void {
  }

  closeModal() {
  }

  openModal() {
  }
 
}
