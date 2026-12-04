import { Routes } from '@angular/router';
import { BookList } from './pages/book-list/book-list';
import { BookForm } from './pages/book-form/book-form';
import { Login } from './pages/login/login';
import { authGuard } from './guards/auth-guard';
import { Register } from './pages/register/register';
import {QuoteList} from "./pages/quote-list/quote-list";
import {QuoteForm} from "./pages/quote-form/quote-form";

export const routes: Routes = [
    { path: '', component: BookList, canActivate: [authGuard] },
    { path: 'books/new', component: BookForm, canActivate: [authGuard] },
    { path: 'books/:id/edit', component: BookForm, canActivate: [authGuard] },
    { path: 'login', component: Login },
    { path: 'register', component: Register },
    { path: 'quotes', component: QuoteList, canActivate: [authGuard] },
    { path: 'quotes/new', component: QuoteForm, canActivate: [authGuard] },
    { path: 'quotes/:id/edit', component: QuoteForm, canActivate: [authGuard] },
    { path: '**', redirectTo: '' }
];
