//#region imports
import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TranslateDirective, Translation } from '@taon-dev/i18n/src';
import { Taon } from 'taon/src';

import { MainPageRoutes } from './main-page.routes';
import { TaonAdminLayoutComponent } from '@taon-dev/ui/src';
//#endregion

const t = Translation.for(Taon.__FILE_RELATIVE_PATH, Taon.LANG_IMPORT_MAP);

@Component({
  selector: 'app-main-page',
  templateUrl: './main-page.component.html',
  styleUrls: ['./main-page.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    AsyncPipe,
    RouterOutlet,
    TranslateDirective,
    TaonAdminLayoutComponent,
  ],
})
export class MainPageComponent implements OnInit {
  readonly t = t.for(this);

  get adminRoutes() {
    return MainPageRoutes[0].children;
  }

  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    console.log(this.adminRoutes);
  }
}
