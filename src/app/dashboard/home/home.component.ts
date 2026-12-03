import { Component } from "@angular/core";
import { CreateProjectModalComponent } from "../components/create-project-modal/create-project-modal.component";

@Component({
    selector: 'app-home',
    templateUrl: './home.component.html',
    standalone: true,
    imports: [CreateProjectModalComponent],
})
export class HomeComponent {

}