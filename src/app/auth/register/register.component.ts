import { Component, inject, signal } from "@angular/core";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";

@Component({
    selector: 'app-register',
    templateUrl: './register.component.html',
    standalone: true,
    imports: [
        ReactiveFormsModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatIconModule
    ],
})
export class RegisterComponent {
    private fb = inject(FormBuilder);
    registerForm = this.fb.group({
        username: [
            '',
            [
                Validators.required,
                Validators.minLength(3),]
        ],

        email: [
            '',
            [
                Validators.required,
                Validators.email
            ]
        ],

        password: [
            '',
            [
                Validators.required,
                Validators.minLength(8),
                Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/
                )
            ]
        ]
    });
    onSubmit() {
        if (this.registerForm.valid) {
            console.log('Form Submitted!', this.registerForm.value);
        } else {
            console.log('Form is invalid');
        }
    }
    hide = signal(true);
    clickEvent(event: MouseEvent) {
        this.hide.set(!this.hide());
        event.stopPropagation();
    }
}