import { Component, inject, output, signal } from "@angular/core";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";

@Component({
    selector: 'app-send-email-section',
    templateUrl: './send-email-section.component.html',
    standalone: true,
    imports: [
        ReactiveFormsModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatIconModule
    ],
})
export class SendEmailSectionComponent {
    private fb = inject(FormBuilder);
    sendEmailForm = this.fb.group({

        email: [
            '',
            [
                Validators.required,
                Validators.email
            ]
        ],

    });
    onSubmit() {
        if (this.sendEmailForm.valid) {
            console.log('Form Submitted!', this.sendEmailForm.value);
            this.triggerSwitchSection.emit();
        } else {
            console.log('Form is invalid');
        }
    }
    triggerSwitchSection = output();
}