import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { IPost } from '../../models/post.interface';
import { MessageService } from '../../../../services/message.service';
import { PostService } from '../../services/post.service';

@Component({
  selector: 'app-create-post',
  imports: [ReactiveFormsModule],
  templateUrl: './create-post.component.html',
  styleUrl: './create-post.component.scss',
})
export class CreatePostComponent {

  private formBuilder: FormBuilder = inject(FormBuilder);
  private postService: PostService = inject(PostService);
  private router: Router = inject(Router);
  private messageService: MessageService = inject(MessageService);

  createPostForm: FormGroup<{
    title: FormControl<string>;
    body: FormControl<string>;
    tags: FormControl<string>;
    likes: FormControl<number>;
    dislikes: FormControl<number>;
    views: FormControl<number>;
    userId: FormControl<number>;
  }> = this.formBuilder.nonNullable.group({
    title: ['', Validators.required],
    body: ['', Validators.required],
    tags: ['', Validators.required],
    likes: [0, [Validators.required, Validators.min(0)]],
    dislikes: [0, [Validators.required, Validators.min(0)]],
    views: [0, [Validators.required, Validators.min(0)]],
    userId: [1, [Validators.required, Validators.min(1)]],
  });

  onSubmit(): void {
    if (this.createPostForm.invalid) {
      this.createPostForm.markAllAsTouched();
      return;
    }

    const formValue = this.createPostForm.getRawValue();

    const post: Omit<IPost, 'id'> = {
      title: formValue.title,
      body: formValue.body,
      tags: formValue.tags.split(',').map((tag: string): string => tag.trim()).filter((tag: string): boolean => tag.length > 0),
      reactions: {
        likes: formValue.likes,
        dislikes: formValue.dislikes,
      },
      views: formValue.views,
      userId: formValue.userId,
    };

    this.postService.createPost(post).subscribe({
      next: (): void => {
        this.messageService.showSuccess('Пост успешно создан');
        this.router.navigate(['/posts']);
      },
    });
  }

}