import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AdministrationComponent } from './administration/administration.component';
import { DocumentationComponent } from './documentation/documentation.component';
import { ReportingComponent } from './reporting/reporting.component';
import { LicensingComponent } from './licensing/licensing.component';

const routes: Routes = [
  {path:'',component:HomeComponent},
  {path:'administration',component:AdministrationComponent},
  {path:'documentation',component:DocumentationComponent},
  {path:'reporting',component:ReportingComponent},
  {path:'licensing',component:LicensingComponent},
  {path:'**',redirectTo:''}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
