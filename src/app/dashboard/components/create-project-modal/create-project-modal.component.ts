import { Component, input } from "@angular/core";
import { MatIconModule } from "@angular/material/icon";
import { HlmButtonImports } from "@spartan-ng/helm/button";
import { HlmPopoverImports } from "@spartan-ng/helm/popover";
import { HlmSidebarImports } from "@spartan-ng/helm/sidebar";
import { HlmInputImports } from "@spartan-ng/helm/input";
import { HlmFieldImports } from "@spartan-ng/helm/field";
import { HlmDialogImports } from "@spartan-ng/helm/dialog";

@Component({
    selector: 'app-create-project-modal',
    templateUrl: './create-project-modal.component.html',
    standalone: true,
    imports: [
    HlmSidebarImports,
    MatIconModule,
    HlmPopoverImports,
    HlmButtonImports,
    HlmInputImports,
    HlmFieldImports,
    HlmDialogImports
],
})
export class CreateProjectModalComponent {
    regularBtn = input<boolean>(false)
}