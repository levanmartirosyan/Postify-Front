import {
  Component,
  EventEmitter,
  OnDestroy,
  Output,
  Renderer2,
} from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Api } from '../../../services/api';
import { Tools } from '../../../services/tools';

@Component({
  selector: 'app-auth',
  imports: [ReactiveFormsModule],
  templateUrl: './auth.html',
  styleUrl: './auth.scss',
})
export class Auth implements OnDestroy {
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

  public authWindow: string = 'login';

  public loginForm: FormGroup = new FormGroup({
    email: new FormControl('', [Validators.email, Validators.required]),
    password: new FormControl('', [
      Validators.minLength(8),
      Validators.required,
    ]),
  });

  public regForm: FormGroup = new FormGroup({
    displayName: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.email, Validators.required]),
    password: new FormControl('', [
      Validators.minLength(8),
      Validators.required,
    ]),
    avatarLink: new FormControl('', [Validators.required]),
  });

  logIn() {
    if (this.loginForm.valid) {
      this.api.login(this.loginForm.value).subscribe({
        next: (data: any) => {
          sessionStorage.setItem('psy-token', data.token);
          this.tools.userSubject.next(data.user);
          this.tools.triggerRefresh();

          this.closePopWindow();
        },
        error: (error: any) => {
          console.log(error);
        },
      });
    }
  }

  register() {
    if (this.regForm.valid) {
      this.api.register(this.regForm.value).subscribe({
        next: (data: any) => {
          this.closePopWindow();
        },
        error: (error: any) => {
          console.log(error);
        },
      });
    }
  }
}
