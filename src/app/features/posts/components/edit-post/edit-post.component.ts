import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { IPost } from '../../models/post.interface';

export interface IPostUpdate {
  title: string;
  tags: string[];
  views: number;
}

@Component({
  selector: 'app-edit-post',
  imports: [ReactiveFormsModule],
  templateUrl: './edit-post.component.html',
  styleUrl: './edit-post.component.scss',
})
export class EditPostComponent implements OnInit {

  private formBuilder: FormBuilder = inject(FormBuilder);
  private dialogConfig: DynamicDialogConfig = inject(DynamicDialogConfig);
  private dialogRef: DynamicDialogRef = inject(DynamicDialogRef);

  editPostForm: FormGroup = this.formBuilder.group({
    title: ['', Validators.required],
    tags: ['', Validators.required],
    views: [0, [Validators.required, Validators.min(0)]],
  });

  ngOnInit(): void {
    const post: IPost = this.dialogConfig.data.post;

    this.editPostForm.patchValue({
      title: post.title,
      tags: post.tags.join(', '),
      views: post.views,
    });
  }

  saveChanges(): void {
    if (this.editPostForm.invalid) {
      this.editPostForm.markAllAsTouched();
      return;
    }

    const formValue: IPostUpdate = {
      title: this.editPostForm.value.title,
      tags: this.editPostForm.value.tags
        .split(',')
        .map((tag: string): string => tag.trim())
        .filter((tag: string): boolean => tag.length > 0),
      views: Number(this.editPostForm.value.views),
    };

    this.dialogRef.close(formValue);
  }

}