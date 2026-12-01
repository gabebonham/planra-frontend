import { Component } from "@angular/core";
import { MatIconModule } from "@angular/material/icon";
import { HlmSidebarImports } from "@spartan-ng/helm/sidebar";

@Component({
    selector: 'app-dashboard-header',
    templateUrl: './dashboard-header.component.html',
    standalone: true,
    imports: [HlmSidebarImports,MatIconModule],
})
export class DashboardHeaderComponent {
}