import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { MenuItem } from 'primeng/api';
import { ContextMenuModule } from 'primeng/contextmenu';
import { DialogService, DynamicDialogModule } from 'primeng/dynamicdialog';
import { SkeletonModule } from 'primeng/skeleton';
import { TableLazyLoadEvent, TableModule } from 'primeng/table';
import { IPost, IPostResponse } from '../../models/post.interface';
import { IPostUpdate, EditPostComponent } from '../edit-post/edit-post.component';
import { MessageService } from '../../../../services/message.service';
import { PostService } from '../../services/post.service';

@Component({
  selector: 'app-posts',
  imports: [TableModule, SkeletonModule, ContextMenuModule, DynamicDialogModule],
  providers: [DialogService],
  templateUrl: './posts.component.html',
  styleUrl: './posts.component.scss',
})
export class PostsComponent {

  private postService: PostService = inject(PostService);
  private router: Router = inject(Router);
  private messageService: MessageService = inject(MessageService);
  private dialogService: DialogService = inject(DialogService);

  posts: IPost[] = [];
  total: number = 0;
  limit: number = 10;
  skip: number = 0;
  loading: boolean = false;
  selectedPost: IPost | null = null;

  contextMenuItems: MenuItem[] = [
    {
      label: 'View',
      icon: 'pi pi-eye',
      command: (): void => {
        if (this.selectedPost) {
          this.onRowDoubleClick(this.selectedPost);
        }
      },
    },
    {
      label: 'Edit',
      icon: 'pi pi-pencil',
      command: (): void => {
        this.editSelectedPost();
      },
    },
    {
      label: 'Delete',
      icon: 'pi pi-trash',
      command: (): void => {
        this.deleteSelectedPost();
      },
    },
  ];

  loadPosts(): void {
    this.loading = true;

    this.postService.getPosts(this.limit, this.skip).subscribe({
      next: (response: IPostResponse): void => {
        this.posts = response.posts;
        this.total = response.total;
        this.loading = false;
      },
      error: (): void => {
        this.loading = false;
      },
    });
  }

  onPageChange(event: TableLazyLoadEvent): void {
    this.skip = event.first ?? 0;
    this.limit = event.rows ?? 10;

    this.loadPosts();
  }

  goToCreatePost(): void {
    this.router.navigate(['/posts/create']);
  }

  onRowDoubleClick(post: IPost): void {
    this.router.navigate(['/posts', post.id]);
  }

  onRowContextMenu(post: IPost): void {
    this.selectedPost = post;
  }

  editSelectedPost(): void {
    if (!this.selectedPost) {
      return;
    }

    const selectedPost: IPost = this.selectedPost;

    const dialogRef = this.dialogService.open(EditPostComponent, {
      header: 'Edit Post',
      width: '500px',
      data: {
        post: selectedPost,
      },
    });

    if (!dialogRef) {
      return;
    }

    dialogRef.onClose.subscribe((updatedPost: IPostUpdate | undefined): void => {
      if (!updatedPost) {
        return;
      }

      this.postService.updatePost(selectedPost.id, updatedPost).subscribe({
        next: (): void => {
          this.posts = this.posts.map((post: IPost): IPost => {
            if (post.id === selectedPost.id) {
              return {
                ...post,
                ...updatedPost,
              };
            }

            return post;
          });

          this.selectedPost = null;
          this.messageService.showSuccess('Пост успешно обновлён');
        },
      });
    });
  }

  deleteSelectedPost(): void {
    if (!this.selectedPost) {
      return;
    }

    const postId: number = this.selectedPost.id;

    this.postService.deletePost(postId).subscribe({
      next: (): void => {
        this.posts = this.posts.filter(
          (post: IPost): boolean => post.id !== postId,
        );

        this.total = this.total - 1;
        this.selectedPost = null;

        this.messageService.showSuccess('Пост успешно удалён');
      },
    });
  }

}