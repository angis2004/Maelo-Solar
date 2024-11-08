import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FileReportComponent } from './maquina/componentes/file-report/file-report.component';
import { RowFileReportComponent } from './maquina/componentes/row-file-report/row-file-report.component';


/*agregados*/

import {MatAutocompleteModule} from '@angular/material/autocomplete';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatOptionModule } from '@angular/material/core'; 
import { MatSelectModule } from '@angular/material/select';








@NgModule({
  declarations: [
    AppComponent,
    FileReportComponent,
    RowFileReportComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    MatAutocompleteModule,
    MatInputModule,
    MatFormFieldModule,
    MatOptionModule,
    MatSelectModule
   
   
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
