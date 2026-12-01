import { Component, inject, output, signal } from "@angular/core";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import { Router } from "@angular/router";

@Component({
    selector: 'app-update-password-section',
    templateUrl: './update-password-section.component.html',
    standalone: true,
    imports: [
        ReactiveFormsModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatIconModule
    ],
})
export class UpdatePasswordSectionComponent {
    private fb = inject(FormBuilder);
    private router = inject(Router);

    updatePasswordForm = this.fb.group({
        newPassword: [
            '',
            [
                Validators.required,
                Validators.minLength(8)
            ]
        ],
        confirmPassword: [
            '',
            [
                Validators.required
            ]
        ]

    });
    triggerSwitchSection = output();
    private arePasswordsMatching() {
        const newPassword = this.updatePasswordForm.get('newPassword')?.value;
        const confirmPassword = this.updatePasswordForm.get('confirmPassword')?.value;
        return newPassword === confirmPassword;
    }
    onSubmit() {
        if (this.updatePasswordForm.valid && this.arePasswordsMatching()) {
            console.log('Form Submitted!', this.updatePasswordForm.value);
            this.router.navigate(['/login']);
        } else {
            console.log('Form is invalid');
        }
    }
    hidePassword = signal(true);
    clickEventPassword(event: MouseEvent) {
        this.hidePassword.set(!this.hidePassword());
        event.stopPropagation();
    }
    hideConfirmPassword = signal(true);
    clickEventConfirmPassword(event: MouseEvent) {
        this.hideConfirmPassword.set(!this.hideConfirmPassword());
        event.stopPropagation();
    }
}