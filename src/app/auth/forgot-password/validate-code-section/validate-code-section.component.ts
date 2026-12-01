import { Component, inject, output, signal } from "@angular/core";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";

@Component({
    selector: 'app-validate-code-section',
    templateUrl: './validate-code-section.component.html',
    standalone: true,
    imports: [
        ReactiveFormsModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatIconModule
    ],
})
export class ValidateCodeSectionComponent {
    private fb = inject(FormBuilder);
    validateCodeForm = this.fb.group({
        code: [
            '',
            [
                Validators.required,
                Validators.minLength(6),
                Validators.maxLength(6)
            ]
        ],

    });
    triggerSwitchSection = output();

    onSubmit() {
        if (this.validateCodeForm.valid) {
            console.log('Form Submitted!', this.validateCodeForm.value);
            this.triggerSwitchSection.emit();
        } else {
            console.log('Form is invalid');
        }
    }

}