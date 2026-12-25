import { Component } from '@angular/core';
import { Service, Employee } from './app.service';
import { DxTabPanelModule, DxDataGridModule, DxToolbarModule } from 'devextreme-angular';
import { GridFormComponent } from './grid-form/grid-form.component';
import { GridPopupComponent } from './grid-popup/grid-popup.component';

@Component({
  selector: 'app-root',
  imports: [DxTabPanelModule, DxDataGridModule, DxToolbarModule, GridFormComponent, GridPopupComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  providers: [Service],
})
export class AppComponent {
  employees: Employee[];

  constructor(service: Service) {
    this.employees = service.getEmployees();
  }
}
