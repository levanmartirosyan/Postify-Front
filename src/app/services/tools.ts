import { Injectable } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';
import { User } from '../interfaces/interface';

@Injectable({
  providedIn: 'root',
})
export class Tools {
  private refreshPostsSource = new Subject<void>();
  refreshPosts$ = this.refreshPostsSource.asObservable();

  triggerRefresh() {
    this.refreshPostsSource.next();
  }

  public userSubject = new BehaviorSubject<User | null>(null);

  user$ = this.userSubject.asObservable();

  get currentUser(): User | null {
    return this.userSubject.value;
  }

  setUser(user: User | null) {
    this.userSubject.next(user);
  }

  clearUser() {
    this.userSubject.next(null);
  }
}
