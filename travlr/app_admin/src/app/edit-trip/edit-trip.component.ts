import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TripDataService } from '../services/trip-data.service';

@Component({
  selector: 'app-edit-trip',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './edit-trip.component.html',
  styleUrl: './edit-trip.component.css'
})
export class EditTripComponent implements OnInit {

  editForm: FormGroup;
  tripCode = '';
  submitted = false;
  message = '';
  loaded = false;

  constructor(
    private formBuilder: FormBuilder,
    private tripDataService: TripDataService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.editForm = this.formBuilder.group({
      code: ['', Validators.required],
      name: ['', Validators.required],
      length: ['', Validators.required],
      start: ['', Validators.required],
      resort: ['', Validators.required],
      perPerson: ['', Validators.required],
      image: ['', Validators.required],
      description: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.tripCode =
      this.route.snapshot.paramMap.get('tripCode') || '';

    if (!this.tripCode) {
      this.message = 'Trip code is missing.';
      return;
    }

    this.tripDataService.getTrip(this.tripCode)
      .subscribe({
        next: (data) => {
          const trip = Array.isArray(data) ? data[0] : data;

          if (!trip) {
            this.message = 'Trip not found.';
            return;
          }

          this.editForm.patchValue({
            code: trip.code,
            name: trip.name,
            length: trip.length,
            start: trip.start.substring(0, 10),
            resort: trip.resort,
            perPerson: trip.perPerson,
            image: trip.image,
            description: trip.description
          });

          this.loaded = true;
        },
        error: (error) => {
          this.message = 'Error retrieving trip.';
          console.error(error);
        }
      });
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.editForm.invalid || !this.loaded) {
      return;
    }

    this.tripDataService.updateTrip(
      this.tripCode,
      this.editForm.value
    ).subscribe({
      next: () => {
        this.message = 'Trip updated successfully!';
        this.submitted = false;
      },
      error: (error) => {
        this.message = 'Error updating trip.';
        console.error(error);
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/']);
  }
}