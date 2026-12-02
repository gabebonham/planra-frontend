import { Component } from "@angular/core";
import { RouterOutlet } from "@angular/router";
import { AppDashboardSidebar } from "./components/dashboard-sidebar/dashboard-sidebar.component";
import { DashboardHeaderComponent } from "./components/dashboard-header/dashboard-header.component";
import { HlmSidebarImports } from "@spartan-ng/helm/sidebar";
import { HlmPopoverImports, HlmPopoverPortal } from "@spartan-ng/helm/popover";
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
        HlmPopoverImports,
        HlmPopoverPortal,
        HlmButtonImports
    ],
})
export class DashboardComponent {

}