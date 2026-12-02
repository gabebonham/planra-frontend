import { Component } from "@angular/core";
import { MatIconModule } from "@angular/material/icon";
import { HlmButtonImports } from "@spartan-ng/helm/button";
import { HlmPopoverImports, HlmPopoverPortal } from "@spartan-ng/helm/popover";
import { HlmSidebarImports } from "@spartan-ng/helm/sidebar";
import { CreateProjectModalComponent } from "../create-project-modal/create-project-modal.component";
import { HlmDialogImports } from "@spartan-ng/helm/dialog";

@Component({
    selector: 'app-dashboard-header',
    templateUrl: './dashboard-header.component.html',
    standalone: true,
    imports: [
        HlmSidebarImports,
        MatIconModule,
        HlmPopoverImports,
        HlmPopoverPortal,
        HlmButtonImports,
        CreateProjectModalComponent,
        HlmDialogImports
    ],
})
export class DashboardHeaderComponent {
}