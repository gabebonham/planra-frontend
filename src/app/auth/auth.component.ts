import { Component } from "@angular/core";
import { AuthHeaderComponent } from "./components/auth-header/auth-header.component";
import { RouterOutlet } from "@angular/router";
import { MatIconModule } from "@angular/material/icon";

@Component({
    selector: 'app-auth',
    templateUrl: './auth.component.html',
    standalone: true,
    imports: [AuthHeaderComponent, RouterOutlet, MatIconModule],
})
export class AuthComponent {

}