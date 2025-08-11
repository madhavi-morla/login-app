import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Login } from './login';
import { AuthService } from '../auth-service';
import { Router } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { of, throwError } from 'rxjs';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

describe('Login', () => {
  let component: Login;
  let fixture: ComponentFixture<Login>;
  let authServiceSpy: jasmine.SpyObj<AuthService>;
  let routerSpy: jasmine.SpyObj<Router>;

  beforeEach(async () => {
    authServiceSpy = jasmine.createSpyObj('AuthService', ['login']);
    routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      imports: [Login, ReactiveFormsModule],
      providers: [
        { provide: AuthService, useValue: authServiceSpy },
        { provide: Router, useValue: routerSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Login);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have invalid form when empty', () => {
    expect(component.loginForm.valid).toBeFalse();
  });

  it('should call AuthService.login and navigate on successful login', () => {
    component.loginForm.setValue({ username: 'test', password: 'pass' });
    authServiceSpy.login.and.returnValue(of(true));
    component.onSubmit();
    expect(authServiceSpy.login).toHaveBeenCalledWith('test', 'pass');
    expect(routerSpy.navigate).toHaveBeenCalled();
  });

  it('should set error message on failed login', () => {
    component.loginForm.setValue({ username: 'test', password: 'wrong' });
    const message = "Invalid username or password. Please try again."
    authServiceSpy.login.and.returnValue(
  throwError(() => ({ status: 401, message }))
);
    component.onSubmit();
    expect(component.errorMessage).toBe(message);
  });

  it('should set error message when form is invalid', () => {
    component.loginForm.setValue({ username: '', password: '' });
    component.onSubmit();
    expect(component.errorMessage).toBe('Please fill in all required fields.');
  });
});