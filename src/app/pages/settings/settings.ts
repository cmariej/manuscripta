import {
  Component,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  OnInit
} from '@angular/core';

import { CommonModule }
from '@angular/common';

import { FormsModule }
from '@angular/forms';

import {
  ActivatedRoute,
  Router
} from '@angular/router';

import { SettingsService }
from '../../services/settings.service';

import { BookSettings }
from '../../models/book-settings.model';

@Component({
  selector: 'app-settings',

  standalone: true,

  imports: [
    CommonModule,
    FormsModule
  ],

  templateUrl:
    './settings.html',

  styleUrls: [
    './settings.scss'
  ],

  changeDetection:
    ChangeDetectionStrategy.OnPush
})
export class SettingsComponent
implements OnInit {

  settings!: BookSettings;

  projectName = '';

  saved = false;

  constructor(

    private settingsService:
      SettingsService,

    private router: Router,

    private route: ActivatedRoute,

    private cdr: ChangeDetectorRef

  ) {}

  ngOnInit(): void {

    this.projectName =

      this.route.snapshot
        .paramMap
        .get('name') || '';

    this.settings =
      this.settingsService
        .getSettings();

    this.cdr.detectChanges();
  }

  save(): void {

    this.settingsService
      .saveSettings(
        this.settings
      );

    this.saved = true;

    this.cdr.detectChanges();

    setTimeout(() => {

      this.saved = false;

      this.cdr.detectChanges();

    }, 1200);
  }

  goBack(): void {

    this.router.navigate([

      '/project',

      this.projectName

    ]);
  }
}