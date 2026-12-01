import { Component, inject, signal } from "@angular/core";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import { SendEmailSectionComponent } from "./send-email-section/send-email-section.component";
import { ValidateCodeSectionComponent } from "./validate-code-section/validate-code-section.component";
import { UpdatePasswordSectionComponent } from "./update-password-section/update-password-section.component";

@Component({
    selector: 'app-forgot-password',
    templateUrl: './forgot-password.component.html',
    standalone: true,
    imports: [
        ReactiveFormsModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatIconModule,
        SendEmailSectionComponent,
        ValidateCodeSectionComponent,
        UpdatePasswordSectionComponent
    ],
})
export class ForgotPasswordComponent {
    private fb = inject(FormBuilder);
    forgotPasswordForm = this.fb.group({

        email: [
            '',
            [
                Validators.required,
                Validators.email
            ]
        ],
    });
    section = signal<'send-email' | 'validate-code' | 'update-password'>('send-email');
    switchSection() {
        if (this.section() === 'send-email') {
            this.section.set('validate-code')
        } else if (this.section() === 'validate-code') {
            this.section.set('update-password')
        }
    }
    onSubmit() {
        if (this.forgotPasswordForm.valid) {
            console.log('Form Submitted!', this.forgotPasswordForm.value);
        } else {
            console.log('Form is invalid');
        }
    }

}