import { Component } from "@angular/core";
import { RouterOutlet } from "@angular/router";
import { AppDashboardSidebar } from "./components/dashboard-sidebar/dashboard-sidebar.component";
import { DashboardHeaderComponent } from "./components/dashboard-header/dashboard-header.component";
import { HlmSidebarImports } from "@spartan-ng/helm/sidebar";
import { HlmButtonImports } from "@spartan-ng/helm/button";

@Component({
    selector: 'app-dashboard',
    templateUrl: './dashboard.component.html',
    standalone: true,
    imports: [
        RouterOutlet, 
        AppDashboardSidebar, 
        DashboardHeaderComponent,
        HlmSidebarImports,
        HlmButtonImports
    ],
})
export class DashboardComponent {

}