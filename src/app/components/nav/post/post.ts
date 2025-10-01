import { Component, EventEmitter, Output, Renderer2 } from '@angular/core';
import { Api } from '../../../services/api';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Tools } from '../../../services/tools';

@Component({
  selector: 'app-post',
  imports: [ReactiveFormsModule],
  templateUrl: './post.html',
  styleUrl: './post.scss',
})
export class Post {
  constructor(
    private api: Api,
    private renderer: Renderer2,
    private tools: Tools
  ) {
    this.renderer.addClass(document.body, 'modal-open');
  }

  ngOnDestroy(): void {
    this.renderer.removeClass(document.body, 'modal-open');
  }

  @Output() dataEmitter = new EventEmitter<boolean>();

  closePopWindow() {
    this.dataEmitter.emit(true);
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
          this.postForm.reset();
          this.closePopWindow();
          this.tools.triggerRefresh();
        },
        error: (error: any) => {
          console.log(error);
        },
      });
    }
  }
}
