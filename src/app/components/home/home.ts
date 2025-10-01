import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { Api } from '../../services/api';
import { CommonModule } from '@angular/common';
import { Post } from '../../interfaces/interface';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Subscription } from 'rxjs';
import { Tools } from '../../services/tools';
import { NzDropDownModule } from 'ng-zorro-antd/dropdown';
import { NzMessageService } from 'ng-zorro-antd/message';

@Component({
  selector: 'app-home',
  imports: [CommonModule, ReactiveFormsModule, NzDropDownModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit, OnDestroy {
  constructor(
    private api: Api,
    public tools: Tools,
    private message: NzMessageService,
    private cdr: ChangeDetectorRef
  ) {}
  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

  ngOnInit(): void {
    this.getAllPosts();

    this.sub = this.tools.refreshPosts$.subscribe(() => {
      this.getAllPosts();
    });

    this.tools.user$.subscribe((data) => {
      this.userData = data;
      this.cdr.detectChanges(); // <-- forces Angular to update the DOM
    });
  }

  private sub!: Subscription;
  public token = sessionStorage.getItem('psy-token');
  public userData: any;

  public posts?: Post[];
  public getAllPosts() {
    this.api.getAllPosts().subscribe({
      next: (data: any) => {
        console.log(data);
        this.posts = data;
      },
      error: (error: any) => {
        console.log(error);
      },
    });
  }

  toggleLike(id: number) {
    this.api.togglePostLike(id).subscribe({
      next: (data: any) => {
        console.log(data);
        this.getAllPosts();
      },
      error: (error: any) => {
        this.message.error('You must be logged in to like posts!', {
          nzDuration: 3000,
        });
      },
    });
  }

  public postForm: FormGroup = new FormGroup({
    title: new FormControl('', Validators.required),
    ImageUrl: new FormControl('', Validators.required),
    content: new FormControl('', [
      Validators.required,
      Validators.minLength(20),
      Validators.maxLength(300),
    ]),
  });

  createPost() {
    if (this.postForm.valid) {
      this.api.createPost(this.postForm.value).subscribe({
        next: (data: any) => {
          console.log(data);
          this.getAllPosts();
          this.postForm.reset();
        },
        error: (error: any) => {
          console.log(error);
        },
      });
    }
  }

  deletePost(id: any) {
    this.api.deletePost(id).subscribe({
      next: (data: any) => {
        console.log(data);
        this.getAllPosts();
      },
      error: (error: any) => {
        console.log(error);
      },
    });
  }
}
